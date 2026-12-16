import json, collections
V=json.load(open('/home/user/polish/data/new-express-vocab.json'))['words']
F=collections.defaultdict(list)
for line in open('/home/user/morf/forms.tsv',encoding='utf-8'):
    f,l,t=line.rstrip('\n').split('\t')
    for tag in t.split('+'):
        p=tag.split(':')
        if p[0]!='subst': continue
        F[l].append((f,p[1],p[2],p[3:]))
CASES=['nom','gen','dat','acc','inst','loc','voc']
out=[];miss=[];seen=set()
for w in V:
    g=w.get('gender')
    if not g: continue
    key=(w['pl'],g)
    if key in seen: continue
    seen.add(key)
    num='pl' if g=='pl' else 'sg'
    gens=[]
    for f,n,c,rest in F.get(w['pl'],[]):
        gg=[x for x in ':'.join(rest).replace('.',':').split(':') if x]
        ok = g=='pl' or (g=='m' and any(x.startswith('m') for x in gg)) or (g=='f' and 'f' in gg) or (g=='n' and any(x.startswith('n') for x in gg))
        if not ok or n!=num: continue
        gens.append((f,c))
    cs={c:[] for c in CASES}
    for f,c in gens:
        if f not in cs[c]: cs[c].append(f)
    if any(not cs[c] for c in CASES) or len({x for v in cs.values() for x in v})<3:
        miss.append((w['pl'],g,{c:v for c,v in cs.items()})); continue
    out.append({'pl':w['pl'],'g':g,'ja':w.get('ja',''),'infl':w.get('infl',''),'f':[cs[c] for c in CASES]})
json.dump(out,open('/home/user/morf/out.json','w'),ensure_ascii=False,indent=0)
print(len(out),'ok',len(miss),'missing')
for m in miss: print(m)

# preferred form first; drop rare/other-lemma variants
C=CASES
PRIMARY={('bóg','dat'):'bogu',('buk','gen'):'buka',('but','acc'):'but',('człowiek','voc'):'człowieku',
 ('Daniela','voc'):'Danielo',('ekspres','gen'):'ekspresu',('ekspres','acc'):'ekspres',('e-mail','gen'):'e-maila',
 ('e-mail','acc'):'e-mail',('hiacynt','gen'):'hiacynta',('hiacynt','acc'):'hiacynt',('kot','dat'):'kotu',
 ('makowiec','acc'):'makowiec',('Niemiec','voc'):'Niemcze',('papieros','acc'):'papierosa',('prysznic','gen'):'prysznica',
 ('tenis','gen'):'tenisa',('tenis','acc'):'tenis',('wąs','acc'):'wąs',('dom','loc'):'domu',('dom','voc'):'domu'}
DROP={'dżdżu','dżdżowi','dżdżem','domie','sporta'}
for w in out:
    for i,c in enumerate(C):
        v=[x for x in w['f'][i] if x not in DROP]
        p=PRIMARY.get((w['pl'],c))
        if p: v=[p]+[x for x in v if x!=p]
        w['f'][i]=v
    assert all(len(x)==1 for x in w['f']) or any(PRIMARY.get((w['pl'],c)) for c in C), w
data=[{'pl':w['pl'],'g':w['g'],'f':w['f']} for w in out]
s='[\n'+',\n'.join(json.dumps(d,ensure_ascii=False) for d in data)+'\n]\n'
open('/home/user/polish/data/noun-forms.json','w',encoding='utf-8').write(s)
