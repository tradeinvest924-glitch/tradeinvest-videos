const fs=require('fs');
const BW='font-size:170px;line-height:1;font-weight:700';
const CTA=(a,b)=>`<div class="a pill" data-d="0">GUIDE GRATUIT</div><div class="gap"></div><div class="a h" data-d="${a}">Lien en<br><span class="or">description</span></div><div class="gap"></div><div class="a m" data-d="${b}">Abonne-toi pour la suite</div><div class="gap"></div><div class="a xs" data-d="0.5">Ceci n'est pas un conseil financier.</div>`;
const mk=(name,T,H)=>{if(H.length!==T.length-1)throw name;fs.writeFileSync(name+'.js','module.exports='+JSON.stringify({name,engine:'engine4light.html',cover:1.5,scenes:H.map(([bg,html],i)=>({dur:+(T[i+1]-T[i]).toFixed(2),bg:'bg/'+bg,html}))},null,1)+';\n')};
// voix décalée de 0,2 s au mixage
mk('yt_d9_soldes',[0,4.05,5.95,7.75,10.95,15.4],[
['p_resto.jpg',`<div class="a m" data-d="0">les soldes</div><div class="gap2"></div><div class="a h" data-d="0.6">dépenser en croyant <span class="or">économiser</span></div>`],
['p_carnet.jpg',`<div class="a h" data-d="0">1 seule <span class="or">question</span></div>`],
['p_tel.jpg',`<div class="a h" data-d="0">Tu l'aurais acheté</div><div class="gap"></div><div class="a h or" data-d="0.6">au prix normal&nbsp;?</div>`],
['p_budget.jpg',`<div class="a m" data-d="0">si non : pas une économie…</div><div class="gap2"></div><div class="a p or" data-d="1.8" style="font-size:120px">une dépense</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_d10_voiture',[0,2.45,6.65,8.35,10.15,13.75,18.2],[
['p_essence.jpg',`<div class="a m" data-d="0">ta voiture te coûte</div><div class="gap2"></div><div class="a h" data-d="0.6">combien <span class="or">par mois</span>&nbsp;?</div>`],
['p_budget.jpg',`<div class="a m" data-d="0">additionne tout</div><div class="gap2"></div><div class="a h" data-d="0.9">crédit</div><div class="a h" data-d="1.5">assurance</div><div class="a h" data-d="2.5">carburant</div>`],
['p_carnet.jpg',`<div class="a h" data-d="0">entretien</div><div class="a h" data-d="0.8">parking</div><div class="a h" data-d="1.3">contrôle technique</div>`],
['d_calendrier.jpg',`<div class="a m" data-d="0">ce qui est annuel</div><div class="gap2"></div><div class="a p or" data-d="0.4" style="${BW}">÷ 12</div>`],
['p_tel.jpg',`<div class="a h" data-d="0">Le vrai chiffre <span class="or">surprend</span></div><div class="gap"></div><div class="a m" data-d="2.4">fais le calcul</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_d11_projet',[0,2.65,5.05,10.25,13.95,18.4],[
['v13_pousse.jpg',`<div class="a h" data-d="0">Un projet</div><div class="gap"></div><div class="a h or" data-d="0.8">= une enveloppe</div>`],
['p_epargne.jpg',`<div class="a m" data-d="0">un livret vacances</div><div class="gap2"></div><div class="a m" data-d="1.2">un livret voiture</div>`],
['d_calendrier.jpg',`<div class="a h" data-d="0">prix ÷ <span class="or">nombre de mois</span></div><div class="gap"></div><div class="a m" data-d="3.2">en virement automatique</div>`],
['p_budget.jpg',`<div class="a m" data-d="0">600&nbsp;€ dans 6 mois</div><div class="gap2"></div><div class="a p or" data-d="1.4" style="${BW}">100&nbsp;€</div><div class="gap2"></div><div class="a m" data-d="1.8">par mois</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_d12_plaisir',[0,1.75,3.05,6.25,10.95,15.6],[
['p_resto.jpg',`<div class="a h" data-d="0">Tu craques sur <span class="or">ton budget</span>&nbsp;?</div>`],
['p_carnet.jpg',`<div class="a h" data-d="0">Il est peut-être <span class="or">trop strict</span></div>`],
['p_tel.jpg',`<div class="a m" data-d="0">garde une part</div><div class="gap2"></div><div class="a h or" data-d="0.6">pour te faire plaisir</div><div class="gap"></div><div class="a m" data-d="1.8">sans culpabiliser</div>`],
['v13_pousse.jpg',`<div class="a m" data-d="0">un budget tenu des années</div><div class="gap2"></div><div class="a h or" data-d="1.4">&gt; un budget parfait abandonné</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
