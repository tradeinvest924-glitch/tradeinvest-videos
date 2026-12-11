const fs=require('fs');
const BW='font-size:170px;line-height:1;font-weight:700';
const CTA=(a,b)=>`<div class="a pill" data-d="0">GUIDE GRATUIT</div><div class="gap"></div><div class="a h" data-d="${a}">Lien en<br><span class="or">description</span></div><div class="gap"></div><div class="a m" data-d="${b}">Abonne-toi pour la suite</div><div class="gap"></div><div class="a xs" data-d="0.5">Ceci n'est pas un conseil financier.</div>`;
const mk=(name,T,H)=>{if(H.length!==T.length-1)throw name;fs.writeFileSync(name+'.js','module.exports='+JSON.stringify({name,engine:'engine4light.html',cover:1.5,scenes:H.map(([bg,html],i)=>({dur:+(T[i+1]-T[i]).toFixed(2),bg:'bg/'+bg,html}))},null,1)+';\n')};
mk('yt_s4_erreurs',[0,3.2,8.4,15.6,22.0,27.3],[
['p_euros.jpg',`<div class="a h" data-d="0"><span class="or">3 erreurs</span> qui te coûtent de l'argent</div><div class="gap"></div><div class="a pill" data-d="1.6">CHAQUE MOIS</div>`],
['p_tel.jpg',`<div class="a p or" data-d="0" style="${BW}">1</div><div class="gap2"></div><div class="a h" data-d="0.2">Les abonnements oubliés</div><div class="gap"></div><div class="a m" data-d="2.0">Ouvre tes relevés et résilie</div>`],
['p_budget.jpg',`<div class="a p or" data-d="0" style="${BW}">2</div><div class="gap2"></div><div class="a h" data-d="0.2">Les frais bancaires</div><div class="gap2"></div><div class="a m" data-d="1.8">carte · tenue de compte · agios</div><div class="gap"></div><div class="a pill" data-d="4.0">COMPARE</div>`],
['p_epargne.jpg',`<div class="a p or" data-d="0" style="${BW}">3</div><div class="gap2"></div><div class="a h" data-d="0.2">Ton épargne qui dort</div><div class="gap2"></div><div class="a m" data-d="2.2">0 € d'intérêts, l'inflation la grignote</div><div class="gap"></div><div class="a pill" data-d="4.7">METS-LA SUR UN LIVRET</div>`],
['p_livre.jpg',CTA(0.3,2.5)]]);
mk('yt_s5_3mois',[0,2.86,9.5,16.66,21.6,27.0],[
['v13_sablier.jpg',`<div class="a h" data-d="0">Combien garder de côté en cas de <span class="or">coup dur</span>&nbsp;?</div>`],
['p_carnet.jpg',`<div class="a pill" data-d="0">LA RÈGLE SIMPLE</div><div class="gap"></div><div class="a h" data-d="1.2"><span class="or">3 mois</span> de dépenses</div><div class="gap"></div><div class="a m" data-d="2.6">Tu dépenses 1&nbsp;500&nbsp;€ / mois&nbsp;?</div><div class="gap2"></div><div class="a p or" data-d="4.7" style="font-size:140px;font-weight:700;line-height:1">4&nbsp;500&nbsp;€</div>`],
['p_epargne.jpg',`<div class="a h" data-d="0.8">Sur un <span class="or">livret</span></div><div class="gap2"></div><div class="a m" data-d="1.8">disponible · sans risque</div><div class="gap"></div><div class="a m" data-d="4.0"><span class="ko">✗</span> Pas sur le compte courant</div>`],
['v13_chambre.jpg',`<div class="a m" data-d="0.2">Et surtout&nbsp;:</div><div class="gap2"></div><div class="a h" data-d="0.9">On ne l'investit <span class="or">pas</span></div><div class="gap"></div><div class="a pill" data-d="3.1">TON MATELAS DE SÉCURITÉ</div>`],
['p_livre.jpg',CTA(0.3,2.6)]]);
mk('yt_s6_payer',[0,4.39,12.43,18.62,20.2,25.5],[
['p_dos.jpg',`<div class="a h" data-d="0">Le secret de ceux qui épargnent vraiment&nbsp;?</div><div class="gap"></div><div class="a h" data-d="2.8"><span class="or">Se payer en premier</span></div>`],
['p_tel.jpg',`<div class="a pill" data-d="0">JOUR DE PAIE</div><div class="gap"></div><div class="a h" data-d="0.4">Virement automatique<br>→ <span class="or">épargne</span></div><div class="gap"></div><div class="a m" data-d="4.3">Même 50&nbsp;€</div><div class="gap2"></div><div class="a s" data-d="5.8">Tu ne le vois pas, tu ne le dépenses pas</div>`],
['p_euros.jpg',`<div class="a m" data-d="0.2">50&nbsp;€ / mois × 12</div><div class="gap2"></div><div class="a p or" data-d="2.3" style="${BW}">600&nbsp;€</div><div class="gap2"></div><div class="a m" data-d="5.1">sans y penser</div>`],
['v13_pousse.jpg',`<div class="a h" data-d="0">Commence petit,<br><span class="or">augmente</span> ensuite</div>`],
['p_livre.jpg',CTA(0.3,2.5)]]);
