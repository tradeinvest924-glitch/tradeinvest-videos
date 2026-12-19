const fs=require('fs');
const BW='font-size:170px;line-height:1;font-weight:700';
const CTA=(a,b)=>`<div class="a pill" data-d="0">GUIDE GRATUIT</div><div class="gap"></div><div class="a h" data-d="${a}">Lien en<br><span class="or">description</span></div><div class="gap"></div><div class="a m" data-d="${b}">Abonne-toi pour la suite</div><div class="gap"></div><div class="a xs" data-d="0.5">Ceci n'est pas un conseil financier.</div>`;
const mk=(name,T,H)=>{if(H.length!==T.length-1)throw name;fs.writeFileSync(name+'.js','module.exports='+JSON.stringify({name,engine:'engine4light.html',cover:1.5,scenes:H.map(([bg,html],i)=>({dur:+(T[i+1]-T[i]).toFixed(2),bg:'bg/'+bg,html}))},null,1)+';\n')};
// voix décalée de 0,2 s au mixage
mk('yt_d1_cadeaux',[0,2.85,5.0,6.4,8.75,10.45,15.0],[
['p_neige.jpg',`<div class="a m" data-d="0">les cadeaux de Noël</div><div class="gap2"></div><div class="a h" data-d="0.6">qui plombent <span class="or">janvier</span>&nbsp;?</div>`],
['p_carnet.jpg',`<div class="a h" data-d="0">Fixe ton <span class="or">budget total</span></div><div class="gap"></div><div class="a m" data-d="0.8">avant d'acheter</div>`],
['p_budget.jpg',`<div class="a p or" data-d="0" style="${BW}">÷</div><div class="gap2"></div><div class="a m" data-d="0.3">par personne</div>`],
['p_euros.jpg',`<div class="a h" data-d="0">Avec l'argent que tu as</div><div class="gap"></div><div class="a m or" data-d="1.0">pas à crédit</div>`],
['v13_pousse.jpg',`<div class="a h" data-d="0">En janvier, <span class="or">merci&nbsp;!</span></div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_d2_4fois',[0,2.45,4.65,6.05,9.85,13.45,17.6],[
['p_tel.jpg',`<div class="a m" data-d="0">payer en 3 ou 4 fois</div><div class="gap2"></div><div class="a h" data-d="0.6">c'est <span class="or">gratuit</span>&nbsp;?</div>`],
['d_signe.jpg',`<div class="a p or" data-d="0" style="${BW}">CRÉDIT</div><div class="gap2"></div><div class="a m" data-d="1.0">parfois avec des frais</div>`],
['p_budget.jpg',`<div class="a h" data-d="0">Et ça <span class="or">s'empile</span></div>`],
['d_calendrier.jpg',`<div class="a m" data-d="0">3 fois ici, 4 fois là…</div><div class="gap2"></div><div class="a h" data-d="2.0">ton mois est <span class="or">déjà dépensé</span></div>`],
['p_carnet.jpg',`<div class="a m" data-d="0">pas payable en une fois&nbsp;?</div><div class="gap2"></div><div class="a h" data-d="1.4">tu peux vraiment <span class="or">te l'offrir</span>&nbsp;?</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_d3_argentnoel',[0,1.85,3.75,6.75,9.15,11.25,15.8],[
['p_neige.jpg',`<div class="a h" data-d="0">De l'argent <span class="or">pour Noël</span>&nbsp;?</div>`],
['p_carnet.jpg',`<div class="a m" data-d="0">la règle du</div><div class="gap2"></div><div class="a p or" data-d="0.3" style="${BW}">50/50</div>`],
['p_resto.jpg',`<div class="a p or" data-d="0" style="${BW}">50&nbsp;%</div><div class="gap2"></div><div class="a m" data-d="0.5">pour te faire plaisir</div><div class="gap2"></div><div class="a m" data-d="1.4">sans culpabiliser</div>`],
['p_epargne.jpg',`<div class="a p or" data-d="0" style="${BW}">50&nbsp;%</div><div class="gap2"></div><div class="a m" data-d="0.5">direct sur ton épargne</div>`],
['v13_pousse.jpg',`<div class="a h" data-d="0">Tu profites</div><div class="gap"></div><div class="a h or" data-d="0.8">et tu avances</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_d4_resolution',[0,2.95,5.35,7.65,10.05,14.4],[
['p_neige.jpg',`<div class="a m" data-d="0">une seule résolution argent</div><div class="gap2"></div><div class="a p or" data-d="0.8" style="${BW}">2027</div>`],
['p_tel.jpg',`<div class="a h" data-d="0">Virement <span class="or">automatique</span></div><div class="gap"></div><div class="a m" data-d="0.8">vers ton épargne</div>`],
['d_calendrier.jpg',`<div class="a m" data-d="0">le lendemain de ta paie</div><div class="gap2"></div><div class="a p or" data-d="1.0" style="${BW}">20&nbsp;€</div>`],
['p_epargne.jpg',`<div class="a h" data-d="0">Plus besoin de <span class="or">volonté</span></div><div class="gap"></div><div class="a m" data-d="1.2">ça se fait tout seul</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
