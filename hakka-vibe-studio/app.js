/* ==========================================================================
   客韻靈感庫 Hakka Vibe Studio — 介面互動
   ========================================================================== */
(function () {
  'use strict';

  const HV = globalThis.HV;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- Toast ---------- */
  let toastTimer = null;
  function toast(message, kind) {
    const el = $('#toast');
    el.textContent = message;
    el.className = 'toast show' + (kind === 'error' ? ' error' : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.className = 'toast'; }, 2200);
  }

  /* ---------- 複製 ---------- */
  function legacyCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    if (!ok) throw new Error('copy failed');
  }
  async function copyText(text, label) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        legacyCopy(text);
      }
      toast('✅ 已複製：' + label);
    } catch (err) {
      try {
        legacyCopy(text);
        toast('✅ 已複製：' + label);
      } catch (err2) {
        toast('複製失敗，請手動選取文字', 'error');
      }
    }
  }

  /* ==========================================================
     分頁切換
     ========================================================== */
  const tabs = $$('.tab');
  function showTab(name, moveFocus) {
    tabs.forEach((t) => {
      const on = t.dataset.target === name;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && moveFocus) t.focus();
      const panel = $('#panel-' + t.dataset.target);
      panel.hidden = !on;
    });
    try { history.replaceState(null, '', '#' + name); } catch (e) { /* file:// 等環境略過 */ }
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => showTab(t.dataset.target));
    t.addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      if (next !== null) {
        e.preventDefault();
        showTab(tabs[next].dataset.target, true);
      }
    });
  });

  /* ==========================================================
     分頁一：拼音對照
     ========================================================== */
  const vstate = { q: '', cat: 'all', dialect: 'sixian' };

  function renderCatChips() {
    const wrap = $('#cat-chips');
    const counts = { all: HV.VOCAB.length };
    HV.VOCAB.forEach((e) => { counts[e.cat] = (counts[e.cat] || 0) + 1; });
    const items = [{ key: 'all', label: '全部' }].concat(HV.CATEGORIES);
    wrap.innerHTML = items
      .map((c) =>
        '<button type="button" class="chip" data-cat="' + esc(c.key) + '" aria-pressed="' +
        String(vstate.cat === c.key) + '">' + esc(c.label) +
        '<span class="count">' + (counts[c.key] || 0) + '</span></button>')
      .join('');
  }

  function vocabCard(e) {
    const v = HV.view(e, vstate.dialect);
    return (
      '<article class="vcard">' +
        '<div class="vcard-head"><span class="hz">' + esc(e.hz) + '</span>' +
        '<span class="tag">' + esc(HV.catLabel(e.cat)) + '</span></div>' +
        '<p class="zh">' + esc(e.zh) + '</p>' +
        '<dl class="rows">' +
          '<div><dt>拼音</dt><dd class="py">' + esc(v.py) + '</dd></div>' +
          '<div><dt>IPA</dt><dd class="ipa">' + esc(v.ipa) + '</dd></div>' +
          '<div><dt>注音</dt><dd class="zy">' + esc(v.zy) + '</dd></div>' +
        '</dl>' +
        '<p class="tone-line">調類：' + esc(v.tones) + '</p>' +
        '<div class="hints">' +
          '<span class="hint-item"><span class="badge">EN</span>' + esc(e.en) + '</span>' +
          '<span class="hint-item"><span class="badge ja">JA</span>' + esc(e.ja) + '</span>' +
        '</div>' +
        '<button type="button" class="btn btn-ghost btn-sm copy-mini" data-copy-vocab="' + esc(e.hz) + '">複製</button>' +
      '</article>'
    );
  }

  function renderVocab() {
    const list = HV.filterVocab(vstate.q, vstate.cat);
    $('#vocab-grid').innerHTML = list.map(vocabCard).join('');
    $('#vocab-empty').hidden = list.length > 0;
    $('#result-count').textContent =
      '共 ' + list.length + ' 筆詞彙・' + (vstate.dialect === 'hailu' ? '海陸腔' : '四縣腔');
  }

  $('#search').addEventListener('input', (e) => {
    vstate.q = e.target.value;
    renderVocab();
  });
  $('#cat-chips').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    vstate.cat = btn.dataset.cat;
    renderCatChips();
    renderVocab();
  });
  $$('[data-dialect]').forEach((btn) => {
    btn.addEventListener('click', () => {
      vstate.dialect = btn.dataset.dialect;
      $$('[data-dialect]').forEach((b) => b.setAttribute('aria-checked', String(b === btn)));
      renderVocab();
    });
  });
  $('#reset-filter').addEventListener('click', () => {
    vstate.q = '';
    vstate.cat = 'all';
    $('#search').value = '';
    renderCatChips();
    renderVocab();
  });
  $('#vocab-grid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-copy-vocab]');
    if (!btn) return;
    const entry = HV.VOCAB.find((x) => x.hz === btn.dataset.copyVocab);
    if (!entry) return;
    const v = HV.view(entry, vstate.dialect);
    copyText(entry.hz + '（' + v.py + ' ' + v.ipa + '）', entry.hz);
  });

  /* ==========================================================
     分頁二：歌曲靈感
     ========================================================== */
  const gstate = { theme: HV.THEMES[0].key, style: HV.STYLES[0].key, plan: null };

  function renderChoiceChips() {
    $('#theme-chips').innerHTML = HV.THEMES.map((t) =>
      '<button type="button" class="chip" role="radio" data-theme="' + esc(t.key) +
      '" aria-checked="' + String(gstate.theme === t.key) + '">' + t.emoji + ' ' + esc(t.name) + '</button>'
    ).join('');
    $('#style-chips').innerHTML = HV.STYLES.map((s) =>
      '<button type="button" class="chip" role="radio" data-style="' + esc(s.key) +
      '" aria-checked="' + String(gstate.style === s.key) + '">' + s.emoji + ' ' + esc(s.name) + '</button>'
    ).join('');
    const theme = HV.THEMES.find((t) => t.key === gstate.theme);
    const style = HV.STYLES.find((s) => s.key === gstate.style);
    $('#selection-hint').textContent = theme.desc + ' ／ ' + style.descZh;
  }

  $('#theme-chips').addEventListener('click', (e) => {
    const b = e.target.closest('[data-theme]');
    if (!b) return;
    gstate.theme = b.dataset.theme;
    renderChoiceChips();
  });
  $('#style-chips').addEventListener('click', (e) => {
    const b = e.target.closest('[data-style]');
    if (!b) return;
    gstate.style = b.dataset.style;
    renderChoiceChips();
  });

  function lyricGroup(label, lines) {
    return (
      '<div class="lyric-group"><span class="lyric-label">' + esc(label) + '</span>' +
      lines.map((l) =>
        '<div class="lyric"><div class="l-hz">' + esc(l[0]) + '</div>' +
        '<div class="l-py">' + esc(l[1]) + '</div>' +
        '<div class="l-zh">' + esc(l[2]) + '</div></div>'
      ).join('') + '</div>'
    );
  }

  function renderPlan(plan) {
    const tips = plan.tips.map((t) => '<li>' + esc(t) + '</li>').join('');
    $('#plan-output').innerHTML =
      '<section class="card plan-title">' +
        '<div class="t-hz">' + esc(plan.title.hz) + '</div>' +
        '<div class="t-sub">' + esc(plan.title.py) + ' — ' + esc(plan.title.en) + '</div>' +
        '<div class="meta">' +
          '<span class="accent">' + plan.theme.emoji + ' ' + esc(plan.theme.name) + '</span>' +
          '<span>' + plan.style.emoji + ' ' + esc(plan.style.name) + '</span>' +
          '<span>♩ ' + plan.bpm + ' BPM</span>' +
          '<span>Key: ' + esc(plan.key) + '</span>' +
        '</div>' +
        '<p class="concept">' + esc(plan.concept) + '</p>' +
        '<ul class="tips">' + tips + '</ul>' +
      '</section>' +

      '<section class="card">' +
        '<div class="sec-head"><h3>🎤 客語歌詞段落（含拼音對照）</h3>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-copy="lyrics">複製歌詞</button></div>' +
        lyricGroup('Verse 主歌', plan.verse) +
        lyricGroup('Chorus 副歌', plan.chorus) +
      '</section>' +

      '<section class="card">' +
        '<div class="sec-head"><h3>🤖 Suno Prompt</h3></div>' +
        '<div class="field"><div class="field-label"><span>Style of Music（風格欄）· ' +
          plan.sunoStyle.length + ' 字元</span>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-copy="suno-style">複製</button></div>' +
          '<pre class="codebox">' + esc(plan.sunoStyle) + '</pre></div>' +
        '<div class="field"><div class="field-label"><span>Lyrics（歌詞欄・拼音版）</span>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-copy="suno-lyrics">複製</button></div>' +
          '<pre class="codebox">' + esc(plan.sunoLyrics) + '</pre></div>' +
        '<p class="small warn">提醒：Suno／Udio 對客語的辨識有限，發音可能偏向華語或英語。歌詞欄使用拼音、風格欄標明 Hakka，可提高接近度，但仍建議多次重生並自行試聽。</p>' +
      '</section>' +

      '<section class="card">' +
        '<div class="sec-head"><h3>🎼 Udio Prompt</h3>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-copy="udio">複製</button></div>' +
        '<pre class="codebox">' + esc(plan.udio) + '</pre>' +
      '</section>' +

      '<div class="actions"><button type="button" class="btn btn-accent" data-copy="all">📋 一鍵複製完整企劃</button>' +
      '<button type="button" class="btn btn-primary" id="btn-again">🔁 同設定再生成</button></div>';
  }

  function generate(announce) {
    gstate.plan = HV.buildPlan(gstate.theme, gstate.style);
    renderPlan(gstate.plan);
    if (announce) toast('✨ 已生成創作企劃：《' + gstate.plan.title.hz + '》');
  }

  $('#btn-generate').addEventListener('click', () => generate(true));

  $('#btn-random').addEventListener('click', () => {
    const others = (arr, cur) => arr.filter((x) => x.key !== cur);
    gstate.theme = HV.pick(others(HV.THEMES, gstate.theme)).key;
    gstate.style = HV.pick(others(HV.STYLES, gstate.style)).key;
    renderChoiceChips();
    generate(false);
    toast('🎲 隨機靈感：' + $('#plan-output .meta .accent').textContent + ' × ' + gstate.plan.style.name);
    if (window.innerWidth < 900) {
      $('#plan-output').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  $('#plan-output').addEventListener('click', (e) => {
    if (e.target.closest('#btn-again')) {
      generate(true);
      return;
    }
    const btn = e.target.closest('[data-copy]');
    if (!btn || !gstate.plan) return;
    const p = gstate.plan;
    const map = {
      'lyrics': [p.lyricsPlain, '歌詞（漢字＋拼音＋華語）'],
      'suno-style': [p.sunoStyle, 'Suno 風格 Prompt'],
      'suno-lyrics': [p.sunoLyrics, 'Suno 歌詞'],
      'udio': [p.udio, 'Udio Prompt'],
      'all': [p.fullText, '完整創作企劃']
    };
    const item = map[btn.dataset.copy];
    if (item) copyText(item[0], item[1]);
  });

  /* ==========================================================
     初始化
     ========================================================== */
  renderCatChips();
  renderVocab();
  renderChoiceChips();
  showTab(location.hash === '#studio' ? 'studio' : 'vocab');
})();
