# Construit yt_l04p_erreurs.js : l04 peps (accroche, 5 erreurs, CTA milieu, total, plan, FAQ, règles)
# Ordre voix : c1..c5, cta, c6..c10 — scènes dans outils/l04p_scenes.py (ancres de texte)
import re, subprocess, unicodedata, json
from collections import Counter
ROOT='/home/claude/tradeinvest-videos/'
PARTS=['c1','c2','c3','c4','c5','cta','c6','c7','c8','c9','c10']
txt=open(ROOT+'youtube/long/l04p_script_voix.txt').read()
CH=[re.sub(r'\[[a-z]+\]','',re.sub(r'\s+',' ',c)).strip() for c in re.split(r'=== C\d+ ===',txt)[1:]]
CTA="Petite parenthèse. Si tu veux aller plus loin que cette vidéo, et avoir une méthode complète, étape par étape, pour organiser ton budget, ton épargne et tes premiers investissements, j'ai créé une formation : Treyd Ine-veste Academy. Le lien est dans la description. Et sinon, applique simplement ce que tu vois ici : c'est gratuit ! Allez, on reprend."
TX=CH[:5]+[CTA]+CH[5:]
def norm(s): return ''.join(c for c in unicodedata.normalize('NFD',s.lower()) if unicodedata.category(c)!='Mn')
D=[];SIL=[]
for p in PARTS:
    f=ROOT+f'voix/yt_l04p_{p}.wav'
    D.append(float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f])))
    o=subprocess.run(['ffmpeg','-i',f,'-af','silencedetect=noise=-35dB:d=0.25','-f','null','-'],capture_output=True,text=True).stderr
    SIL.append([float(x) for x in re.findall(r'silence_end: ([0-9.]+)',o)])
OFF=[];t=0.4
for d in D: OFF.append(round(t,2)); t+=d+1.0
END=round(t+1.5,2)
def at(k,anchor):
    if anchor is None: return OFF[k] if k>0 else 0.0
    T=norm(TX[k]); a=norm(anchor); i=T.find(a)
    if i<0: raise SystemExit(f'ancre introuvable partie {k}: {anchor}')
    est=i/len(T)*(D[k]-0.4)+0.15
    near=[s for s in SIL[k] if abs(s-est)<1.6]
    r=min(near,key=lambda s:abs(s-est)) if near else est
    return round(OFF[k]+r-0.1,2)
exec(open(ROOT+'outils/l04p_scenes.py').read())
rows=sorted([(at(k,a),img,h,pos) for k,a,img,h,pos in SC],key=lambda r:r[0])
for i in range(1,len(rows)):
    if rows[i][0]<rows[i-1][0]+1.3: rows[i]=(round(rows[i-1][0]+1.3,2),)+rows[i][1:]
js=open(ROOT+'outils/l0xv2_helpers.js').read()
js+='const S=[\n'+',\n'.join(f"[{r[0]},'{r[1]}',{r[2]},'{r[3]}']" for r in rows)+'\n];\n'
js+=f"const END={END};\nconst scenes=S.map((s,i)=>({{dur:+((i<S.length-1?S[i+1][0]:END)-s[0]).toFixed(2),bg:'bg/'+s[1]+'.jpg',html:s[2],pos:s[3]}}));\nscenes.forEach((s,i)=>{{if(s.dur<=0)throw 'dur '+i;}});\nmodule.exports={{name:'yt_l04p_erreurs',engine:'engine5doc169.html',cover:1.5,scenes}};\n"
open(ROOT+'outils/yt_l04p_erreurs.js','w').write(js)
json.dump({'OFF':OFF,'D':D,'END':END},open(ROOT+'outils/l04p_off.json','w'))
gaps=[round(rows[i+1][0]-rows[i][0],1) for i in range(len(rows)-1)]
print('OFF',OFF,'END',END,'scènes',len(rows),'max gap',max(gaps)); print(Counter(r[1] for r in rows).most_common(6))
