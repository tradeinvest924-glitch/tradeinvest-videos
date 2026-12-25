const fs=require('fs');
const BW='font-size:170px;line-height:1;font-weight:700';
const CTA=(a,b)=>`<div class="a pill" data-d="0">GUIDE GRATUIT</div><div class="gap"></div><div class="a h" data-d="${a}">Lien en<br><span class="or">description</span></div><div class="gap"></div><div class="a m" data-d="${b}">Abonne-toi pour la suite</div><div class="gap"></div><div class="a xs" data-d="0.5">Ceci n'est pas un conseil financier.</div>`;
const mk=(name,T,H)=>{if(H.length!==T.length-1)throw name;fs.writeFileSync(name+'.js','module.exports='+JSON.stringify({name,engine:'engine4light.html',cover:1.5,scenes:H.map(([bg,html],i)=>({dur:+(T[i+1]-T[i]).toFixed(2),bg:'bg/'+bg,html}))},null,1)+';\n')};
// voix décalée de 0,2 s au mixage
mk('yt_d17_cafe',[0,2.0,4.9,8.7,11.5,15.1,17.7],[
['d_pense.jpg',`<div class="a p or" data-d="0" style="${BW}">3&nbsp;€/jour</div><div class="gap2"></div><div class="a m" data-d="0.8">ça paraît rien…</div>`],
['d_cuisine.jpg',`<div class="a h" data-d="0">un café</div><div class="a h" data-d="0.6">une viennoiserie</div><div class="a h" data-d="1.4">un distributeur</div>`],
['d_calcul.jpg',`<div class="a m" data-d="0">sur un an</div><div class="gap2"></div><div class="a p or" data-d="1.4" style="font-size:120px;line-height:1;font-weight:700">+ de 1 000&nbsp;€</div>`],
['d_calme.jpg',`<div class="a m" data-d="0">pas arrêter</div><div class="gap2"></div><div class="a h or" data-d="1.2">choisir</div>`],
['d_canape.jpg',`<div class="a h" data-d="0">Garde ceux qui te font <span class="or">plaisir</span></div><div class="gap"></div><div class="a m" data-d="2.0">coupe les autres</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_d18_courses',[0,3.3,5.8,9.2,12.4,15.3,17.8],[
['d_courses.jpg',`<div class="a m" data-d="0">2 règles pour</div><div class="gap2"></div><div class="a h" data-d="0.6">dépenser moins <span class="or">au supermarché</span></div>`],
['d_caddies.jpg',`<div class="a m" data-d="0">règle 1</div><div class="gap2"></div><div class="a h" data-d="0.3">jamais le <span class="or">ventre vide</span></div>`],
['d_panier.jpg',`<div class="a h" data-d="0">Tu achètes <span class="or">plus</span></div><div class="gap"></div><div class="a m" data-d="1.0">et surtout l'imprévu</div>`],
['p_carnet.jpg',`<div class="a m" data-d="0">règle 2</div><div class="gap2"></div><div class="a h" data-d="0.3">une <span class="or">liste</span>, et tu t'y tiens</div>`],
['d_courses.jpg',`<div class="a m" data-d="0">pas sur la liste&nbsp;?</div><div class="gap2"></div><div class="a h or" data-d="1.0">ça reste en rayon</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_d19_promos',[0,3.3,5.1,8.0,11.0,13.1,15.5],[
['d_telmain.jpg',`<div class="a m" data-d="0">mails de promos&nbsp;?</div><div class="gap2"></div><div class="a h or" data-d="1.8">désabonne-toi</div>`],
['d_telmain.jpg',`<div class="a h" data-d="0">Chaque promo = <span class="or">une tentation</span></div>`],
['p_tel.jpg',`<div class="a m" data-d="0">supprime ta carte</div><div class="gap2"></div><div class="a h" data-d="0.6">enregistrée sur les <span class="or">sites</span></div>`],
['d_pense.jpg',`<div class="a h" data-d="0">La ressortir…</div><div class="gap"></div><div class="a m" data-d="1.0">ça laisse quelques secondes</div>`],
['d_pense.jpg',`<div class="a h" data-d="0">« J'en ai <span class="or">vraiment</span> besoin&nbsp;? »</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_d20_arrondi',[0,3.4,9.2,12.6,14.6,16.9,19.6],[
['d_cochon.jpg',`<div class="a m" data-d="0">épargner sans y penser</div><div class="gap2"></div><div class="a p or" data-d="1.8" style="font-size:120px;line-height:1;font-weight:700">l'arrondi</div>`],
['d_telmain.jpg',`<div class="a m" data-d="0">chaque paiement arrondi</div><div class="gap2"></div><div class="a h" data-d="1.4">à l'euro <span class="or">supérieur</span></div><div class="gap"></div><div class="a m" data-d="3.4">la différence mise de côté</div>`],
['d_cuisine.jpg',`<div class="a m" data-d="0">café à 1,40&nbsp;€</div><div class="gap2"></div><div class="a h" data-d="1.6"><span class="or">0,60&nbsp;€</span> épargnés</div>`],
['v13_pousse.jpg',`<div class="a h" data-d="0">Petit à petit, <span class="or">ça s'accumule</span></div>`],
['d_telmain.jpg',`<div class="a h" data-d="0">Ta banque le <span class="or">propose&nbsp;?</span></div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
