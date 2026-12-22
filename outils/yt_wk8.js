const fs=require('fs');
const BW='font-size:170px;line-height:1;font-weight:700';
const CTA=(a,b)=>`<div class="a pill" data-d="0">GUIDE GRATUIT</div><div class="gap"></div><div class="a h" data-d="${a}">Lien en<br><span class="or">description</span></div><div class="gap"></div><div class="a m" data-d="${b}">Abonne-toi pour la suite</div><div class="gap"></div><div class="a xs" data-d="0.5">Ceci n'est pas un conseil financier.</div>`;
const mk=(name,T,H)=>{if(H.length!==T.length-1)throw name;fs.writeFileSync(name+'.js','module.exports='+JSON.stringify({name,engine:'engine4light.html',cover:1.5,scenes:H.map(([bg,html],i)=>({dur:+(T[i+1]-T[i]).toFixed(2),bg:'bg/'+bg,html}))},null,1)+';\n')};
// voix décalée de 0,2 s au mixage
mk('yt_s22_lep',[0,4.4,6.9,8.5,13.2,16.6,19.6],[
['d_coffre.jpg',`<div class="a m" data-d="0">un livret</div><div class="gap2"></div><div class="a h" data-d="0.6">garanti</div><div class="gap2"></div><div class="a m" data-d="1.4">sans impôt · disponible</div>`],
['d_carnet.jpg',`<div class="a m" data-d="0">en général</div><div class="gap2"></div><div class="a h" data-d="0.4">mieux payé que le <span class="or">Livret&nbsp;A</span></div>`],
['p_carnet.jpg',`<div class="a m" data-d="0">c'est le</div><div class="gap2"></div><div class="a p or" data-d="0.2" style="${BW}">LEP</div>`],
['d_famille.jpg',`<div class="a h" data-d="0">revenus <span class="or">modestes et moyens</span></div><div class="gap"></div><div class="a m" data-d="2.2">beaucoup y ont droit sans le savoir</div>`],
['d_ecrit2.jpg',`<div class="a m" data-d="0">regarde ton</div><div class="gap2"></div><div class="a h" data-d="0.4">revenu fiscal de <span class="or">référence</span></div><div class="gap"></div><div class="a m" data-d="1.6">sur ton avis d'imposition</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_s23_impots',[0,4.1,5.2,8.4,11.5,16.2,19.0],[
['d_pense.jpg',`<div class="a h" data-d="0">Pas d'impôts&nbsp;?</div><div class="gap"></div><div class="a m" data-d="1.6">« le LEP, pas pour moi »</div>`],
['d_pousse.jpg',`<div class="a p or" data-d="0" style="font-size:120px;line-height:1;font-weight:700">C'est l'inverse&nbsp;!</div>`],
['d_famille.jpg',`<div class="a m" data-d="0">pas imposable&nbsp;?</div><div class="gap2"></div><div class="a h" data-d="0.8">grandes chances d'y avoir <span class="or">droit</span></div>`],
['d_telmain.jpg',`<div class="a h" data-d="0">Ta banque vérifie</div><div class="gap"></div><div class="a m" data-d="1.0">directement auprès des impôts</div>`],
['d_coffre.jpg',`<div class="a m" data-d="0">garanti · sans impôt</div><div class="gap2"></div><div class="a h" data-d="1.6">souvent mieux payé que le <span class="or">Livret&nbsp;A</span></div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_s24_quinzaine',[0,2.7,5.0,8.3,11.5,15.2,17.7],[
['d_carnet.jpg',`<div class="a m" data-d="0">l'astuce</div><div class="gap2"></div><div class="a h" data-d="0.4">des <span class="or">livrets</span></div>`],
['d_calcul.jpg',`<div class="a m" data-d="0">intérêts calculés</div><div class="gap2"></div><div class="a p or" data-d="0.4" style="font-size:120px;line-height:1;font-weight:700">par quinzaine</div>`],
['d_calendrier.jpg',`<div class="a m" data-d="0">un versement rapporte dès le</div><div class="gap2"></div><div class="a h" data-d="0.8"><span class="or">1<sup>er</sup> ou 16</span> qui suit</div>`],
['d_telmain.jpg',`<div class="a m" data-d="0">un retrait ne rapporte plus</div><div class="gap2"></div><div class="a h" data-d="0.8">dès le début de la <span class="or">quinzaine</span></div>`],
['d_ecrit.jpg',`<div class="a h" data-d="0">Verse juste <span class="or">avant</span></div><div class="gap"></div><div class="a h" data-d="1.8">retire juste <span class="or">après</span></div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
