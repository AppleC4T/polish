# Copies the Japanese meaning from new-express-vocab.json into noun-forms.json (run after build + add-noun-errors).
import json
V=json.load(open('data/new-express-vocab.json',encoding='utf-8'))['words']
J={}
for w in V:
    if w.get('gender'): J.setdefault((w['pl'],w['gender']),{'ja':w.get('ja',''),**({'dim':True} if w.get('dim') else {})})
P='data/noun-forms.json'; D=json.load(open(P,encoding='utf-8'))
D=[{'pl':d['pl'],'g':d['g'],**J[(d['pl'],d['g'])],'f':d['f'],'e':d.get('e',[])} for d in D]
open(P,'w',encoding='utf-8').write('[\n'+',\n'.join(json.dumps(d,ensure_ascii=False) for d in D)+'\n]\n')
