import json, re, random, sys
P='/home/user/polish/data/noun-forms.json'
D=json.load(open(P,encoding='utf-8'))
SOFT=[('zd','ździ'),('st','ści'),('ch','sz'),('t','ci'),('d','dzi'),('s','si'),('z','zi'),('n','ni'),('ł','l'),('r','rz'),('p','pi'),('b','bi'),('f','fi'),('w','wi'),('m','mi'),('k','c'),('g','dz')]
def soft(s):
    for a,b in SOFT:
        if s.endswith(a): return s[:-len(a)]+b
    return s
BAD=re.compile(r'((ż|sz|cz|rz|dż|j)i|ii|yy|iy|yi|ji(?!e)|iie|ią$|ię$|[kg]y|cy$|^$)')
def gen_errors(w):
    N=w['f'][0][0]; g=w['g']; G=w['f'][1][0]
    if g=='pl': return [[] for _ in range(7)]
    s=G[:-1] if G[-1] in 'auyi' else G
    if g=='m' and N.endswith('a'): g='f'
    E={}
    if g=='m':
        E={'gen':[s+'a',s+'u'],'dat':[s+'owi',s+'u'],'acc':[N,s+'a'],'inst':[s+'em',s+'iem'],
           'loc':[s+'e',s+'ie',s+'u',soft(s)+'e'],'voc':[s+'e',s+'ie',s+'u',soft(s)+'e']}
    elif g=='f':
        E={'gen':[s+'y',s+'i',s+'e'],'dat':[s+'e',s+'ie',s+'i',s+'y',soft(s)+'e'],'acc':[s+'e',s+'ą',s+'ę'],
           'inst':[s+'ą',s+'em',s+'ę'],'loc':[s+'e',s+'ie',s+'i',s+'y',soft(s)+'e'],'voc':[s+'o',s+'u',s+'e']}
    elif g=='n':
        E={'gen':[s+'a',s+'u',s+'y'],'dat':[s+'u',s+'owi'],'acc':[s+'a',s+'e',s+'u'],'inst':[s+'em',s+'iem',s+'ą'],
           'loc':[s+'e',s+'ie',s+'u',soft(s)+'e'],'voc':[s+'e',s+'u',s+'a']}
    allreal={x for v in w['f'] for x in v}
    out=[]
    for i,c in enumerate(['nom','gen','dat','acc','inst','loc','voc']):
        L=[]
        for x in E.get(c,[]):
            if x in allreal or x in L or BAD.search(x): continue
            if N[0].isupper(): x=x[0].upper()+x[1:]
            L.append(x)
        out.append(L)
    return out
for w in D: w['e']=gen_errors(w)
if len(sys.argv)>1:
    random.seed(1)
    for w in random.sample(D,25): print(w['pl'],w['g'],[ (w['f'][i][0],w['e'][i]) for i in range(1,7)])
else:
    s='[\n'+',\n'.join(json.dumps(d,ensure_ascii=False) for d in D)+'\n]\n'
    open(P,'w',encoding='utf-8').write(s)
