const fs=require('fs');
const BW='font-size:170px;line-height:1;font-weight:700';
const CTA=(a,b)=>`<div class="a pill" data-d="0">GUIDE GRATUIT</div><div class="gap"></div><div class="a h" data-d="${a}">Lien en<br><span class="or">description</span></div><div class="gap"></div><div class="a m" data-d="${b}">Abonne-toi pour la suite</div><div class="gap"></div><div class="a xs" data-d="0.5">Ceci n'est pas un conseil financier.</div>`;
const mk=(name,T,H)=>{if(H.length!==T.length-1)throw name;fs.writeFileSync(name+'.js','module.exports='+JSON.stringify({name,engine:'engine4light.html',cover:1.5,scenes:H.map(([bg,html],i)=>({dur:+(T[i+1]-T[i]).toFixed(2),bg:'bg/'+bg,html}))},null,1)+';\n')};
// voix décalée de 0,2 s au mixage
mk('yt_s25_35pourcent',[0,3.3,6.3,11.0,13.0,16.0,18.5],[
['d_telmain.jpg',`<div class="a m" data-d="0">avant de chercher un appart</div><div class="gap2"></div><div class="a h" data-d="0.8">fais ce <span class="or">calcul</span></div>`],
['d_calcul.jpg',`<div class="a m" data-d="0">revenus nets ×</div><div class="gap2"></div><div class="a p or" data-d="0.4" style="${BW}">35&nbsp;%</div>`],
['d_conseil.jpg',`<div class="a h" data-d="0">mensualités <span class="or">max</span></div><div class="gap"></div><div class="a m" data-d="1.2">en général · assurance comprise</div>`],
['d_voiture.jpg',`<div class="a h" data-d="0">Tous tes crédits <span class="or">comptent</span></div>`],
['d_calcul.jpg',`<div class="a m" data-d="0">2 000&nbsp;€ nets</div><div class="gap2"></div><div class="a p or" data-d="0.8" style="font-size:120px;line-height:1;font-weight:700">700&nbsp;€ max</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_s26_notaire',[0,1.6,5.4,9.4,12.3,14.8],[
['v12_cle.jpg',`<div class="a h" data-d="0">Acheter dans <span class="or">l'ancien</span>&nbsp;?</div>`],
['d_ecrit.jpg',`<div class="a m" data-d="0">frais de notaire</div><div class="gap2"></div><div class="a p or" data-d="0.8" style="font-size:120px;line-height:1;font-weight:700">7 à 8&nbsp;%</div><div class="gap2"></div><div class="a m" data-d="1.6">du prix, en général</div>`],
['v13_chambre.jpg',`<div class="a m" data-d="0">appartement à 200 000&nbsp;€</div><div class="gap2"></div><div class="a h" data-d="1.6">≈ <span class="or">15 000&nbsp;€</span> en plus</div>`],
['d_cochon.jpg',`<div class="a h" data-d="0">Payés avec <span class="or">ton épargne</span></div><div class="gap"></div><div class="a m" data-d="0.8">ce que les banques aiment</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_s27_creditauto',[0,2.0,5.8,9.3,12.2,14.6],[
['d_voiture.jpg',`<div class="a m" data-d="0">un crédit auto de</div><div class="gap2"></div><div class="a p or" data-d="0.4" style="font-size:120px;line-height:1;font-weight:700">200&nbsp;€/mois</div>`],
['d_fenetre2.jpg',`<div class="a m" data-d="0">ta capacité d'emprunt immo</div><div class="gap2"></div><div class="a h" data-d="0.4"><span class="or">− des dizaines</span> de milliers d'euros</div>`],
['d_conseil.jpg',`<div class="a m" data-d="0">la banque compte</div><div class="gap2"></div><div class="a h" data-d="0.6">tous tes crédits dans les <span class="or">35&nbsp;%</span></div>`],
['v12_cle.jpg',`<div class="a m" data-d="0">un projet d'achat&nbsp;?</div><div class="gap2"></div><div class="a h or" data-d="0.6">aucun nouveau crédit</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
