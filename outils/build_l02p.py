# Construit yt_l02p_100.js : l02 version « peps » + structure accroche / CTA milieu / règles à retenir
# Ordre voix : c1 (nouvelle accroche), c2..c5, cta, c6..c9 (c9 = FAQ), c10 (règles à retenir)
import re, subprocess, unicodedata, json
ROOT='/home/claude/tradeinvest-videos/'
PARTS=['c1','c2','c3','c4','c5','cta','c6','c7','c8','c9','c10']
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
def sil(f):
    o=subprocess.run(['ffmpeg','-i',f,'-af','silencedetect=noise=-35dB:d=0.25','-f','null','-'],capture_output=True,text=True).stderr
    return [float(x) for x in re.findall(r'silence_end: ([0-9.]+)',o)]
D=[];SIL=[]
for p in PARTS:
    f=ROOT+f'voix/yt_l02p_{p}.wav'; D.append(dur(f)); SIL.append(sil(f))
OFF=[];t=0.4
for d in D: OFF.append(round(t,2)); t+=d+1.0
END=round(t+1.5,2)
def snap(k,est,w=1.2):
    near=[s for s in SIL[k] if abs(s-est)<w]
    return min(near,key=lambda s:abs(s-est)) if near else est
rows=[]
# 1) anciens chapitres 2..9 : temps relatifs mis à l'échelle de la nouvelle durée, recalés sur les silences
OLDD={c:dur(ROOT+f'voix/yt_l02v2_c{c}.wav') for c in range(2,10)}
NEWK={2:1,3:2,4:3,5:4,6:6,7:7,8:8,9:9}   # ancien chapitre -> index de partie
src=open(ROOT+'outils/yt_l02v2_100.js').read()
for line in src.split('\n'):
    m=re.match(r"^\[(\d+),([0-9.]+),'([^']+)',(.*),('c'|'[a-z]*')?\],?$",line) or re.match(r"^\[(\d+),([0-9.]+),'([^']+)',(.*)\],?$",line)
    if not m: continue
    c=int(m.group(1))
    if c not in NEWK: continue
    k=NEWK[c]; rel=float(m.group(2))
    est=rel*D[k]/OLDD[c]
    r=0.0 if rel==0 else snap(k,est+0.1)-0.1
    body=line[line.index(m.group(3))+len(m.group(3))+2:].rstrip(',').rstrip(']')
    # body = html[,pos]
    pm=re.search(r",'(c)'$",body)
    pos='c' if pm else ''
    html=body[:pm.start()] if pm else body
    rows.append((round(OFF[k]+max(r,0),2),m.group(3),html,pos))
# 2) nouveaux chapitres : ancres de texte
TXT={
0:"Cent euros par mois. Tout le monde peut le faire ! Et pourtant, la plupart des gens qui le font… passent à côté de la moitié du résultat. Pourquoi ? Parce que ce n'est pas le montant qui compte le plus. C'est ce que tu fais de cet argent… et quand tu commences ! Si toi aussi, tu mets un peu de côté chaque mois, mais que tu ne sais pas vraiment ce que ça donnera dans vingt ans, cette vidéo est pour toi. Moi c'est Axel, de Treyd Ine-veste. Mon truc, c'est d'expliquer l'argent simplement, avec des vrais chiffres, et sans te vendre du rêve. Au programme : le calcul de base, ce que l'inflation te prend sans bruit, les intérêts composés, les frais, et la méthode pour démarrer ce mois-ci. Il y a aussi une erreur, une seule, qui peut te coûter la moitié du résultat. Et reste bien jusqu'au bout : je te donne les cinq règles à retenir pour démarrer dès ce mois-ci. Allez, c'est parti !",
5:"Petite parenthèse. Si tu veux aller plus loin que cette vidéo, et avoir une méthode complète, étape par étape, pour organiser ton budget, ton épargne et tes premiers investissements, j'ai créé une formation : Treyd Ine-veste Academy. Le lien est dans la description. Et sinon, applique simplement ce que tu vois ici : c'est gratuit ! Allez, on reprend.",
10:"Allez, les règles à retenir. Première règle : cent euros par mois, c'est vingt-quatre mille euros versés en vingt ans. Ce qui change tout, c'est ce que tu en fais. Deuxième règle : sur un compte courant, l'inflation grignote ton argent, sans bruit. Troisième règle : d'abord trois à six mois de dépenses de côté, sur un livret. Quatrième règle : un virement automatique le jour de la paie. Pas à la fin du mois. Cinquième règle : sur le long terme, des placements diversifiés, avec des frais bas… en acceptant un risque de perte en capital. Et surtout, retiens ça : ce n'est pas le montant qui fait la différence. C'est le temps. Commence, même petit ! Si tu t'es reconnu dans Thomas, celui qui attend le bon moment, dis-le-moi en commentaire, sans jugement. Mets un like, abonne-toi, et envoie cette vidéo à quelqu'un qui laisse dormir son argent sur son compte courant. Mon guide gratuit est dans la description. Ceci n'est pas un conseil financier. Investir comporte un risque de perte en capital. À dimanche prochain !"}
def norm(s): return ''.join(c for c in unicodedata.normalize('NFD',s.lower()) if unicodedata.category(c)!='Mn')
def at(k,anchor):
    if anchor is None: return 0.0 if k==0 else OFF[k]
    T=norm(TXT[k]); a=norm(anchor); i=T.find(a)
    if i<0: raise SystemExit(f'ancre introuvable {k}: {anchor}')
    est=i/len(T)*(D[k]-0.4)+0.15
    return round(OFF[k]+snap(k,est,1.6)-0.1,2)
NEW=[
(0,None,'d_bocal',"BIG('100 €',0.1)+M('par mois',0.6)",'c'),
(0,'Tout le monde','d_couple',"LT('Tout le monde peut le faire',0.2)",''),
(0,'Et pourtant','d_krach2',"LT('… et passe à côté de la moitié du résultat',0.8)",''),
(0,'Pourquoi','d_pense',"H('Pourquoi ?',0.1)",'c'),
(0,"C'est ce que tu fais",'d_pousse',"LT('Ce que tu en fais',0.1)+G+LT('… et quand tu commences',1.6,1)",''),
(0,'Si toi aussi','d_cochon',"LT('Tu mets de côté… sans savoir ce que ça donnera',0.6)",''),
(0,"Moi c'est Axel",'axel_flou','AXEL','c'),
(0,'Au programme','d_etudie',"LT('Au programme',0.1)+G+LTS([['le calcul',1.0],['l’inflation',2.4],['les intérêts composés',3.6],['les frais',5.0],['la méthode',5.8]])",''),
(0,'Il y a aussi une erreur','d_sablier',"LT('Une seule erreur peut te coûter la moitié',0.6)",''),
(0,'Et reste bien','d_ecrit',"PILL('À LA FIN',0.1)+H('les <span class=\"or\">5 règles</span> à retenir',0.6)",'c'),
(0,"Allez, c'est parti",'d_route',"LT('C’est parti',0.2)",''),
(5,None,'d_etudie',"PILL('PETITE PARENTHÈSE',0.1)",'c'),
(5,"j'ai cree une formation",'d_ecrit2',"PILL('FORMATION',0.1)+H('Trade Invest <span class=\"or\">Academy</span>',0.5)+G+M('lien en description',1.6)",'c'),
(5,'Et sinon','d_canape',"LT('Sinon : applique ce que tu vois ici',0.3)+G+LT('c’est gratuit',1.8,1)",''),
(10,None,'d_ecrit2',"PILL('LES RÈGLES À RETENIR',0.1)",'c'),
(10,'Premiere regle','d_billets',"M('Règle 1',0.1)+BIG('24 000 €',0.8)+M('versés en 20 ans',2.0)",'c'),
(10,'Deuxieme regle','d_glace',"LT('Règle 2 · Compte courant → l’inflation grignote',0.3)",''),
(10,'Troisieme regle','d_cochon',"LT('Règle 3 · 3 à 6 mois de dépenses sur un livret',0.3)",''),
(10,'Quatrieme regle','d_calendrier',"LT('Règle 4 · Virement auto le jour de la paie',0.3)",''),
(10,'Cinquieme regle','d_pousse',"LT('Règle 5 · Diversifié, frais bas',0.3)+G+LT('risque de perte en capital',2.6,1)",''),
(10,'Et surtout','d_route',"M('ce n’est pas le montant…',0.4)+BIG('C’est le temps.',2.2)",'c'),
(10,"Si tu t'es reconnu",'d_pense',"H('Tu t’es reconnu dans <span class=\"or\">Thomas</span> ?',0.2)+G+M('dis-le en commentaire',1.8)",'c'),
(10,'Mets un like','d_telmain',"H('Like · Abonne-toi',0.2)+G+M('et partage à quelqu’un qui laisse dormir son argent',1.6)",'c'),
(10,'Mon guide gratuit','d_lea',"PILL('GUIDE GRATUIT',0.1)+H('Lien en <span class=\"or\">description</span>',0.6)",'c'),
(10,"Ceci n'est pas",'d_fenetre',"M('Ceci n’est pas un conseil financier.',0.1)+G+M('Investir comporte un risque de perte en capital.',1.4)",'c'),
]
for k,a,img,h,pos in NEW: rows.append((at(k,a),img,h,pos))
rows.sort(key=lambda r:r[0])
for i in range(1,len(rows)):
    if rows[i][0]<rows[i-1][0]+1.3: rows[i]=(round(rows[i-1][0]+1.3,2),)+rows[i][1:]
js=open(ROOT+'outils/l0xv2_helpers.js').read()
js+='const S=[\n'+',\n'.join(f"[{r[0]},'{r[1]}',{r[2]},'{r[3]}']" for r in rows)+'\n];\n'
js+=f"const END={END};\nconst scenes=S.map((s,i)=>({{dur:+((i<S.length-1?S[i+1][0]:END)-s[0]).toFixed(2),bg:'bg/'+s[1]+'.jpg',html:s[2],pos:s[3]}}));\nscenes.forEach((s,i)=>{{if(s.dur<=0)throw 'dur '+i;}});\nmodule.exports={{name:'yt_l02p_100',engine:'engine5doc169.html',cover:1.5,scenes}};\n"
open(ROOT+'outils/yt_l02p_100.js','w').write(js)
json.dump({'OFF':OFF,'D':D,'END':END},open(ROOT+'outils/l02p_off.json','w'))
from collections import Counter
print('OFF',OFF,'END',END,'scènes',len(rows)); print(Counter(r[1] for r in rows).most_common(6))
