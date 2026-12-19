const fs=require('fs');
const BW='font-size:170px;line-height:1;font-weight:700';
const CTA=(a,b)=>`<div class="a pill" data-d="0">GUIDE GRATUIT</div><div class="gap"></div><div class="a h" data-d="${a}">Lien en<br><span class="or">description</span></div><div class="gap"></div><div class="a m" data-d="${b}">Abonne-toi pour la suite</div><div class="gap"></div><div class="a xs" data-d="0.5">Ceci n'est pas un conseil financier.</div>`;
const mk=(name,T,H)=>{if(H.length!==T.length-1)throw name;fs.writeFileSync(name+'.js','module.exports='+JSON.stringify({name,engine:'engine4light.html',cover:1.5,scenes:H.map(([bg,html],i)=>({dur:+(T[i+1]-T[i]).toFixed(2),bg:'bg/'+bg,html}))},null,1)+';\n')};
// voix décalée de 0,2 s au mixage
mk('yt_s19_etf',[0,2.05,5.55,7.95,11.55,16.0],[
['d_panier.jpg',`<div class="a m" data-d="0">un ETF</div><div class="gap2"></div><div class="a h" data-d="0.4">= un <span class="or">panier</span></div>`],
['d_europe.jpg',`<div class="a m" data-d="0">un seul achat</div><div class="gap2"></div><div class="a p or" data-d="0.8" style="font-size:110px">des centaines</div><div class="gap2"></div><div class="a m" data-d="1.4">d'entreprises d'un coup</div>`],
['v13_pousse.jpg',`<div class="a h" data-d="0">Une va mal&nbsp;?</div><div class="gap"></div><div class="a m" data-d="0.8">les autres compensent</div>`],
['d_graph.jpg',`<div class="a h" data-d="0">Frais souvent <span class="or">bas</span></div><div class="gap"></div><div class="a m" data-d="1.6">mais ça peut baisser · perte en capital possible</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_s20_pea',[0,3.05,6.05,10.15,14.6],[
['p_carnet.jpg',`<div class="a h" data-d="0">Ton <span class="or">PEA</span></div><div class="gap"></div><div class="a m" data-d="0.8">ouvre-le maintenant</div><div class="gap2"></div><div class="a m" data-d="1.6">même avec un petit montant</div>`],
['d_calendrier.jpg',`<div class="a m" data-d="0">le compteur des</div><div class="gap2"></div><div class="a p or" data-d="0.4" style="${BW}">5&nbsp;ans</div><div class="gap2"></div><div class="a m" data-d="1.2">démarre à l'ouverture</div>`],
['p_epargne.jpg',`<div class="a m" data-d="0">après 5 ans, sur tes gains</div><div class="gap2"></div><div class="a h" data-d="0.6">pas d'impôt sur le revenu</div><div class="gap"></div><div class="a m" data-d="2.6">prélèvements sociaux : 18,6&nbsp;%</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_s21_panique',[0,2.05,3.45,6.05,9.55,12.35,17.0],[
['d_graph.jpg',`<div class="a m" data-d="0">l'erreur la plus chère</div><div class="gap2"></div><div class="a h" data-d="0.4">en <span class="or">bourse</span></div>`],
['d_tempete.jpg',`<div class="a p or" data-d="0" style="${BW}">PANIQUE</div><div class="gap2"></div><div class="a m" data-d="0.3">vendre en panique</div>`],
['d_krach.jpg',`<div class="a h" data-d="0">Marché <span class="or">−20&nbsp;%</span></div><div class="gap"></div><div class="a m" data-d="1.4">tu vends tout…</div>`],
['p_tel.jpg',`<div class="a m" data-d="0">une baisse temporaire</div><div class="gap2"></div><div class="a h" data-d="1.0">devient une <span class="or">perte réelle</span></div>`],
['p_carnet.jpg',`<div class="a h" data-d="0">Ta règle&nbsp;:</div><div class="gap"></div><div class="a m" data-d="0.6">à froid, par écrit</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
