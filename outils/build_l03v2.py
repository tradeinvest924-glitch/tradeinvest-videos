# Construit yt_l03v2_pea.js : scènes calées par ancres de phrases (position proportionnelle + silences)
import re, subprocess, unicodedata, json
ROOT='/home/claude/tradeinvest-videos/'
txt=open(ROOT+'youtube/long/l03v2_script_voix.txt').read()
CH=[re.sub(r'\s+',' ',c).strip() for c in re.split(r'=== C\d+ ===',txt)[1:]]
# C8 a été re-synthétisé avec « D'abord / Ensuite / Troisième chose / Puis / Et enfin »
CH[7]=CH[7].replace('Étape un :','D\'abord :').replace('Étape deux :','Ensuite :').replace('Étape trois :','Troisième chose :').replace('Étape quatre : une fois le matelas en place,','Puis, une fois le matelas en place :').replace('Et étape cinq, la plus dure :','Et enfin, le plus dur :')
CH[8]=CH[8].replace('trois questions','quelques questions').replace('Et une quatrième, en bonus','Et une dernière, en bonus')
CH[9]=CH[9].replace('On récapitule.','Bon, on récapitule.')
def norm(s): return ''.join(c for c in unicodedata.normalize('NFD',s.lower()) if unicodedata.category(c)!='Mn')
D=[];SIL=[]
for i in range(1,11):
    f=ROOT+f'voix/yt_l03v2_c{i}.wav'
    D.append(float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f])))
    o=subprocess.run(['ffmpeg','-i',f,'-af','silencedetect=noise=-35dB:d=0.25','-f','null','-'],capture_output=True,text=True).stderr
    SIL.append([float(x) for x in re.findall(r'silence_end: ([0-9.]+)',o)])
OFF=[];t=0.4
for d in D: OFF.append(round(t,2)); t+=d+1.0
END=round(t+1.5,2)
def at(c,anchor):
    if anchor is None: return OFF[c-1] if c>1 else 0.0
    T=norm(CH[c-1]); a=norm(anchor); k=T.find(a)
    if k<0: raise SystemExit(f'ancre introuvable C{c}: {anchor}')
    est=k/len(T)*(D[c-1]-0.4)+0.15
    near=[s for s in SIL[c-1] if abs(s-est)<1.6]
    r=min(near,key=lambda s:abs(s-est)) if near else est
    return round(OFF[c-1]+r-0.1,2)
exec(open(ROOT+'outils/l03v2_scenes.py').read())   # définit SC = [(c, ancre, image, html_js, pos)]
rows=[]
for c,a,img,h,pos in SC:
    rows.append((at(c,a),img,h,pos))
rows.sort(key=lambda r:r[0])
for i in range(1,len(rows)):
    if rows[i][0]<rows[i-1][0]+1.3: rows[i]=(round(rows[i-1][0]+1.3,2),)+rows[i][1:]
for i in range(1,len(rows)):
    if rows[i][0]-rows[i-1][0]<1.0: print('court',rows[i-1][0],rows[i][0],rows[i][1])
js=open(ROOT+'outils/l0xv2_helpers.js').read()
js+='const S=[\n'+',\n'.join(f"[{r[0]},'{r[1]}',{r[2]},'{r[3] or ''}']" for r in rows)+'\n];\n'
js+=f"const END={END};\nconst scenes=S.map((s,i)=>({{dur:+((i<S.length-1?S[i+1][0]:END)-s[0]).toFixed(2),bg:'bg/'+s[1]+'.jpg',html:s[2],pos:s[3]}}));\nscenes.forEach((s,i)=>{{if(s.dur<=0)throw 'dur '+i;}});\nmodule.exports={{name:'yt_l03v2_pea',engine:'engine5doc169.html',cover:1.5,scenes}};\n"
open(ROOT+'outils/yt_l03v2_pea.js','w').write(js)
json.dump({'OFF':OFF,'D':D,'END':END},open(ROOT+'outils/l03v2_off.json','w'))
print('OFF',OFF,'END',END,'scènes',len(rows))
