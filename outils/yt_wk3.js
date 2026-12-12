const fs=require('fs');
const BW='font-size:170px;line-height:1;font-weight:700';
const CTA=(a,b)=>`<div class="a pill" data-d="0">GUIDE GRATUIT</div><div class="gap"></div><div class="a h" data-d="${a}">Lien en<br><span class="or">description</span></div><div class="gap"></div><div class="a m" data-d="${b}">Abonne-toi pour la suite</div><div class="gap"></div><div class="a xs" data-d="0.5">Ceci n'est pas un conseil financier.</div>`;
const N=(n,t,d)=>`<div class="a p or" data-d="0" style="${BW}">${n}</div><div class="gap2"></div><div class="a h" data-d="0.2">${t}</div>`;
const mk=(name,T,H)=>{if(H.length!==T.length-1)throw name;fs.writeFileSync(name+'.js','module.exports='+JSON.stringify({name,engine:'engine4light.html',cover:1.5,scenes:H.map(([bg,html],i)=>({dur:+(T[i+1]-T[i]).toFixed(2),bg:'bg/'+bg,html}))},null,1)+';\n')};
mk('yt_s7_24h',[0,3.87,8.28,12.98,17.18,22.1],[
['p_euros.jpg',`<div class="a h" data-d="0">Des achats que tu <span class="or">regrettes</span>&nbsp;?</div><div class="gap"></div><div class="a pill" data-d="2.0">LA RÈGLE DES 24 H</div>`],
['p_tel.jpg',`<div class="a m" data-d="0">Envie d'un achat imprévu&nbsp;?</div><div class="gap"></div><div class="a p or" data-d="2.3" style="${BW}">24&nbsp;h</div><div class="gap2"></div><div class="a m" data-d="2.5">tu attends</div>`],
['v13_sablier.jpg',`<div class="a m" data-d="0">Le lendemain&nbsp;:</div><div class="gap"></div><div class="a h" data-d="2.4">« J'en ai encore <span class="or">vraiment</span> envie&nbsp;? »</div>`],
['p_epargne.jpg',`<div class="a h" data-d="0">Souvent, l'envie est passée</div><div class="gap"></div><div class="a m" data-d="2.3">… et l'argent est resté <span class="or"><b>sur ton compte</b></span></div>`],
['p_livre.jpg',CTA(0.3,2.0)]]);
mk('yt_s8_3comptes',[0,3.79,7.86,14.34,19.90,23.23,28.5],[
['p_carnet.jpg',`<div class="a h" data-d="0">Ton budget, simplement</div><div class="gap"></div><div class="a p or" data-d="2.9" style="font-size:130px;font-weight:700;line-height:1">3 comptes</div>`],
['p_budget.jpg',`${N(1,'Les dépenses fixes')}<div class="gap"></div><div class="a m" data-d="2.1">loyer · factures · abonnements</div>`],
['p_resto.jpg',`${N(2,'La vie de tous les jours')}<div class="gap"></div><div class="a m" data-d="2.2">courses · sorties · plaisirs</div><div class="gap2"></div><div class="a pill" data-d="4.4">VIDE = TU T'ARRÊTES</div>`],
['p_epargne.jpg',`${N(3,"L'épargne")}<div class="gap"></div><div class="a m" data-d="2.0">virement auto le jour de paie</div><div class="gap2"></div><div class="a pill" data-d="4.0">ON N'Y TOUCHE PAS</div>`],
['p_tel.jpg',`<div class="a h" data-d="0">Tu sais toujours combien tu peux <span class="or">dépenser</span></div>`],
['p_livre.jpg',CTA(0.3,2.0)]]);
mk('yt_s9_composes',[0,3.18,9.21,14.55,19.52,24.71,29.9],[
['p_neige.jpg',`<div class="a h" data-d="0">Les <span class="or">intérêts composés</span></div><div class="gap2"></div><div class="a pill" data-d="1.2">EN 30 SECONDES</div>`],
['p_euros.jpg',`<div class="a h" data-d="0">1&nbsp;000&nbsp;€ à 5&nbsp;% / an</div><div class="gap2"></div><div class="a xs" data-d="1.8">exemple hypothétique</div><div class="gap"></div><div class="a p or" data-d="3.8" style="font-size:140px;font-weight:700;line-height:1">+ 50&nbsp;€</div><div class="gap2"></div><div class="a m" data-d="3.9">la 1re année</div>`],
['v10_chart.jpg',`<div class="a h" data-d="0">Année 2 : 5&nbsp;% sur 1&nbsp;050&nbsp;€</div><div class="gap"></div><div class="a m" data-d="3.4">Tes gains rapportent <span class="or"><b>eux aussi</b></span></div>`],
['v13_pousse.jpg',`<div class="a m" data-d="0">20 ans, sans rien ajouter</div><div class="gap"></div><div class="a p or" data-d="2.3" style="font-size:140px;font-weight:700;line-height:1">≈ 2&nbsp;650&nbsp;€</div>`],
['v13_sablier.jpg',`<div class="a h" data-d="0">Le secret : <span class="or">le temps</span></div><div class="gap"></div><div class="a s" data-d="2.7">Un rendement n'est jamais garanti</div>`],
['p_livre.jpg',CTA(0.3,2.0)]]);
