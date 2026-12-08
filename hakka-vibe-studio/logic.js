/* ==========================================================================
   客韻靈感庫 Hakka Vibe Studio — 純邏輯（不依賴 DOM，可在 Node 測試）
   ========================================================================== */
(function (g) {
  'use strict';
  const HV = (g.HV = g.HV || {});

  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const sup = (s) => String(s).split('').map((c) => SUP[c] || c).join('');

  /* 搜尋用字串正規化：小寫、去除變音符號與標點 */
  function normalize(s) {
    return String(s == null ? '' : s)
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[\s·・,，。、'"“”‘’\[\]\/\-]/g, '');
  }

  const catLabel = (key) => {
    const c = HV.CATEGORIES.find((x) => x.key === key);
    return c ? c.label : key;
  };

  /* 取得某腔調下的顯示資料 */
  function view(entry, dialect) {
    const d = dialect === 'hailu' ? 'hailu' : 'sixian';
    const py = entry.syl.map((s) => (d === 'hailu' ? s.hpy : s.py)).join(' ');
    const ipa =
      '[' +
      entry.syl
        .map((s) => (d === 'hailu' ? s.hipa : s.ipa) + sup(HV.TONES[d][s.t]))
        .join(' ') +
      ']';
    const zy = entry.syl.map((s) => s.zy).join(' ');
    const tones = entry.syl.map((s) => HV.TONE_NAMES[s.t] + HV.TONES[d][s.t]).join('・');
    return { py, ipa, zy, tones };
  }

  /* 預先建立搜尋索引（兩種腔調的拼音／IPA 都可搜到） */
  HV.VOCAB.forEach((e) => {
    const a = view(e, 'sixian');
    const b = view(e, 'hailu');
    e._key = normalize(
      [e.hz, e.zh, catLabel(e.cat), a.py, b.py, a.ipa, b.ipa, a.zy, e.en, e.ja].join(' ')
    );
  });

  /* 關鍵字（空白分隔，AND 比對）＋分類篩選 */
  function filterVocab(query, cat) {
    const terms = String(query || '')
      .split(/\s+/)
      .map(normalize)
      .filter(Boolean);
    return HV.VOCAB.filter((e) => {
      if (cat && cat !== 'all' && e.cat !== cat) return false;
      return terms.every((t) => e._key.indexOf(t) !== -1);
    });
  }

  /* ---------- 隨機工具 ---------- */
  const pick = (arr, rng) => arr[Math.floor((rng || Math.random)() * arr.length)];
  const randInt = (a, b, rng) => a + Math.floor((rng || Math.random)() * (b - a + 1));
  function sample(arr, n, rng) {
    const copy = arr.slice();
    const out = [];
    const r = rng || Math.random;
    while (out.length < n && copy.length) {
      out.push(copy.splice(Math.floor(r() * copy.length), 1)[0]);
    }
    return out;
  }

  /* ---------- 創作企劃生成 ---------- */
  function buildPlan(themeKey, styleKey, rng) {
    const theme = HV.THEMES.find((t) => t.key === themeKey) || HV.THEMES[0];
    const style = HV.STYLES.find((s) => s.key === styleKey) || HV.STYLES[0];

    const title = pick(theme.titles, rng);
    const verse = sample(theme.verse, 4, rng);
    const chorus = sample(theme.chorus, 3, rng);
    const bpm = randInt(style.bpm[0], style.bpm[1], rng);
    const key = pick(style.keys, rng);
    const hook = chorus[0];

    const sunoStyle = [
      style.tags.replace('{bpm}', String(bpm)),
      theme.mood,
      'sung in Taiwanese Hakka (Sixian dialect)',
      style.vocal,
      'key of ' + key
    ].join(', ');

    const block = (label, lines) =>
      '[' + label + ']\n' + lines.map((l) => l[1]).join('\n');

    const sunoLyrics = [
      '[Intro: ' + style.intro + ']',
      block('Verse', verse),
      block('Chorus', chorus),
      block('Outro', [hook])
    ].join('\n\n');

    const udio =
      'A ' + style.name + ' song sung in Taiwanese Hakka, about ' + theme.en + '. ' +
      style.desc + '. Imagery: ' + theme.imagery + '. Mood: ' + theme.mood + '. ' +
      'Tempo around ' + bpm + ' BPM, key of ' + key + '. Vocals: ' + style.vocal + '.';

    const fmt = (label, lines) =>
      label + '\n' + lines.map((l) => l[0] + '\n' + l[1] + '\n（' + l[2] + '）').join('\n\n');

    const lyricsPlain =
      '《' + title.hz + '》 ' + title.py + ' — ' + title.en + '\n\n' +
      fmt('【Verse 主歌】', verse) + '\n\n' +
      fmt('【Chorus 副歌】', chorus);

    const concept =
      '以「' + theme.name + '」為主題，搭配 ' + style.name + ' 曲風。' + theme.desc + style.descZh;

    const fullText = [
      '【' + title.hz + ' / ' + title.en + '】',
      '主題：' + theme.name + '　曲風：' + style.name + '　BPM：' + bpm + '　調性：' + key,
      concept,
      '',
      lyricsPlain,
      '',
      '=== Suno：Style of Music ===',
      sunoStyle,
      '',
      '=== Suno：Lyrics ===',
      sunoLyrics,
      '',
      '=== Udio Prompt ===',
      udio
    ].join('\n');

    return {
      theme, style, title, verse, chorus, bpm, key, concept,
      tips: style.tips,
      sunoStyle, sunoLyrics, udio, lyricsPlain, fullText
    };
  }

  Object.assign(HV, { sup, normalize, catLabel, view, filterVocab, buildPlan, pick });
})(globalThis);
