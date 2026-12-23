const fs=require('fs');
const BW='font-size:170px;line-height:1;font-weight:700';
const CTA=(a,b)=>`<div class="a pill" data-d="0">GUIDE GRATUIT</div><div class="gap"></div><div class="a h" data-d="${a}">Lien en<br><span class="or">description</span></div><div class="gap"></div><div class="a m" data-d="${b}">Abonne-toi pour la suite</div><div class="gap"></div><div class="a xs" data-d="0.5">Ceci n'est pas un conseil financier.</div>`;
const mk=(name,T,H)=>{if(H.length!==T.length-1)throw name;fs.writeFileSync(name+'.js','module.exports='+JSON.stringify({name,engine:'engine4light.html',cover:1.5,scenes:H.map(([bg,html],i)=>({dur:+(T[i+1]-T[i]).toFixed(2),bg:'bg/'+bg,html}))},null,1)+';\n')};
// voix décalée de 0,2 s au mixage
mk('yt_d13_frais',[0,2.5,4.9,8.2,10.1,12.2,15.4,17.8],[
['d_pense.jpg',`<div class="a m" data-d="0">ta banque te coûte</div><div class="gap2"></div><div class="a h" data-d="0.6">combien <span class="or">par an</span>&nbsp;?</div>`],
['d_ecrit2.jpg',`<div class="a h" data-d="0">Ouvre tes <span class="or">relevés</span></div><div class="gap"></div><div class="a m" data-d="1.0">cherche les frais</div>`],
['p_carnet.jpg',`<div class="a h" data-d="0">cotisation carte</div><div class="a h" data-d="0.9">tenue de compte</div><div class="a h" data-d="1.8">commissions</div>`],
['d_calcul.jpg',`<div class="a m" data-d="0">additionne sur</div><div class="gap2"></div><div class="a p or" data-d="0.3" style="${BW}">12 mois</div>`],
['p_budget.jpg',`<div class="a h" data-d="0">Souvent <span class="or">plus</span> que prévu</div>`],
['d_telmain.jpg',`<div class="a m" data-d="0">trop cher&nbsp;?</div><div class="gap2"></div><div class="a h or" data-d="1.2">compare les offres</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_d14_kilo',[0,2.8,5.2,7.2,10.4,13.9,16.6],[
['d_courses.jpg',`<div class="a m" data-d="0">au supermarché</div><div class="gap2"></div><div class="a h" data-d="0.8">pas le prix <span class="or">du paquet</span></div>`],
['d_courses.jpg',`<div class="a m" data-d="0">regarde le prix</div><div class="gap2"></div><div class="a p or" data-d="0.4" style="font-size:120px;line-height:1;font-weight:700">au kilo</div><div class="gap2"></div><div class="a m" data-d="1.4">ou au litre</div>`],
['p_carnet.jpg',`<div class="a h" data-d="0">écrit en <span class="or">petit</span></div><div class="gap"></div><div class="a m" data-d="0.6">sur l'étiquette</div>`],
['d_calcul.jpg',`<div class="a m" data-d="0">parfois le grand format</div><div class="gap2"></div><div class="a h" data-d="0.8">est <span class="or">plus cher</span> au kilo</div>`],
['p_budget.jpg',`<div class="a m" data-d="0">promo ≠ bonne affaire</div><div class="gap2"></div><div class="a h or" data-d="2.0">compare, c'est gratuit</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_d15_revendre',[0,2.3,3.9,7.1,9.2,12.8,15.0,18.0],[
['d_canape.jpg',`<div class="a h" data-d="0">De l'argent <span class="or">dort</span> chez toi</div>`],
['d_pense.jpg',`<div class="a h" data-d="0">Fais le tour de <span class="or">tes placards</span></div>`],
['d_calendrier.jpg',`<div class="a m" data-d="0">pas utilisé depuis</div><div class="gap2"></div><div class="a p or" data-d="0.3" style="font-size:120px;line-height:1;font-weight:700">1 an</div><div class="gap2"></div><div class="a h" data-d="2.2">revends-le</div>`],
['p_tel.jpg',`<div class="a h" data-d="0">vêtements</div><div class="a h" data-d="0.6">électronique</div><div class="a h" data-d="1.3">meubles</div>`],
['d_bocal.jpg',`<div class="a m" data-d="0">l'argent de la vente</div><div class="gap2"></div><div class="a h or" data-d="0.8">direct sur ton épargne</div>`],
['v13_pousse.jpg',`<div class="a h" data-d="0">Il ne repart pas <span class="or">en dépenses</span></div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_d16_contrats',[0,2.9,6.6,9.0,10.3,13.6,17.9,20.3],[
['d_calendrier.jpg',`<div class="a m" data-d="0">une fois par an</div><div class="gap2"></div><div class="a h" data-d="0.8">le tour de <span class="or">tes contrats</span></div>`],
['p_carnet.jpg',`<div class="a h" data-d="0">assurance</div><div class="a h" data-d="0.6">box internet</div><div class="a h" data-d="1.4">forfait</div><div class="a h" data-d="2.3">énergie</div>`],
['d_calcul.jpg',`<div class="a h" data-d="0">Compare avec les <span class="or">offres du moment</span></div>`],
['d_telmain.jpg',`<div class="a h or" data-d="0">Appelle</div><div class="gap"></div><div class="a m" data-d="0.2">ton fournisseur</div>`],
['d_telmain.jpg',`<div class="a m" data-d="0">il préfère parfois</div><div class="gap2"></div><div class="a h" data-d="0.6">baisser le prix <span class="or">que te perdre</span></div>`],
['p_budget.jpg',`<div class="a m" data-d="0">1 appel</div><div class="gap2"></div><div class="a h or" data-d="0.9">des dizaines d'euros</div><div class="gap"></div><div class="a m" data-d="2.0">économisés chaque année</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
