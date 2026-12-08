/* ==========================================================================
   客韻靈感庫 Hakka Vibe Studio — 內建資料
   所有資料皆內建於前端，無需後端 API。
   ========================================================================== */
(function (g) {
  'use strict';
  const HV = (g.HV = g.HV || {});

  /* ---------- 聲調對照（調值，Chao 五度標記法） ----------
     調類：1 陰平 2 陽平 3 上聲 4 去聲 5 陰入 6 陽入
     四縣：24 / 11 / 31 / 55 / 2 / 5
     海陸：53 / 55 / 24 / 11 / 5 / 2（海陸去聲實際分陰去、陽去，此處簡化為陰去 11）*/
  HV.TONES = {
    sixian: { 1: '24', 2: '11', 3: '31', 4: '55', 5: '2', 6: '5' },
    hailu: { 1: '53', 2: '55', 3: '24', 4: '11', 5: '5', 6: '2' }
  };
  HV.TONE_NAMES = { 1: '陰平', 2: '陽平', 3: '上聲', 4: '去聲', 5: '陰入', 6: '陽入' };

  HV.CATEGORIES = [
    { key: 'greet', label: '問候日常' },
    { key: 'nature', label: '自然山水' },
    { key: 'food', label: '飲食茶點' },
    { key: 'feel', label: '情感心聲' },
    { key: 'home', label: '家人故鄉' },
    { key: 'music', label: '音樂歌唱' },
    { key: 'culture', label: '文化生活' }
  ];

  /* ---------- 詞彙表 ----------
     音節格式 S(拼音, IPA(不含調), 近似注音, 調類, [海陸拼音], [海陸IPA])
     拼音採教育部客語拼音風格（不標調號，聲調見 IPA 調值與調類）。 */
  const S = (py, ipa, zy, t, hpy, hipa) => ({
    py, ipa, zy, t,
    hpy: hpy || py,
    hipa: hipa || ipa
  });
  const V = (hz, zh, cat, syl, en, ja) => ({ hz, zh, cat, syl, en, ja });

  HV.VOCAB = [
    /* 問候日常 */
    V('食飽吂', '吃飽了嗎？（客家人常見的招呼語）', 'greet',
      [S('siid', 'sit̚', 'ㄒㄧㆵ', 6), S('bau', 'pau', 'ㄅㄠ', 3), S('mang', 'maŋ', 'ㄇㄤ', 2)],
      'seet-bow-mahng', 'シッ・パウ・マン'),
    V('恁早', '早安', 'greet',
      [S('gim', 'kim', 'ㄍㄧㆬ', 3), S('zo', 'tso', 'ㄗㄛ', 3)],
      'gim-zaw', 'ギム・ゾー'),
    V('轉屋下', '回家', 'greet',
      [S('zon', 'tsɔn', 'ㄗㄛㄋ', 3), S('vug', 'vuk̚', 'ㄪㄨㆶ', 5), S('ha', 'ha', 'ㄏㄚ', 1)],
      'zawn-vook-ha', 'ゾン・ヴク・ハ'),
    V('今晡日', '今天', 'greet',
      [S('gim', 'kim', 'ㄍㄧㆬ', 1), S('bu', 'pu', 'ㄅㄨ', 1), S('ngid', 'ŋit̚', 'ㄫㄧㆵ', 5)],
      'gim-boo-ngit', 'ギム・プ・ンギッ'),

    /* 自然山水 */
    V('山', '山', 'nature',
      [S('san', 'san', 'ㄙㄢ', 1)],
      'sahn', 'サン'),
    V('日頭', '太陽', 'nature',
      [S('ngid', 'ŋit̚', 'ㄫㄧㆵ', 5), S('teu', 'tʰeu', 'ㄊㆤㄨ', 2)],
      'ngit-teh-oo', 'ンギッ・テウ'),
    V('月光', '月亮', 'nature',
      [S('ngied', 'ŋiet̚', 'ㄫㄧㆤㆵ', 6), S('gong', 'kɔŋ', 'ㄍㄛㄫ', 1)],
      'ngyet-gawng', 'ンギェッ・ゴン'),
    V('風', '風', 'nature',
      [S('fung', 'fuŋ', 'ㄈㄨㄫ', 1)],
      'foong', 'フン'),
    V('水', '水', 'nature',
      [S('sui', 'sui', 'ㄙㄨㄧ', 3)],
      'sway', 'スイ'),
    V('霧', '霧', 'nature',
      [S('mu', 'mu', 'ㄇㄨ', 4)],
      'moo', 'ム'),
    V('朝晨', '清晨、早上', 'nature',
      [S('zeu', 'tseu', 'ㄗㆤㄨ', 1), S('siin', 'sɨn', 'ㄙㆨㄋ', 2)],
      'tseh-oo-sin', 'ゼウ・スィン'),
    V('暗晡夜', '夜晚', 'nature',
      [S('am', 'am', 'ㄚㆬ', 4), S('bu', 'pu', 'ㄅㄨ', 1), S('ia', 'ia', 'ㄧㄚ', 4, 'rha', 'ʒa')],
      'am-boo-ya', 'アム・プ・ヤ'),
    V('油桐花', '油桐花（客家五月雪）', 'nature',
      [S('iu', 'iu', 'ㄧㄨ', 2, 'rhiu', 'ʒiu'), S('tung', 'tʰuŋ', 'ㄊㄨㄫ', 2), S('fa', 'fa', 'ㄈㄚ', 1)],
      'yoo-toong-fah', 'ユ・トゥン・ファ'),

    /* 飲食茶點 */
    V('食茶', '喝茶', 'food',
      [S('siid', 'sit̚', 'ㄒㄧㆵ', 6), S('ca', 'tsʰa', 'ㄘㄚ', 2)],
      'seet-tsah', 'シッ・ツァ'),
    V('擂茶', '擂茶（客家傳統飲食）', 'food',
      [S('lui', 'lui', 'ㄌㄨㄧ', 4), S('ca', 'tsʰa', 'ㄘㄚ', 2)],
      'lway-tsah', 'ルイ・ツァ'),
    V('艾粄', '艾草粄（客家點心）', 'food',
      [S('ngoi', 'ŋoi', 'ㄫㄛㄧ', 4), S('ban', 'pan', 'ㄅㄢ', 3)],
      'ngoy-bahn', 'ンゴイ・パン'),
    V('粄條', '粄條（米製麵食）', 'food',
      [S('ban', 'pan', 'ㄅㄢ', 3), S('tiau', 'tʰiau', 'ㄊㄧㄠ', 2)],
      'bahn-tyow', 'パン・ティアウ'),
    V('甜', '甜', 'food',
      [S('tiam', 'tʰiam', 'ㄊㄧㄚㆬ', 2)],
      'tyahm', 'ティアム'),

    /* 情感心聲 */
    V('靚', '漂亮、好看', 'feel',
      [S('jiang', 'tɕiaŋ', 'ㄐㄧㄚㄫ', 1)],
      'jee-ahng', 'ジアン'),
    V('歡喜', '開心、喜歡', 'feel',
      [S('fon', 'fɔn', 'ㄈㄛㄋ', 1), S('hi', 'hi', 'ㄏㄧ', 3)],
      'fawn-hee', 'フォン・ヒ'),
    V('想', '想念、思念', 'feel',
      [S('xiong', 'siɔŋ', 'ㄒㄧㄛㄫ', 3)],
      'syawng', 'シオン'),
    V('心肝', '心頭肉；心上人', 'feel',
      [S('xim', 'sim', 'ㄒㄧㆬ', 1), S('gon', 'kɔn', 'ㄍㄛㄋ', 1)],
      'sim-gawn', 'シム・ゴン'),
    V('愛', '愛；想要', 'feel',
      [S('oi', 'oi', 'ㄛㄧ', 4)],
      'oy', 'オイ'),
    V('等', '等待', 'feel',
      [S('den', 'ten', 'ㄉㆤㄋ', 3)],
      'den', 'デン'),

    /* 家人故鄉 */
    V('阿姆', '媽媽', 'home',
      [S('a', 'a', 'ㄚ', 1), S('me', 'mɛ', 'ㄇㆤ', 1)],
      'ah-meh', 'ア・メ'),
    V('阿爸', '爸爸', 'home',
      [S('a', 'a', 'ㄚ', 1), S('ba', 'pa', 'ㄅㄚ', 1)],
      'ah-bah', 'ア・パ'),
    V('故鄉', '故鄉', 'home',
      [S('gu', 'ku', 'ㄍㄨ', 4), S('hiong', 'hiɔŋ', 'ㄏㄧㄛㄫ', 1)],
      'goo-hyawng', 'グ・ヒオン'),
    V('屋下', '家、家裡', 'home',
      [S('vug', 'vuk̚', 'ㄪㄨㆶ', 5), S('ha', 'ha', 'ㄏㄚ', 1)],
      'vook-ha', 'ヴク・ハ'),

    /* 音樂歌唱 */
    V('山歌', '客家山歌（傳統歌謠）', 'music',
      [S('san', 'san', 'ㄙㄢ', 1), S('go', 'ko', 'ㄍㄛ', 1)],
      'sahn-gaw', 'サン・ゴー'),
    V('八音', '客家八音（傳統吹打樂）', 'music',
      [S('bad', 'pat̚', 'ㄅㄚㆵ', 5), S('im', 'im', 'ㄧㆬ', 1)],
      'baht-eem', 'パッ・イム'),
    V('唱', '唱歌', 'music',
      [S('cong', 'tsʰɔŋ', 'ㄘㄛㄫ', 4)],
      'tsawng', 'ツォン'),
    V('聲', '聲音', 'music',
      [S('siang', 'saŋ', 'ㄙㄧㄚㄫ', 1)],
      'syahng', 'シアン'),
    V('聽', '聽', 'music',
      [S('tang', 'tʰaŋ', 'ㄊㄚㄫ', 1)],
      'tahng', 'タン'),

    /* 文化生活 */
    V('藍衫', '客家藍衫（藍染傳統服飾）', 'culture',
      [S('lam', 'lam', 'ㄌㄚㆬ', 2), S('sam', 'sam', 'ㄙㄚㆬ', 1)],
      'lahm-sahm', 'ラム・サム'),
    V('油紙傘', '油紙傘', 'culture',
      [S('iu', 'iu', 'ㄧㄨ', 2, 'rhiu', 'ʒiu'), S('zii', 'tsɨ', 'ㄗㆨ', 3), S('san', 'san', 'ㄙㄢ', 4)],
      'yoo-tsuh-sahn', 'ユ・ツー・サン'),
    V('夜市', '夜市', 'culture',
      [S('ia', 'ia', 'ㄧㄚ', 4, 'rha', 'ʒa'), S('sii', 'sɨ', 'ㄙㆨ', 4)],
      'ya-suh', 'ヤ・スー')
  ];

  /* ---------- 創作主題 ----------
     歌詞行格式：[漢字, 拼音, 華語意思] */
  HV.THEMES = [
    {
      key: 'shange',
      name: '山歌新唱',
      emoji: '⛰️',
      desc: '把傳統山歌的呼喊與對唱，換上現代的聲音。',
      en: 'reviving Hakka mountain folk songs with a modern voice',
      mood: 'rustic, uplifting, proud, open mountain air, call-and-response vocals',
      imagery: 'mountain ridges, wind, Hakka folk song call-and-response',
      titles: [
        { hz: '山歌毋會老', py: 'San Go M Voi Lo', en: 'Mountain Songs Never Grow Old' },
        { hz: '新唱山歌', py: 'Xin Cong San Go', en: 'Mountain Song, Newly Sung' },
        { hz: '分日頭聽', py: 'Bun Ngid Teu Tang', en: 'Sung for the Sun' }
      ],
      verse: [
        ['山頂个風恁涼', 'san dang ge fung gim liong', '山頂的風這麼涼'],
        ['阿哥唱，阿妹來和', 'a go cong, a moi loi vo', '哥哥唱，妹妹來和'],
        ['風吹過山崗', 'fung coi go san gong', '風吹過山崗'],
        ['老歌仔換新聲來唱', 'lo go e von xin siang loi cong', '老歌換上新的聲音來唱'],
        ['一條山歌分日頭聽', 'yit tiau san go bun ngid teu tang', '一首山歌唱給太陽聽'],
        ['唱到天光', 'cong do tien gong', '唱到天亮']
      ],
      chorus: [
        ['山歌毋會老', 'san go m voi lo', '山歌不會老'],
        ['唱出去，恁遠恁遠', 'cong cud hi gim ien gim ien', '唱出去，好遠好遠'],
        ['聲音比山較高', 'siang im bi san ka go', '聲音比山還高'],
        ['心肝肚个話，用歌來講', 'xim gon du ge fa iung go loi gong', '心裡的話，用歌來說']
      ]
    },
    {
      key: 'return',
      name: '返鄉青年',
      emoji: '🧳',
      desc: '出外打拚多年，終於把行李放回屋下的那一刻。',
      en: 'a young person returning to their Hakka hometown after years away',
      mood: 'nostalgic, bittersweet, homecoming warmth, quietly hopeful',
      imagery: 'a young traveler with a suitcase, a mother waiting at a doorway, a warm kitchen',
      titles: [
        { hz: '轉屋下', py: 'Zon Vug Ha', en: 'Coming Home' },
        { hz: '阿姆，我轉來咧', py: 'A Me, Ngai Zon Loi Le', en: "Mom, I'm Back" },
        { hz: '出外幾年', py: 'Cud Ngoi Gi Ngien', en: 'Years Away' }
      ],
      verse: [
        ['背等行李轉屋下', 'boi den hang li zon vug ha', '背著行李回家'],
        ['阿姆企等門口等', 'a me kiu den mun hau den', '媽媽站在門口等'],
        ['城市个電火恁靚', 'siang sii ge tien fo gim jiang', '城市的燈火好漂亮'],
        ['出外幾年', 'cud ngoi gi ngien', '出外幾年'],
        ['灶下个飯菜熱當當', 'zo ha ge fan coi ngiad dong dong', '廚房的飯菜熱騰騰'],
        ['故鄉个月光無變', 'gu hiong ge ngied gong mo bien', '故鄉的月光沒變']
      ],
      chorus: [
        ['轉來就係最好个事', 'zon loi qiu he zui ho ge sii', '回來就是最好的事'],
        ['一句食飽吂，暖到心肝肚', 'yit gi siid bau mang, non do xim gon du', '一句吃飽了嗎，暖到心裡'],
        ['阿姆，我轉來咧', 'a me, ngai zon loi le', '媽，我回來了'],
        ['屋下，永遠有一盞燈', 'vug ha, iung ien iu yit zam den', '家裡永遠有一盞燈']
      ]
    },
    {
      key: 'tea',
      name: '茶園晨霧',
      emoji: '🍃',
      desc: '山間茶園、清晨薄霧與一杯慢慢喝的熱茶。',
      en: 'a misty morning in a hillside Hakka tea garden',
      mood: 'serene, misty, gentle, pastoral, slow sunrise',
      imagery: 'terraced tea gardens, morning fog, a tea picker',
      titles: [
        { hz: '朝晨茶園', py: 'Zeu Siin Ca Ien', en: 'Morning in the Tea Garden' },
        { hz: '茶香', py: 'Ca Hiong', en: 'Scent of Tea' },
        { hz: '霧散了', py: 'Mu San Liau', en: 'When the Mist Lifts' }
      ],
      verse: [
        ['朝晨茶園起霧', 'zeu siin ca ien hi mu', '清晨茶園起霧'],
        ['茶香飄過半山腰', 'ca hiong peu go ban san ieu', '茶香飄過半山腰'],
        ['採茶阿妹行過來', 'coi ca a moi hang go loi', '採茶姑娘走過來'],
        ['露水沾衫袖', 'lu sui zam sam xiu', '露水沾上衣袖'],
        ['日頭慢慢來', 'ngid teu man man loi', '太陽慢慢升起'],
        ['山風輕輕', 'san fung kin kin', '山風輕輕']
      ],
      chorus: [
        ['一杯熱茶，暖等手心', 'yit bi ngiad ca, non den su xim', '一杯熱茶，暖著手心'],
        ['霧散了，山就靚了', 'mu san liau, san qiu jiang liau', '霧散了，山就漂亮了'],
        ['茶香留心肝肚', 'ca hiong liu xim gon du', '茶香留在心裡'],
        ['慢慢食，慢慢想', 'man man siid, man man xiong', '慢慢喝，慢慢想']
      ]
    },
    {
      key: 'night',
      name: '夜市戀曲',
      emoji: '🏮',
      desc: '燈火、熱湯與牽手走過人群的小小浪漫。',
      en: 'a playful romance wandering through a night market',
      mood: 'playful, romantic, neon glow, bustling street ambience, flirty',
      imagery: 'neon lanterns, steaming food stalls, holding hands in a crowd',
      titles: [
        { hz: '今晡日夜市', py: 'Gim Bu Ngid Ia Sii', en: 'Tonight at the Night Market' },
        { hz: '牽等手', py: 'Kien Den Su', en: 'Holding Hands' },
        { hz: '心肝跳毋停', py: 'Xim Gon Tiau M Tin', en: "Heart Won't Stop Racing" }
      ],
      verse: [
        ['夜市个電火閃閃', 'ia sii ge tien fo siam siam', '夜市的燈火閃閃'],
        ['粄條愛食燒燒个', 'ban tiau oi siid seu seu ge', '粄條要吃熱熱的'],
        ['牽等你个手行過人群', 'kien den ngi ge su hang go ngin kiun', '牽著你的手走過人群'],
        ['今晡日夜市个月光', 'gim bu ngid ia sii ge ngied gong', '今晚夜市的月光'],
        ['你一笑，我就軟', 'ngi yit seu, ngai qiu ngion', '你一笑，我就心軟'],
        ['心肝跳毋停', 'xim gon tiau m tin', '心跳停不下來']
      ],
      chorus: [
        ['我愛你', 'ngai oi ngi', '我愛你'],
        ['今晡日毋好轉屋下', 'gim bu ngid m ho zon vug ha', '今晚先別回家'],
        ['牽等手，毋好放', 'kien den su, m ho biong', '牽著手，不要放'],
        ['月光下底，有你就好', 'ngied gong ha di, iu ngi qiu ho', '月光下，有你就好']
      ]
    }
  ];

  /* ---------- 曲風 ---------- */
  HV.STYLES = [
    {
      key: 'folk',
      name: 'Indie Folk',
      emoji: '🎸',
      descZh: '木吉他指彈、溫暖氣音，像在山邊小屋裡輕唱。',
      desc: 'Warm, intimate acoustic storytelling with fingerpicked guitar',
      tags: 'indie folk, acoustic fingerpicked guitar, soft upright bass, light brushed percussion, warm intimate vocals, {bpm} BPM',
      vocal: 'breathy, tender female vocal with light harmonies',
      intro: 'solo fingerpicked acoustic guitar',
      keys: ['G major', 'D major', 'A minor', 'C major'],
      bpm: [84, 100],
      tips: [
        '主歌只留吉他與人聲，副歌再加入低音提琴與和聲。',
        '客語聲調起伏明顯，旋律線可貼近語調再微調，聽感會更自然。',
        '間奏可放入一小段八音或山歌動機，作為辨識度記號。'
      ]
    },
    {
      key: 'lofi',
      name: 'Lo-fi Hip Hop',
      emoji: '🎧',
      descZh: '黑膠雜音與鬆弛鼓點，適合半說半唱的客語敘事。',
      desc: 'Dusty drums, vinyl crackle and mellow keys under a laid-back hook',
      tags: 'lo-fi hip hop, dusty boom-bap drums, vinyl crackle, mellow Rhodes keys, jazzy samples, laid-back vocals, {bpm} BPM',
      vocal: 'relaxed half-sung half-rapped verses with a soft sung hook',
      intro: 'vinyl crackle with a muted Rhodes keys loop',
      keys: ['F major', 'E minor', 'A minor', 'D minor'],
      bpm: [70, 86],
      tips: [
        '主歌用半說半唱，客語的聲調可自然形成節奏感。',
        '可取樣日常環境聲（雨聲、市集、茶具碰撞）鋪在底層。',
        '副歌只重複一句最短的客語 hook，容易讓人記住。'
      ]
    },
    {
      key: 'bayin',
      name: '客家八音電音',
      emoji: '🎺',
      descZh: '嗩吶、二胡與鑼鈸採樣，混入電子節奏與 drop。',
      desc: 'Hakka bayin ensemble textures fused with festival electronic production',
      tags: 'Hakka bayin fusion electronic, suona, erhu and gong samples, festival EDM drop, punchy synth bass, energetic vocals, {bpm} BPM',
      vocal: 'bright, powerful vocal with chant-like shouted hooks',
      intro: 'a suona call answered by a single gong hit',
      keys: ['D minor', 'E minor', 'A minor', 'G minor'],
      bpm: [120, 132],
      tips: [
        '前奏先放嗩吶旋律，再接電子鼓進入 drop，對比最明顯。',
        '把「山歌毋會老」這類短句做成人聲採樣，當作 drop 的口號。',
        '低頻保持乾淨，讓嗩吶與二胡的音色浮在上方。'
      ]
    },
    {
      key: 'citypop',
      name: 'City Pop',
      emoji: '🌃',
      descZh: '八〇年代都會律動、Slap bass 與亮晶晶的合成器。',
      desc: 'Glossy 80s groove with slap bass, bright synths and saxophone',
      tags: '1980s city pop, slap bass, glossy analog synths, funky guitar, saxophone, breezy vocals, {bpm} BPM',
      vocal: 'smooth, airy vocal with stacked harmonies',
      intro: 'a bright synth arpeggio over a funky guitar riff',
      keys: ['Bb major', 'Eb major', 'F major', 'C major'],
      bpm: [104, 116],
      tips: [
        '副歌可以用大七和弦收尾，帶出都會夜景的氣氛。',
        '客語歌詞與英語短句混搭（如 hook 加一句英文），更有復古國際感。',
        '間奏留給薩克斯風，作為整首歌的記憶點。'
      ]
    }
  ];
})(globalThis);
