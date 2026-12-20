const fs=require('fs');
const BW='font-size:170px;line-height:1;font-weight:700';
const CTA=(a,b)=>`<div class="a pill" data-d="0">GUIDE GRATUIT</div><div class="gap"></div><div class="a h" data-d="${a}">Lien en<br><span class="or">description</span></div><div class="gap"></div><div class="a m" data-d="${b}">Abonne-toi pour la suite</div><div class="gap"></div><div class="a xs" data-d="0.5">Ceci n'est pas un conseil financier.</div>`;
const mk=(name,T,H)=>{if(H.length!==T.length-1)throw name;fs.writeFileSync(name+'.js','module.exports='+JSON.stringify({name,engine:'engine4light.html',cover:1.5,scenes:H.map(([bg,html],i)=>({dur:+(T[i+1]-T[i]).toFixed(2),bg:'bg/'+bg,html}))},null,1)+';\n')};
// voix décalée de 0,2 s au mixage
mk('yt_d5_bilan',[0,3.15,4.75,6.15,8.55,11.25,15.8],[
['p_carnet.jpg',`<div class="a m" data-d="0">avant le 31 décembre</div><div class="gap2"></div><div class="a h" data-d="0.8"><span class="or">10 minutes</span> de bilan</div>`],
['p_epargne.jpg',`<div class="a m" data-d="0">question 1</div><div class="gap2"></div><div class="a h" data-d="0.2">Combien mis <span class="or">de côté</span>&nbsp;?</div>`],
['p_resto.jpg',`<div class="a m" data-d="0">question 2</div><div class="gap2"></div><div class="a h" data-d="0.2">Quelle dépense tu <span class="or">regrettes</span>&nbsp;?</div>`],
['d_calendrier.jpg',`<div class="a m" data-d="0">question 3</div><div class="gap2"></div><div class="a h" data-d="0.2">Combien <span class="or">par mois</span> en 2027&nbsp;?</div>`],
['v13_pousse.jpg',`<div class="a h" data-d="0">3 questions</div><div class="gap"></div><div class="a h or" data-d="0.8">= un plan</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_d6_objectif',[0,3.75,5.35,7.95,10.55,13.45,17.7],[
['p_carnet.jpg',`<div class="a m" data-d="0">ton objectif argent 2027</div><div class="gap2"></div><div class="a h" data-d="1.0">avec un <span class="or">chiffre</span></div>`],
['p_tel.jpg',`<div class="a m" data-d="0">pas</div><div class="gap2"></div><div class="a h" data-d="0.2">« épargner plus »</div>`],
['p_epargne.jpg',`<div class="a m" data-d="0">plutôt</div><div class="gap2"></div><div class="a p or" data-d="0.6" style="${BW}">1&nbsp;200&nbsp;€</div><div class="gap2"></div><div class="a m" data-d="1.2">en fin d'année</div>`],
['p_budget.jpg',`<div class="a m" data-d="0">÷ 12</div><div class="gap2"></div><div class="a p or" data-d="0.6" style="${BW}">100&nbsp;€</div><div class="gap2"></div><div class="a m" data-d="0.9">par mois</div>`],
['v13_pousse.jpg',`<div class="a m" data-d="0">objectif flou : oublié</div><div class="gap"></div><div class="a h" data-d="1.4">un chiffre : <span class="or">suivi</span></div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_d7_30jours',[0,1.55,4.05,5.05,8.55,10.75,15.4],[
['p_tel.jpg',`<div class="a h" data-d="0">Où passe <span class="or">ton argent</span>&nbsp;?</div>`],
['p_carnet.jpg',`<div class="a p or" data-d="0" style="${BW}">30&nbsp;jours</div><div class="gap2"></div><div class="a m" data-d="0.8">note chaque dépense</div>`],
['p_resto.jpg',`<div class="a h" data-d="0">même le <span class="or">café</span></div>`],
['p_budget.jpg',`<div class="a m" data-d="0">à la fin du mois</div><div class="gap2"></div><div class="a h" data-d="1.0">au moins <span class="or">une fuite</span></div>`],
['v13_pousse.jpg',`<div class="a h" data-d="0">1<sup>er</sup> pas pour</div><div class="gap"></div><div class="a h or" data-d="0.6">reprendre le contrôle</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_d8_credit',[0,3.75,6.15,8.75,11.05,15.7],[
['d_signe.jpg',`<div class="a m" data-d="0">crédit à la consommation&nbsp;?</div><div class="gap2"></div><div class="a h" data-d="1.8">regarde <span class="or">une seule ligne</span></div>`],
['p_euros.jpg',`<div class="a m" data-d="0">le</div><div class="gap2"></div><div class="a h or" data-d="0.1">coût total du crédit</div><div class="gap"></div><div class="a m" data-d="1.2">en euros</div>`],
['p_tel.jpg',`<div class="a m" data-d="0">pas</div><div class="gap2"></div><div class="a h" data-d="0.1">la mensualité</div>`],
['p_carnet.jpg',`<div class="a m" data-d="0">la mensualité a l'air petite</div><div class="gap2"></div><div class="a h" data-d="1.4">le coût total dit <span class="or">la vérité</span></div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
