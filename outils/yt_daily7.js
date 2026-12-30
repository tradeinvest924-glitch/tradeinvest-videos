const fs=require('fs');
const BW='font-size:170px;line-height:1;font-weight:700';
const CTA=(a,b)=>`<div class="a pill" data-d="0">GUIDE GRATUIT</div><div class="gap"></div><div class="a h" data-d="${a}">Lien en<br><span class="or">description</span></div><div class="gap"></div><div class="a m" data-d="${b}">Abonne-toi pour la suite</div><div class="gap"></div><div class="a xs" data-d="0.5">Ceci n'est pas un conseil financier.</div>`;
const mk=(name,T,H)=>{if(H.length!==T.length-1)throw name;fs.writeFileSync(name+'.js','module.exports='+JSON.stringify({name,engine:'engine4light.html',cover:1.5,scenes:H.map(([bg,html],i)=>({dur:+(T[i+1]-T[i]).toFixed(2),bg:'bg/'+bg,html}))},null,1)+';\n')};
// voix décalée de 0,2 s au mixage
mk('yt_d25_carburant',[0,2.5,6.7,9.6,12.1,15.2,17.6],[
['d_voiture.jpg',`<div class="a m" data-d="0">avant de faire le plein</div><div class="gap2"></div><div class="a p or" data-d="0.9" style="${BW}">compare</div>`],
['d_route.jpg',`<div class="a m" data-d="0">entre 2 stations de la même ville</div><div class="gap2"></div><div class="a h" data-d="1.6"><span class="or">plusieurs centimes</span> par litre</div>`],
['d_calcul.jpg',`<div class="a m" data-d="0">un plein de 50 litres</div><div class="gap2"></div><div class="a h" data-d="1.2">vite <span class="or">quelques euros</span></div>`],
['d_calendrier.jpg',`<div class="a m" data-d="0">sur une année</div><div class="gap2"></div><div class="a h or" data-d="0.8">des dizaines d'euros</div>`],
['d_telmain.jpg',`<div class="a h" data-d="0">Une appli de comparaison</div><div class="gap"></div><div class="a m" data-d="1.0">2 secondes, c'est réglé</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_d26_aides',[0,2.6,6.1,8.0,13.1,15.3,17.5],[
['d_pense.jpg',`<div class="a m" data-d="0">et si tu avais droit à</div><div class="gap2"></div><div class="a h" data-d="0.6">une <span class="or">aide</span> sans le savoir&nbsp;?</div>`],
['p_carnet.jpg',`<div class="a h" data-d="0">logement</div><div class="a h" data-d="0.6">énergie</div><div class="a h" data-d="1.1">transport</div><div class="a h" data-d="1.9">prime d'activité</div>`],
['d_famille.jpg',`<div class="a h" data-d="0">Beaucoup ne la demandent <span class="or">jamais</span></div>`],
['d_telmain.jpg',`<div class="a m" data-d="0">un simulateur officiel en ligne</div><div class="gap2"></div><div class="a h" data-d="1.6">tes droits en <span class="or">quelques minutes</span></div>`],
['d_ecrit2.jpg',`<div class="a h or" data-d="0">Fais le test</div><div class="gap"></div><div class="a m" data-d="0.6">c'est gratuit</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_d27_veille',[0,3.4,7.2,9.8,12.3,14.6,16.7],[
['d_canape.jpg',`<div class="a h" data-d="0">télé · box</div><div class="a h" data-d="1.0">console · chargeurs</div>`],
['d_canape.jpg',`<div class="a m" data-d="0">en veille</div><div class="gap2"></div><div class="a h" data-d="0.4">ils consomment <span class="or">jour et nuit</span></div>`],
['d_calcul.jpg',`<div class="a m" data-d="0">l'astuce</div><div class="gap2"></div><div class="a h" data-d="0.6">une multiprise <span class="or">avec interrupteur</span></div>`],
['d_calme.jpg',`<div class="a h" data-d="0">1 clic le soir</div><div class="gap"></div><div class="a m" data-d="0.8">et tout est vraiment éteint</div>`],
['d_ecrit.jpg',`<div class="a m" data-d="0">petit geste</div><div class="gap2"></div><div class="a h or" data-d="0.6">ça compte sur ta facture</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_d28_covoiturage',[0,3.1,4.4,8.9,12.6,15.5,17.6],[
['d_route.jpg',`<div class="a m" data-d="0">toujours le même trajet</div><div class="gap2"></div><div class="a h" data-d="0.6">en <span class="or">voiture</span>&nbsp;?</div>`],
['d_voiture.jpg',`<div class="a m" data-d="0">essaie le</div><div class="gap2"></div><div class="a p or" data-d="0.2" style="font-size:110px;line-height:1;font-weight:700">covoiturage</div>`],
['v14_amis.jpg',`<div class="a h" data-d="0">Tu partages <span class="or">les frais</span></div><div class="gap"></div><div class="a m" data-d="0.8">essence · péage</div>`],
['d_calendrier.jpg',`<div class="a m" data-d="0">travail · week-end</div><div class="gap2"></div><div class="a h" data-d="1.4">ton trajet peut coûter <span class="or">bien moins</span></div>`],
['v14_amis.jpg',`<div class="a h" data-d="0">Et tu n'es plus <span class="or">seul</span> sur la route</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
