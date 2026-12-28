const fs=require('fs');
const BW='font-size:170px;line-height:1;font-weight:700';
const CTA=(a,b)=>`<div class="a pill" data-d="0">GUIDE GRATUIT</div><div class="gap"></div><div class="a h" data-d="${a}">Lien en<br><span class="or">description</span></div><div class="gap"></div><div class="a m" data-d="${b}">Abonne-toi pour la suite</div><div class="gap"></div><div class="a xs" data-d="0.5">Ceci n'est pas un conseil financier.</div>`;
const mk=(name,T,H)=>{if(H.length!==T.length-1)throw name;fs.writeFileSync(name+'.js','module.exports='+JSON.stringify({name,engine:'engine4light.html',cover:1.5,scenes:H.map(([bg,html],i)=>({dur:+(T[i+1]-T[i]).toFixed(2),bg:'bg/'+bg,html}))},null,1)+';\n')};
// voix décalée de 0,2 s au mixage
mk('yt_d21_dejeuner',[0,2.7,6.3,11.4,13.7,16.2],[
['d_cuisine2.jpg',`<div class="a m" data-d="0">ta pause déjeuner</div><div class="gap2"></div><div class="a h" data-d="0.6">te coûte <span class="or">combien</span>&nbsp;?</div>`],
['d_calcul.jpg',`<div class="a m" data-d="0">10&nbsp;€ × 20 jours</div><div class="gap2"></div><div class="a p or" data-d="2.4" style="font-size:120px;line-height:1;font-weight:700">200&nbsp;€/mois</div>`],
['d_cuisine.jpg',`<div class="a m" data-d="0">ta gamelle</div><div class="gap2"></div><div class="a h" data-d="0.6"><span class="or">2 à 3 fois</span> par semaine</div><div class="gap"></div><div class="a m" data-d="2.6">une bonne partie reste dans ta poche</div>`],
['v14_amis.jpg',`<div class="a h" data-d="0">Sans te priver des <span class="or">collègues</span></div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_d22_reconditionne',[0,4.0,5.8,10.7,13.5,16.6,19.0],[
['p_tel.jpg',`<div class="a h" data-d="0">téléphone</div><div class="a h" data-d="0.8">ordinateur</div><div class="a h" data-d="1.8">console</div>`],
['p_tel.jpg',`<div class="a m" data-d="0">regarde le</div><div class="gap2"></div><div class="a p or" data-d="0.2" style="font-size:110px;line-height:1;font-weight:700">reconditionné</div>`],
['d_etudie.jpg',`<div class="a h" data-d="0">Occasion <span class="or">vérifiée</span></div><div class="gap"></div><div class="a m" data-d="1.4">remise en état · souvent garantie</div>`],
['d_calcul.jpg',`<div class="a h" data-d="0">En général <span class="or">nettement moins cher</span></div>`],
['v13_pousse.jpg',`<div class="a h" data-d="0">Ton portefeuille <span class="or">et la planète</span></div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_d23_assurances',[0,2.5,6.1,10.3,14.0,16.2],[
['d_pense.jpg',`<div class="a m" data-d="0">tu paies peut-être</div><div class="gap2"></div><div class="a h" data-d="0.6"><span class="or">2 fois</span> la même assurance</div>`],
['p_carnet.jpg',`<div class="a h" data-d="0">téléphone</div><div class="a h" data-d="1.0">voyage</div><div class="a h" data-d="2.2">annulation</div>`],
['d_telmain.jpg',`<div class="a m" data-d="0">ta carte bancaire ou ton assurance habitation</div><div class="gap2"></div><div class="a h" data-d="2.0">te couvrent <span class="or">souvent déjà</span></div>`],
['d_ecrit.jpg',`<div class="a h" data-d="0">Relis · compare</div><div class="gap"></div><div class="a h or" data-d="1.8">résilie les doublons</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_d24_mediatheque',[0,2.8,4.8,9.5,13.2,15.5,18.0],[
['d_etudie.jpg',`<div class="a m" data-d="0">avant d'acheter</div><div class="gap2"></div><div class="a h" data-d="0.4">un livre, un film, un jeu…</div>`],
['p_livre.jpg',`<div class="a m" data-d="0">pense à la</div><div class="gap2"></div><div class="a p or" data-d="0.2" style="font-size:110px;line-height:1;font-weight:700">médiathèque</div>`],
['d_canape.jpg',`<div class="a h" data-d="0">livres · BD</div><div class="a h" data-d="1.2">films · magazines</div><div class="a h" data-d="2.6">parfois des jeux vidéo</div>`],
['d_ecrit2.jpg',`<div class="a m" data-d="0">inscription</div><div class="gap2"></div><div class="a h" data-d="0.4">souvent <span class="or">gratuite</span></div><div class="gap"></div><div class="a m" data-d="1.4">ou quelques euros par an</div>`],
['d_calme.jpg',`<div class="a h" data-d="0">Le loisir <span class="or">sans la dépense</span></div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
