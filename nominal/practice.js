// 名詞文 練習: build "XはYだ" as a Polish sentence with to or być.
{
  const panel = document.getElementById('ns-quiz');
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  const CASE = ['主', '生', '与', '対', '造', '前'];
  const OBLIQUE = [1, 2, 3, 4, 5];
  const GEN = { m: '男', f: '女', n: '中' };

  // Japanese labels for the nouns used (from new-express-vocab meanings)
  const JA = {
    'Kraków': 'クラクフ', 'Gdańsk': 'グダンスク', 'Lublin': 'ルブリン', 'Poznań': 'ポズナン', 'Warszawa': 'ワルシャワ', 'Łódź': 'ウッチ', 'Jokohama': '横浜', 'miasto': '都市',
    'Polska': 'ポーランド', 'Japonia': '日本', 'Francja': 'フランス', 'Kanada': 'カナダ', 'Argentyna': 'アルゼンチン', 'Ukraina': 'ウクライナ', 'Anglia': 'イギリス', 'kraj': '国',
    'Wisła': 'ヴィスワ川', 'rzeka': '川', 'Niagara': 'ナイアガラ', 'wodospad': '滝',
    'wódka': 'ウオッカ', 'wino': 'ワイン', 'piwo': 'ビール', 'alkohol': 'お酒', 'tenis': 'テニス', 'sport': 'スポーツ',
    'śniadanie': '朝食', 'obiad': '昼食', 'kolacja': '夕食', 'lunch': 'ランチ', 'posiłek': '食事', 'hiacynt': 'ヒヤシンス', 'kwiat': '花',
    'Marek': 'マレク', 'Jan': 'ヤン', 'Piotr': 'ピョトル', 'Tomasz': 'トマシュ', 'Paweł': 'パヴェウ', 'Michał': 'ミハウ', 'Robert': 'ロベルト', 'Andrzej': 'アンジェイ', 'Krzysztof': 'クシシュトフ',
    'Anna': 'アンナ', 'Maria': 'マリア', 'Zofia': 'ゾフィア', 'Katarzyna': 'カタジナ', 'Barbara': 'バルバラ', 'Renata': 'レナタ', 'Małgorzata': 'マウゴジャタ',
    'ojciec': '父', 'brat': '兄', 'syn': '息子', 'dziadek': '祖父', 'mąż': '夫', 'sąsiad': '隣人', 'kolega': '友人',
    'matka': '母', 'siostra': '姉', 'córka': '娘', 'babcia': '祖母', 'żona': '妻', 'sąsiadka': '隣人', 'koleżanka': '友人',
    'student': '学生', 'lekarz': '医者', 'nauczyciel': '教師', 'inżynier': 'エンジニア', 'dentysta': '歯医者', 'pianista': 'ピアニスト', 'profesor': '教授', 'poeta': '詩人',
    'biznesmen': 'ビジネスマン', 'sprzedawca': '店員', 'turysta': '旅行者', 'astronom': '天文学者', 'Polak': 'ポーランド人', 'Japończyk': '日本人', 'Niemiec': 'ドイツ人',
    'Amerykanin': 'アメリカ人', 'Czech': 'チェコ人', 'Rosjanin': 'ロシア人',
    'studentka': '学生', 'lekarka': '医者', 'nauczycielka': '教師', 'dentystka': '歯医者', 'sekretarka': '秘書', 'modelka': 'モデル', 'turystka': '旅行者',
    'Polka': 'ポーランド人', 'Japonka': '日本人', 'Niemka': 'ドイツ人', 'Amerykanka': 'アメリカ人', 'Czeszka': 'チェコ人', 'Rosjanka': 'ロシア人',
    'herbata': 'お茶', 'kawa': 'コーヒー', 'zupa': 'スープ', 'ciastko': 'ケーキ', 'makowiec': 'ケシの実ケーキ', 'dżem': 'ジャム', 'chleb': 'パン', 'ser': 'チーズ',
    'dom': '家', 'pokój': '部屋', 'samochód': '車', 'rower': '自転車', 'komputer': 'コンピューター', 'telefon': '電話', 'słownik': '辞書', 'podręcznik': '教科書',
    'książka': '本', 'tekst': 'テキスト', 'pytanie': '質問', 'lekcja': '授業', 'hotel': 'ホテル', 'restauracja': 'レストラン', 'góra': '山', 'jezioro': '湖',
    'pogoda': '天気', 'lato': '夏'
  };

  const PRON = {
    ja: { ja: '私', person: 0, wrong: [['mnie', 1], ['mną', 4]] },
    ty: { ja: '君', person: 1, wrong: [['ciebie', 1], ['tobie', 2], ['tobą', 4]] },
    on: { ja: '彼', person: 2, g: 'm', wrong: [['jego', 1], ['jemu', 2], ['nim', 4]] },
    ona: { ja: '彼女', person: 2, g: 'f', wrong: [['jej', 1], ['nią', 4]] }
  };
  const BYC = [['jestem', '1単'], ['jesteś', '2単'], ['jest', '3単'], ['jesteśmy', '1複'], ['jesteście', '2複'], ['są', '3複']];

  const NAMES_M = ['Marek', 'Jan', 'Piotr', 'Tomasz', 'Paweł', 'Michał', 'Robert', 'Andrzej', 'Krzysztof'];
  const NAMES_F = ['Anna', 'Maria', 'Zofia', 'Katarzyna', 'Barbara', 'Renata', 'Małgorzata'];
  const FAM_M = ['ojciec', 'brat', 'syn', 'dziadek', 'mąż', 'sąsiad', 'kolega'];
  const FAM_F = ['matka', 'siostra', 'córka', 'babcia', 'żona', 'sąsiadka', 'koleżanka'];
  const JOB_M = ['student', 'lekarz', 'nauczyciel', 'inżynier', 'dentysta', 'pianista', 'profesor', 'poeta', 'biznesmen', 'sprzedawca', 'turysta', 'astronom',
    'Polak', 'Japończyk', 'Niemiec', 'Amerykanin', 'Czech', 'Rosjanin'];
  const JOB_F = ['studentka', 'lekarka', 'nauczycielka', 'dentystka', 'sekretarka', 'modelka', 'turystka', 'Polka', 'Japonka', 'Niemka', 'Amerykanka', 'Czeszka', 'Rosjanka'];
  // pairs that would not make sense
  const SKIP = { dziadek: ['student', 'turysta'], babcia: ['studentka', 'modelka'], syn: ['profesor'], córka: ['sekretarka'] };

  // Noun predicate groups: subject list, predicate list, pronoun subjects allowed (być only)
  const NOUN_GROUPS = [
    { s: ['Kraków', 'Gdańsk', 'Lublin', 'Poznań', 'Warszawa', 'Łódź', 'Jokohama'], p: ['miasto'] },
    { s: ['Polska', 'Japonia', 'Francja', 'Kanada', 'Argentyna', 'Ukraina', 'Anglia'], p: ['kraj'] },
    { s: ['Wisła'], p: ['rzeka'] },
    { s: ['Niagara'], p: ['wodospad'] },
    { s: ['wódka', 'wino', 'piwo'], p: ['alkohol'] },
    { s: ['tenis'], p: ['sport'] },
    { s: ['śniadanie', 'obiad', 'kolacja', 'lunch'], p: ['posiłek'] },
    { s: ['hiacynt'], p: ['kwiat'] },
    { s: [...NAMES_M, ...FAM_M], p: JOB_M, pron: ['ja', 'ty', 'on'], w: 14 },
    { s: [...NAMES_F, ...FAM_F], p: JOB_F, pron: ['ja', 'ty', 'ona'], w: 14 }
  ];

  // Adjectives: [masculine form, gloss, Japanese predicate]
  const PEOPLE_ADJ = [
    ['młody', '若い', '若い'], ['stary', '年をとった', '年をとっている'], ['zmęczony', '疲れた', '疲れている'], ['chory', '病気の', '病気だ'],
    ['zdrowy', '健康な', '元気だ'], ['głodny', '空腹の', 'お腹が空いている'], ['szczęśliwy', '幸せな', '幸せだ'], ['wesoły', '陽気な', '陽気だ'],
    ['smutny', '悲しい', '悲しい'], ['wysoki', '背が高い', '背が高い'], ['niski', '背が低い', '背が低い'], ['miły', '感じの好い', '感じがいい'],
    ['sympatyczny', '感じの好い', '感じがいい'], ['znany', '有名な', '有名だ'], ['życzliwy', '親切な', '親切だ'], ['gadatliwy', 'おしゃべりな', 'おしゃべりだ'],
    ['wykształcony', '教養のある', '教養がある']
  ];
  const A = {
    duży: ['duży', '大きい', '大きい'], mały: ['mały', '小さい', '小さい'], nowy: ['nowy', '新しい', '新しい'], stary: ['stary', '古い', '古い'],
    ładny: ['ładny', 'きれいな', 'きれいだ'], drogi: ['drogi', '高価な', '高い'], tani: ['tani', '安い', '安い'], piękny: ['piękny', '美しい', '美しい'],
    gorący: ['gorący', '熱い', '熱い'], słodki: ['słodki', '甘い', '甘い'], dobry: ['dobry', 'おいしい', 'おいしい'], smaczny: ['smaczny', 'おいしい', 'おいしい'],
    pyszny: ['pyszny', 'おいしい', 'おいしい'], trudny: ['trudny', '難しい', '難しい'], wysoki: ['wysoki', '高い', '高い']
  };
  const ADJ_GROUPS = [
    { s: [...NAMES_M, ...FAM_M], a: [...PEOPLE_ADJ, ['przystojny', 'ハンサムな', 'ハンサムだ']], pron: ['ja', 'ty', 'on'], w: 14 },
    { s: [...NAMES_F, ...FAM_F], a: [...PEOPLE_ADJ, ['ładny', 'きれいな', 'きれいだ']], pron: ['ja', 'ty', 'ona'], w: 14 },
    { s: ['herbata', 'kawa'], a: [A.gorący, A.słodki, A.dobry, A.smaczny] },
    { s: ['zupa'], a: [A.gorący, A.dobry, A.smaczny] },
    { s: ['ciastko', 'makowiec', 'dżem'], a: [A.słodki, A.pyszny, A.smaczny] },
    { s: ['chleb', 'ser'], a: [A.dobry, A.smaczny, A.drogi, A.tani] },
    { s: ['dom', 'pokój'], a: [A.duży, A.mały, A.nowy, A.stary, A.ładny] },
    { s: ['samochód', 'rower', 'komputer', 'telefon'], a: [A.nowy, A.stary, A.drogi, A.tani] },
    { s: ['słownik', 'książka'], a: [A.nowy, A.stary, A.drogi, A.tani] },
    { s: ['podręcznik', 'tekst', 'pytanie', 'lekcja'], a: [A.trudny] },
    { s: ['hotel', 'restauracja'], a: [A.drogi, A.tani, A.nowy, A.duży, A.mały, A.ładny] },
    { s: ['Kraków', 'Warszawa', 'Gdańsk', 'Lublin', 'Poznań', 'miasto'], a: [A.piękny, A.duży, A.stary] },
    { s: ['góra'], a: [A.wysoki] },
    { s: ['jezioro'], a: [A.duży, A.piękny] },
    { s: ['Polska', 'Japonia'], a: [A.piękny] },
    { s: ['pogoda'], a: [['ładny', 'よい', 'いい']] },
    { s: ['lato'], a: [['gorący', '暑い', '暑い']] }
  ];
  const ADJ_SKIP = { dziadek: ['młody'], babcia: ['młody'], syn: ['stary'], córka: ['stary'] };

  // regular adjective endings: nominative and instrumental singular
  const adjForms = (m, g) => {
    const soft = m.endsWith('i') && !/[kg]i$/.test(m);
    const stem = m.slice(0, -1);
    const nom = { m, f: stem + (soft ? 'ia' : 'a'), n: m.endsWith('i') ? stem + 'ie' : stem + 'e' }[g];
    const inst = g === 'f' ? stem + (soft ? 'ią' : 'ą') : m + 'm';
    return { nom, inst };
  };

  const weighted = groups => {
    const pool = groups.flatMap(gr => Array(gr.w || gr.s.length).fill(gr));
    return pick(pool);
  };

  let nouns = null, loading = null;
  const load = () => loading = loading || fetch('../data/noun-forms.json').then(r => r.json()).then(d => {
    nouns = Object.fromEntries(d.map(n => [n.pl, n]));
  });
  const form = (w, c) => nouns[w].f[c][0];

  // subject column: correct nominative + one wrong case
  const subject = (w, allowPron) => {
    if (allowPron && PRON[w]) {
      const p = PRON[w];
      const [wf, wc] = pick(p.wrong);
      return { ja: p.ja, person: p.person, g: p.g, opts: [{ pl: w, ja: p.ja, tag: '主', ok: true }, { pl: wf, ja: p.ja, tag: CASE[wc] }] };
    }
    const n = nouns[w];
    const nom = form(w, 0);
    const c = pick(OBLIQUE.filter(i => form(w, i) !== nom));
    return { ja: JA[w], person: 2, g: n.g, opts: [{ pl: nom, ja: JA[w], tag: '主', ok: true }, { pl: form(w, c), ja: JA[w], tag: CASE[c] }] };
  };

  const subjectsOf = (gr, useTo) => {
    const s = gr.s.slice();
    if (!useTo && gr.pron) s.push(...gr.pron.flatMap(p => Array(3).fill(p)));
    return s;
  };

  const verbCol = person => {
    const ok = BYC[person];
    const wrong = shuffle(BYC.filter(b => b !== ok)).slice(0, 2);
    return shuffle([ok, ...wrong].map(([pl, tag]) => ({ pl, ja: 'である', tag, ok: pl === ok[0] })));
  };

  const makeQuestion = () => {
    const kind = pick(['to', 'byc', 'adj']);
    if (kind === 'adj') {
      const gr = weighted(ADJ_GROUPS);
      const sw = pick(subjectsOf(gr, false));
      const S = subject(sw, true);
      const a = pick(gr.a.filter(x => !(ADJ_SKIP[sw] || []).includes(x[0])));
      const g = S.g || pick(['m', 'f']);
      const f = adjForms(a[0], g);
      const wrongs = [{ pl: f.inst, ja: a[1], tag: GEN[g] + '造' }];
      if (S.g && g !== 'n') {
        const og = g === 'm' ? 'f' : 'm';
        wrongs.push({ pl: adjForms(a[0], og).nom, ja: a[1], tag: GEN[og] + '主' });
      }
      return {
        jp: `${S.ja}は${a[2]}。`,
        cols: [shuffle(S.opts), verbCol(S.person), shuffle([{ pl: f.nom, ja: a[1], tag: GEN[g] + '主', ok: true }, pick(wrongs)])]
      };
    }
    const useTo = kind === 'to';
    const gr = weighted(NOUN_GROUPS);
    const sw = pick(subjectsOf(gr, useTo));
    const S = subject(sw, !useTo);
    const pw = pick(gr.p.filter(p => !(SKIP[sw] || []).includes(p)));
    const nom = form(pw, 0), inst = form(pw, 4);
    const pred = useTo
      ? [{ pl: nom, ja: JA[pw], tag: '主', ok: true }, { pl: inst, ja: JA[pw], tag: '造' }]
      : [{ pl: inst, ja: JA[pw], tag: '造', ok: true }, { pl: nom, ja: JA[pw], tag: '主' }];
    return {
      jp: `${S.ja}は${JA[pw]}だ。`,
      cols: [shuffle(S.opts), useTo ? null : verbCol(S.person), shuffle(pred)]
    };
  };

  const choice = o => {
    const b = el('button', 'quiz-choice ns-choice'); b.type = 'button';
    const w = el('span', 'ns-pl', o.pl); w.lang = 'pl';
    const g = el('span', 'g', o.ja);
    g.append(el('i', null, o.tag));
    b.append(w, g);
    return b;
  };

  const render = () => {
    const q = makeQuestion();
    const box = el('div', 'quiz');
    const head = el('p', 'ns-jp', q.jp);
    const row = el('div', 'ns-cols');
    const next = el('button', 'quiz-next', '次へ'); next.type = 'button'; next.hidden = true;
    next.addEventListener('click', () => { render(); panel.querySelector('.ns-choice').focus(); });
    let left = q.cols.filter(Boolean).length;
    q.cols.forEach(col => {
      const c = el('div', 'ns-col');
      if (!col) {
        const t = el('div', 'ns-to');
        const w = el('span', 'ns-pl', 'to'); w.lang = 'pl';
        t.append(w, el('span', 'g', '連辞'));
        c.append(t);
      } else {
        col.forEach(o => {
          const b = choice(o);
          b.addEventListener('click', () => {
            [...c.children].forEach((x, i) => {
              x.disabled = true;
              if (col[i].ok) x.classList.add('correct');
            });
            if (!o.ok) b.classList.add('wrong');
            if (--left === 0) { next.hidden = false; next.focus(); }
          });
          c.append(b);
        });
      }
      row.append(c);
    });
    const foot = el('div', 'quiz-foot'); foot.append(next);
    box.append(head, row, foot);
    panel.replaceChildren(box);
  };

  const start = () => { if (!panel.firstChild) load().then(render); };
  document.querySelector('[aria-controls="ex"]').addEventListener('click', start);
  if (!document.getElementById('ex').hidden) start();
  window.addEventListener('hashchange', () => { if (location.hash === '#ex') start(); });
}
