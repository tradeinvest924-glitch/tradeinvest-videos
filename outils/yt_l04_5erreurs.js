const B='font-size:150px;line-height:1;font-weight:700';
const R=(n,t,d,on)=>`<div class="a opt" data-d="${d}"${on!=null?` data-on="${on}"`:''}><b>${n}</b>${t}</div>`;
const NUM=n=>`<div class="a p or" data-d="0" style="${B}">${n}</div><div class="gap2"></div>`;
const SOL=`<div class="a pill" data-d="0">LA SOLUTION</div><div class="gap"></div>`;
const T=[0,8.3,19.2,25.8,36.4,42.9,54.4,63.9,73.3,81.8,98.0,108.8,121.1,123.9,133.5];
const H=[
['p_euros.jpg',`<div class="a h" data-d="0"><span class="or">5 erreurs</span> qui te coûtent de l'argent</div><div class="gap2"></div><div class="a pill" data-d="1.6">CHAQUE MOIS</div><div class="gap"></div><div class="a m" data-d="5.4">… et la solution pour chacune</div>`],
['p_budget.jpg',`${NUM(1)}<div class="a h" data-d="0.2">Ignorer tes frais bancaires</div><div class="gap2"></div><div class="a m" data-d="3.1">tenue de compte · carte · virements</div><div class="gap2"></div><div class="a s" data-d="6.2">Tarifs bancaires : presque 3× plus vite que les prix l'an dernier</div>`],
['p_carnet.jpg',`${SOL}<div class="a h" data-d="0.8">Calcule ce que tu paies sur un an… et <span class="or">compare</span></div>`],
['p_tel.jpg',`${NUM(2)}<div class="a h" data-d="0.2">Les abonnements fantômes</div><div class="gap2"></div><div class="a m" data-d="2.5">streaming · salle de sport · applis</div><div class="gap2"></div><div class="a s" data-d="7.2">Sur un an : parfois des centaines d'euros</div>`],
['p_budget.jpg',`${SOL}<div class="a h" data-d="0.8">1 fois par an : tes relevés ligne par ligne → <span class="or">résilie</span></div>`],
['p_euros.jpg',`${NUM(3)}<div class="a h" data-d="0.2">Vivre à découvert</div><div class="gap2"></div><div class="a m" data-d="6.5">Commission : jusqu'à 8&nbsp;€ par opération</div><div class="gap2"></div><div class="a m or" data-d="9.5"><b>max 80&nbsp;€ par mois</b></div>`],
['p_epargne.jpg',`<div class="a m" data-d="0.2">+ les agios (intérêts du découvert)</div><div class="gap"></div>${SOL.replace('data-d="0"','data-d="4.0"')}<div class="a h" data-d="5.1">Un coussin, même <span class="or">100&nbsp;€</span> au début</div>`],
['p_euros.jpg',`${NUM(4)}<div class="a h" data-d="0.2">Ton épargne qui dort</div><div class="gap2"></div><div class="a m" data-d="1.6">Sur le compte courant : 0&nbsp;€ d'intérêts</div><div class="gap2"></div><div class="a s" data-d="6.2">… et l'inflation la grignote</div>`],
['p_epargne.jpg',`${SOL}<div class="a h" data-d="1.0">Sur un <span class="or">livret réglementé</span></div><div class="gap2"></div><div class="a m" data-d="4.5">disponible · sans risque</div>`],
['v13_sablier.jpg',`${NUM(5)}<div class="a h" data-d="0.2">Attendre pour investir</div><div class="gap2"></div><div class="a pill" data-d="1.3">LA PLUS CHÈRE</div><div class="gap"></div><div class="a m" data-d="8.2">Le temps est ton meilleur allié</div><div class="gap2"></div><div class="a s" data-d="11.5">10 ans de retard = beaucoup moins à la fin, pour le même effort</div>`],
['v13_pousse.jpg',`${SOL}<div class="a h" data-d="0.9">Matelas en place → <span class="or">commence petit</span></div><div class="gap2"></div><div class="a m" data-d="4.0">sur le long terme</div><div class="gap2"></div><div class="a m or" data-d="5.9"><b>Risque de perte en capital</b></div>`],
['v11_agenda.jpg',`<div class="a pill" data-d="0">RÉCAP</div><div class="gap2"></div>${R(1,'Surveille tes frais bancaires',1.1)}${R(2,'Résilie les abonnements inutiles',3.0)}${R(3,'Sors du découvert',5.5)}${R(4,'Ne laisse pas dormir ton épargne',7.4)}${R(5,"N'attends pas trop pour commencer",9.7,10.1)}`],
['p_tel.jpg',`<div class="a pill" data-d="0">DIS-MOI EN COMMENTAIRE</div><div class="gap"></div><div class="a h" data-d="0.4">Laquelle fais-tu encore&nbsp;?</div>`],
['p_livre.jpg',`<div class="a pill" data-d="0.1">GUIDE GRATUIT</div><div class="gap2"></div><div class="a h" data-d="2.2">Lien en <span class="or">description</span></div><div class="gap2"></div><div class="a m" data-d="3.7">Abonne-toi pour la suite</div><div class="gap"></div><div class="a xs" data-d="5.3">Ceci n'est pas un conseil financier. Investir comporte un risque de perte en capital.</div>`]];
if(H.length!==T.length-1) throw 'len';
module.exports={name:'yt_l04_5erreurs',engine:'engine4light169.html',cover:3,scenes:H.map(([bg,html],i)=>({dur:+(T[i+1]-T[i]).toFixed(2),bg:'bg/'+bg,html}))};
