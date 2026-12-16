# Construit yt_l03p_pea.js : l03 version « peps » + accroche / CTA milieu / règles à retenir
# Ordre voix : c1 (nouvelle accroche), c2..c5, cta, c6..c9, c10 (règles à retenir)
import re, subprocess, unicodedata, json
from collections import Counter
ROOT='/home/claude/tradeinvest-videos/'
PARTS=['c1','c2','c3','c4','c5','cta','c6','c7','c8','c9','c10']
txt=open(ROOT+'youtube/long/l03v2_script_voix.txt').read()
CH=[re.sub(r'\s+',' ',c).strip() for c in re.split(r'=== C\d+ ===',txt)[1:]]
CH[7]=CH[7].replace('Étape un :','D\'abord :').replace('Étape deux :','Ensuite :').replace('Étape trois :','Troisième chose :').replace('Étape quatre : une fois le matelas en place,','Puis, une fois le matelas en place :').replace('Et étape cinq, la plus dure :','Et enfin, le plus dur :')
CH[8]=CH[8].replace('Avant de conclure, trois questions','Avant de conclure, quelques questions').replace('Et une quatrième, en bonus','Et une dernière, en bonus').replace("Oui, et c'est même ce que je te conseille.","Oui ! Et c'est même ce que je ferais à ta place.")
NEWT={
0:"Dix, vingt, trente mille euros. C'est ce que beaucoup de gens laissent dormir sur leurs livrets… parfois depuis des années. Et pourtant, ils pensent faire le bon choix. Pourquoi ? Parce que la vraie question, ce n'est pas Livret A ou PEA. C'est : dans quel ordre ! Si toi aussi, tu as un peu d'argent sur ton livret, et que tu te demandes s'il faudrait ouvrir un PEA, ou si c'est trop risqué, cette vidéo est pour toi. Moi c'est Axel, de Treyd Ine-veste. Mon truc, c'est d'expliquer l'argent simplement, avec des vrais chiffres, et sans te vendre du rêve. Au programme : le Livret A et ses limites, le PEA et sa fameuse règle des cinq ans, deux exemples concrets, et une simulation sur quinze ans. Il y a aussi un petit détail sur le PEA, une histoire de date, que presque personne ne connaît… et qui peut te faire gagner des années. Et reste bien jusqu'au bout : je te donne l'ordre exact que je suivrais si je commençais en deux mille vingt-sept, et les règles à retenir. Allez, c'est parti !",
5:"Petite parenthèse. Si tu veux aller plus loin que cette vidéo, et avoir une méthode complète, étape par étape, pour organiser ton budget, ton épargne et tes premiers investissements, j'ai créé une formation : Treyd Ine-veste Academy. Le lien est dans la description. Et sinon, applique simplement ce que tu vois ici : c'est gratuit ! Allez, on reprend.",
10:"Allez, les règles à retenir. Première règle : le Livret A, c'est ton coffre-fort. Sans risque, disponible, parfait pour trois à six mois de dépenses. Deuxième règle : au-delà de ce matelas, l'argent qui dort sur un livret ne grossit presque pas. Troisième règle : le PEA, c'est pour le long terme. Ce que tu peux oublier au moins cinq ans… avec un vrai risque de perte en capital. Quatrième règle : ouvre ton PEA tôt, même avec quelques euros. Les cinq ans comptent depuis l'ouverture. Cinquième règle : un virement automatique, des fonds diversifiés, des frais bas… et on ne panique pas quand ça baisse. Et surtout, retiens ça : ce n'est pas Livret A ou PEA. C'est Livret A, puis PEA. Chacun son rôle ! Et toi, dis-moi en commentaire : tu es plutôt Camille, qui démarre, ou Karim, avec son livret qui dort ? Mets un like, abonne-toi, et envoie cette vidéo à quelqu'un qui a tout sur son Livret A. Mon guide gratuit est dans la description. Ceci n'est pas un conseil financier. Investir comporte un risque de perte en capital. À dimanche prochain !"}
TX=[NEWT[0],CH[1],CH[2],CH[3],CH[4],NEWT[5],CH[5],CH[6],CH[7],CH[8],NEWT[10]]
def norm(s): return ''.join(c for c in unicodedata.normalize('NFD',s.lower()) if unicodedata.category(c)!='Mn')
D=[];SIL=[]
for p in PARTS:
    f=ROOT+f'voix/yt_l03p_{p}.wav'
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
exec(open(ROOT+'outils/l03v2_scenes.py').read())   # SC = [(chapitre, ancre, image, html, pos)]
FIX={"Oui, et c'est même ce que je te conseille":"Oui ! Et c'est même"}
MAP={2:1,3:2,4:3,5:4,6:6,7:7,8:8,9:9}
SCN=[(MAP[c],FIX.get(a,a),img,h,pos) for c,a,img,h,pos in SC if c in MAP]
SCN+=[
(0,None,'d_coffre',"BIG('10 · 20 · 30 000 €',0.1)+M('qui dorment sur un livret',1.2)",'c'),
(0,'Et pourtant','d_mamie',"LT('… en pensant faire le bon choix',0.3)",''),
(0,'Pourquoi','d_pense',"H('Pourquoi ?',0.1)",'c'),
(0,'Parce que la vraie question','d_calendrier',"M('Livret A ou PEA ?',0.1)+G+M('la vraie question',1.4)+BIG('l’ordre',2.6)",'c'),
(0,'Si toi aussi','d_cochon',"LT('Un peu d’argent sur ton livret… et le PEA te fait peur ?',0.6)",''),
(0,"Moi c'est Axel",'axel_flou','AXEL','c'),
(0,'Au programme','d_etudie',"LT('Au programme',0.1)+G+LTS([['Livret A et ses limites',0.9],['PEA et la règle des 5 ans',2.4],['2 exemples concrets',4.2],['une simulation sur 15 ans',5.3]])",''),
(0,'Il y a aussi un petit détail','d_sablier',"LT('Un détail de date que presque personne ne connaît',0.8)",''),
(0,'Et reste bien','d_ecrit',"PILL('À LA FIN',0.1)+H('l’ordre exact pour <span class=\"or\">2027</span>',0.6)",'c'),
(0,"Allez, c'est parti",'d_route',"LT('C’est parti',0.2)",''),
(5,None,'d_etudie',"PILL('PETITE PARENTHÈSE',0.1)",'c'),
(5,"j'ai cree une formation",'d_ecrit2',"PILL('FORMATION',0.1)+H('Trade Invest <span class=\"or\">Academy</span>',0.5)+G+M('lien en description',1.6)",'c'),
(5,'Et sinon','d_canape',"LT('Sinon : applique ce que tu vois ici',0.3)+G+LT('c’est gratuit',1.8,1)",''),
(10,None,'d_ecrit2',"PILL('LES RÈGLES À RETENIR',0.1)",'c'),
(10,'Premiere regle','d_coffre',"LT('Règle 1 · Livret A = coffre-fort · 3 à 6 mois',0.3)",''),
(10,'Deuxieme regle','d_glace',"LT('Règle 2 · Au-delà, l’argent dort',0.3)",''),
(10,'Troisieme regle','d_pousse',"LT('Règle 3 · PEA = long terme (5 ans et +)',0.3)+G+LT('risque de perte en capital',2.4,1)",''),
(10,'Quatrieme regle','d_sablier',"LT('Règle 4 · Ouvre ton PEA tôt : les 5 ans comptent dès l’ouverture',0.3)",''),
(10,'Cinquieme regle','d_calendrier',"LT('Règle 5 · Virement auto · diversifié · frais bas',0.3)+G+LT('et pas de panique quand ça baisse',3.0,1)",''),
(10,'Et surtout','d_ville',"M('pas Livret A ou PEA…',0.4)+BIG('Livret A, <span class=\"or\">puis</span> PEA',2.2)",'c'),
(10,'Et toi, dis-moi','d_pense',"H('<span class=\"or\">Camille</span> ou <span class=\"or\">Karim</span> ?',0.3)+G+M('dis-le en commentaire',1.4)",'c'),
(10,'Mets un like','d_telmain',"H('Like · Abonne-toi',0.2)+G+M('et partage à quelqu’un qui a tout sur son Livret A',1.6)",'c'),
(10,'Mon guide gratuit','d_lea',"PILL('GUIDE GRATUIT',0.1)+H('Lien en <span class=\"or\">description</span>',0.6)",'c'),
(10,"Ceci n'est pas",'d_fenetre',"M('Ceci n’est pas un conseil financier.',0.1)+G+M('Investir comporte un risque de perte en capital.',1.4)",'c'),
]
rows=sorted([(at(k,a),img,h,pos) for k,a,img,h,pos in SCN],key=lambda r:r[0])
for i in range(1,len(rows)):
    if rows[i][0]<rows[i-1][0]+1.3: rows[i]=(round(rows[i-1][0]+1.3,2),)+rows[i][1:]
js=open(ROOT+'outils/l0xv2_helpers.js').read()
js+='const S=[\n'+',\n'.join(f"[{r[0]},'{r[1]}',{r[2]},'{r[3] or ''}']" for r in rows)+'\n];\n'
js+=f"const END={END};\nconst scenes=S.map((s,i)=>({{dur:+((i<S.length-1?S[i+1][0]:END)-s[0]).toFixed(2),bg:'bg/'+s[1]+'.jpg',html:s[2],pos:s[3]}}));\nscenes.forEach((s,i)=>{{if(s.dur<=0)throw 'dur '+i;}});\nmodule.exports={{name:'yt_l03p_pea',engine:'engine5doc169.html',cover:1.5,scenes}};\n"
open(ROOT+'outils/yt_l03p_pea.js','w').write(js)
json.dump({'OFF':OFF,'D':D,'END':END},open(ROOT+'outils/l03p_off.json','w'))
print('OFF',OFF,'END',END,'scènes',len(rows)); print(Counter(r[1] for r in rows).most_common(6))
