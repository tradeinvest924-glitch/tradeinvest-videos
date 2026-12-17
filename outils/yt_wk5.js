const fs=require('fs');
const BW='font-size:170px;line-height:1;font-weight:700';
const CTA=(a,b)=>`<div class="a pill" data-d="0">GUIDE GRATUIT</div><div class="gap"></div><div class="a h" data-d="${a}">Lien en<br><span class="or">description</span></div><div class="gap"></div><div class="a m" data-d="${b}">Abonne-toi pour la suite</div><div class="gap"></div><div class="a xs" data-d="0.5">Ceci n'est pas un conseil financier.</div>`;
const mk=(name,T,H)=>{if(H.length!==T.length-1)throw name;fs.writeFileSync(name+'.js','module.exports='+JSON.stringify({name,engine:'engine4light.html',cover:1.5,scenes:H.map(([bg,html],i)=>({dur:+(T[i+1]-T[i]).toFixed(2),bg:'bg/'+bg,html}))},null,1)+';\n')};
// voix décalée de 0,2 s au mixage
mk('yt_s13_1500',[0,2.95,6.3,9.55,14.8,19.8],[
['p_euros.jpg',`<div class="a h" data-d="0">Tu gagnes <span class="or">1&nbsp;500&nbsp;€</span>&nbsp;?</div><div class="gap"></div><div class="a m" data-d="1.6">Combien mettre de côté&nbsp;?</div>`],
['p_budget.jpg',`<div class="a m" data-d="0">20&nbsp;% =</div><div class="gap2"></div><div class="a p or" data-d="0.9" style="${BW}">300&nbsp;€</div><div class="gap"></div><div class="a pill" data-d="1.9">SOUVENT PAS RÉALISTE</div>`],
['p_epargne.jpg',`<div class="a m" data-d="0">Commence par</div><div class="gap2"></div><div class="a p or" data-d="0.4" style="${BW}">50&nbsp;€</div><div class="gap2"></div><div class="a m" data-d="1.4">virement auto le jour de la paie</div>`],
['p_carnet.jpg',`<div class="a h" data-d="0"><span class="or">600&nbsp;€</span> sur un an</div><div class="gap"></div><div class="a m" data-d="1.6">de quoi éviter le découvert</div><div class="gap"></div><div class="a h" data-d="3.8">Puis augmente <span class="or">petit à petit</span></div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_s14_augmentation',[0,3.65,6.6,10.25,12.35,14.85,19.9],[
['p_euros.jpg',`<div class="a h" data-d="0"><span class="or">+100&nbsp;€</span> d'augmentation&nbsp;?</div><div class="gap"></div><div class="a m" data-d="1.9">Dans 3 mois, disparus</div>`],
['p_epargne.jpg',`<div class="a pill" data-d="0">L'ASTUCE</div><div class="gap"></div><div class="a h" data-d="1.0">Épargne la <span class="or">moitié</span> de chaque hausse</div>`],
['p_budget.jpg',`<div class="a p or" data-d="0" style="${BW}">+50&nbsp;€</div><div class="gap2"></div><div class="a m" data-d="0.3">sur ton virement automatique</div><div class="gap"></div><div class="a h" data-d="2.4">+50&nbsp;€ pour toi</div>`],
['p_carnet.jpg',`<div class="a h" data-d="0">Primes · <span class="or">13<sup>e</sup> mois</span></div><div class="gap"></div><div class="a m" data-d="0.8">pareil : la moitié de côté</div>`],
['v13_pousse.jpg',`<div class="a h" data-d="0">Ton épargne grimpe <span class="or">sans te priver</span></div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_s15_174',[0,3.85,6.95,10.95,15.3,20.3],[
['p_tel.jpg',`<div class="a m" data-d="0">Les Français épargnent</div><div class="gap2"></div><div class="a p or" data-d="1.0" style="${BW}">17,4&nbsp;%</div><div class="gap2"></div><div class="a m" data-d="2.4">de leurs revenus</div>`],
['p_carnet.jpg',`<div class="a m" data-d="0">Le chiffre officiel…</div><div class="gap"></div><div class="a pill" data-d="1.5">MAIS C'EST UNE MOYENNE</div>`],
['p_euros.jpg',`<div class="a h" data-d="0">Les plus aisés : <span class="or">beaucoup</span></div><div class="gap"></div><div class="a h" data-d="1.8">Beaucoup d'autres : <span class="or">rien</span></div>`],
['p_epargne.jpg',`<div class="a h" data-d="0">Ton bon montant = celui que tu <span class="or">tiens</span></div><div class="gap"></div><div class="a m" data-d="2.8">même <b>50&nbsp;€</b> par mois</div>`],
['p_livre.jpg',CTA(0.2,1.2)]]);
