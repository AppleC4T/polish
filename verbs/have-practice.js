// have動詞 練習: "(A) mieć B" / "(A) nie mieć B" — pick the accusative or genitive form of B.
{
  const panel = document.getElementById('miec-ex');
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const NOM = 0, GEN = 1, ACC = 3;

  // Subjects: Polish text ('' = pronoun dropped), form of mieć, Japanese, gender where known
  const SUBJECTS = [
    ['', 'mam', '（私は）'], ['', 'masz', '（君は）'], ['', 'mamy', '（私たちは）'], ['', 'macie', '（君たちは）'],
    ['On', 'ma', '彼は', 'm'], ['Ona', 'ma', '彼女は', 'f'], ['Oni', 'mają', '彼らは'],
    ['Marek', 'ma', 'マレクは', 'm'], ['Piotr', 'ma', 'ピョトルは', 'm'], ['Tomasz', 'ma', 'トマシュは', 'm'],
    ['Anna', 'ma', 'アンナは', 'f'], ['Maria', 'ma', 'マリアは', 'f'], ['Zofia', 'ma', 'ゾフィアは', 'f']
  ];
  // Nouns from new-express-vocab, grouped by the Japanese verb that fits
  const GROUPS = [
    { yes: 'を持っている。', no: 'を持っていない。', nouns: {
      rower: '自転車', samochód: '車', komputer: 'コンピューター', telefon: '電話', telewizor: 'テレビ', radio: 'ラジオ', słownik: '辞書', podręcznik: '教科書',
      książka: '本', gazeta: '新聞', komiks: '漫画', gitara: 'ギター', bilet: '切符', ołówek: '鉛筆', szklanka: 'コップ', łóżko: 'ベッド', dom: '家', garaż: 'ガレージ',
      firma: '会社', gotówka: '現金', konto: '口座', zdjęcie: '写真', łódź: 'ボート', jabłko: 'リンゴ', chleb: 'パン', woda: '水', wino: 'ワイン' } },
    { yes: 'がいる。', no: 'がいない。', nouns: {
      brat: '兄／弟', siostra: '姉／妹', syn: '息子', córka: '娘', dziecko: '子供', rodzeństwo: '兄弟姉妹', rodzina: '家族' } },
    { yes: 'がいる。', no: 'がいない。', subject: 'm', nouns: { żona: '妻' } },
    { yes: 'がいる。', no: 'がいない。', subject: 'f', nouns: { mąż: '夫' } },
    { yes: 'を飼っている。', no: 'を飼っていない。', nouns: { kot: '猫', koń: '馬' } },
    { yes: 'がある。', no: 'がない。', nouns: {
      czas: '時間', praca: '仕事', plan: '計画', pytanie: '質問', lekcja: '授業', wykład: '講義', urlop: '休暇', spotkanie: '会合', okazja: '機会', nadzieja: '希望' } }
  ];
  const ITEMS = GROUPS.flatMap(g => Object.entries(g.nouns).map(([pl, ja]) => ({ pl, ja, g })));

  let forms = null, lastPl = null;
  const makeQuestion = () => {
    const item = pick(ITEMS.filter(i => i.pl !== lastPl && forms.has(i.pl)));
    lastPl = item.pl;
    const n = forms.get(item.pl);
    const [subj, verb, subjJa] = pick(SUBJECTS.filter(s => !item.g.subject || s[3] === item.g.subject));
    const neg = Math.random() < .5;
    const key = neg ? GEN : ACC;
    const ok = n.f[key], answer = ok[0];
    // the other case first, then dictionary form / wrong endings, then other cases
    // (-je, -ce endings are real plurals such as "lekcje", so they are not used as wrong endings)
    const errs = [...n.e[ACC], ...n.e[GEN]].filter(x => !/[jc]e$/.test(x));
    const pool = [n.f[neg ? ACC : GEN][0], ...shuffle([n.f[NOM][0], ...errs]), ...shuffle(n.f.flat())];
    const wrong = [...new Set(pool)].filter(x => !ok.includes(x)).slice(0, 2);
    const start = [subj, neg ? 'nie' : '', verb].filter(Boolean).join(' ');
    return {
      n, item, answer, caseJa: neg ? '生格' : '対格', choices: shuffle([answer, ...wrong]),
      start: start[0].toUpperCase() + start.slice(1), ja: subjJa + item.ja + (neg ? item.g.no : item.g.yes)
    };
  };

  const render = () => {
    const q = makeQuestion();
    const box = el('div', 'quiz');

    const head = el('div', 'quiz-q');
    const w = el('span', 'quiz-word g-' + q.n.g, q.n.pl); w.lang = 'pl';
    const wbox = el('span', 'quiz-wordbox'); wbox.append(w, el('span', 'quiz-ja', q.item.ja + '・単数'));
    const kase = el('span', 'quiz-case', q.caseJa); kase.style.visibility = 'hidden';
    const hintBtn = el('button', 'sub-btn quiz-hint-btn', '活用表'); hintBtn.type = 'button';
    hintBtn.setAttribute('aria-expanded', 'false'); hintBtn.setAttribute('aria-controls', 'miec-ex-hint');
    const hint = el('div', 'quiz-hint'); hint.id = 'miec-ex-hint'; hint.hidden = true;
    // one table: 主格 | 対格 | 生格 (the 生格 column is added to a copy of the 対格 table)
    const table = document.querySelector('#miec-acc .decl').cloneNode(true);
    const genRows = document.querySelector('#miec-gen .decl').rows;
    [...table.rows].forEach((r, i) => r.append(genRows[i].lastElementChild.cloneNode(true)));
    hint.append(table);
    hintBtn.addEventListener('click', () => { hint.hidden = !hint.hidden; hintBtn.setAttribute('aria-expanded', !hint.hidden); });
    head.append(wbox, kase, hintBtn);

    const sentence = el('p', 'have-s'); sentence.lang = 'pl';
    const blank = el('span', 'have-blank');
    sentence.append(q.start + ' ', blank, '.');

    const list = el('div', 'quiz-choices');
    const next = el('button', 'quiz-next', '次へ'); next.type = 'button'; next.hidden = true;
    next.addEventListener('click', () => { render(); panel.querySelector('.quiz-choices button').focus(); });
    q.choices.forEach(c => {
      const b = el('button', 'quiz-choice', c); b.type = 'button'; b.lang = 'pl';
      b.addEventListener('click', () => {
        list.querySelectorAll('button').forEach(x => {
          x.disabled = true;
          if (x.textContent === q.answer) x.classList.add('correct');
        });
        if (c !== q.answer) b.classList.add('wrong');
        blank.textContent = q.answer; blank.classList.add('g-' + q.n.g);
        kase.style.visibility = '';
        next.hidden = false; next.focus();
      });
      list.append(b);
    });
    const foot = el('div', 'quiz-foot'); foot.append(next);
    box.append(head, hint, sentence, el('p', 'have-ja', q.ja), list, foot);
    panel.replaceChildren(box);
  };

  let started = false;
  document.getElementById('miec-ex-btn').addEventListener('click', () => {
    if (started) return;
    started = true;
    fetch('../data/noun-forms.json').then(r => r.json()).then(d => {
      forms = new Map(d.filter(n => n.g !== 'pl').map(n => [n.pl, n]));
      render();
    }).catch(() => { started = false; });
  });
}
