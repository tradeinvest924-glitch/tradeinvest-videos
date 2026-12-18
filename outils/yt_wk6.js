const fs=require('fs');
const BW='font-size:170px;line-height:1;font-weight:700';
const CTA=(a,b)=>`<div class="a pill" data-d="0">GUIDE GRATUIT</div><div class="gap"></div><div class="a h" data-d="${a}">Lien en<br><span class="or">description</span></div><div class="gap"></div><div class="a m" data-d="${b}">Abonne-toi pour la suite</div><div class="gap"></div><div class="a xs" data-d="0.5">Ceci n'est pas un conseil financier.</div>`;
const mk=(name,T,H)=>{if(H.length!==T.length-1)throw name;fs.writeFileSync(name+'.js','module.exports='+JSON.stringify({name,engine:'engine4light.html',cover:1.5,scenes:H.map(([bg,html],i)=>({dur:+(T[i+1]-T[i]).toFixed(2),bg:'bg/'+bg,html}))},null,1)+';\n')};
// voix décalée de 0,2 s au mixage
mk('yt_s16_bloque',[0,2.45,4.05,5.75,9.55,14.9],[
['d_cadenas.jpg',`<div class="a m" data-d="0">Assurance vie</div><div class="gap2"></div><div class="a h" data-d="0.4">Bloquée <span class="or">8 ans</span>&nbsp;?</div>`],
['p_tel.jpg',`<div class="a p or" data-d="0" style="${BW}">FAUX</div><div class="gap"></div><div class="a m" data-d="0.5">retire quand tu veux</div>`],
['d_sablier.jpg',`<div class="a h" data-d="0">8 ans = une date <span class="or">fiscale</span></div>`],
['p_epargne.jpg',`<div class="a m" data-d="0">après 8 ans · abattement</div><div class="gap2"></div><div class="a p or" data-d="1.6" style="${BW}">4&nbsp;600&nbsp;€</div><div class="gap2"></div><div class="a m" data-d="2.6">de gains par an (personne seule)</div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_s17_compteur',[0,2.55,5.95,8.55,9.95,15.3],[
['p_carnet.jpg',`<div class="a pill" data-d="0">L'ASTUCE</div><div class="gap"></div><div class="a h" data-d="0.4">Assurance vie</div><div class="gap2"></div><div class="a m" data-d="1.0">que presque personne ne connaît</div>`],
['d_signe.jpg',`<div class="a h" data-d="0">Le compteur des <span class="or">8 ans</span></div><div class="gap"></div><div class="a m" data-d="1.2">démarre à l'ouverture du contrat</div><div class="gap2"></div><div class="a m" data-d="2.6">pas à chaque versement</div>`],
['v13_pousse.jpg',`<div class="a h" data-d="0">Ouvre <span class="or">tôt</span></div><div class="gap"></div><div class="a m" data-d="1.0">même avec un petit montant</div>`],
['p_epargne.jpg',`<div class="a h" data-d="0">Dans 8 ans : <span class="or">merci&nbsp;!</span></div>`],
['p_livre.jpg',CTA(0.2,1.4)]]);
mk('yt_s18_frais',[0,2.55,5.45,11.75,14.55,19.0],[
['d_robinet.jpg',`<div class="a p or" data-d="0" style="${BW}">0,5&nbsp;%</div><div class="gap2"></div><div class="a m" data-d="0.8">de frais… ça a l'air de rien</div>`],
['p_euros.jpg',`<div class="a h" data-d="0"><span class="or">10&nbsp;000&nbsp;€</span> · 20 ans</div><div class="gap"></div><div class="a m" data-d="1.4">hypothèse 4&nbsp;% par an, non garantie</div>`],
['p_budget.jpg',`<div class="a m" data-d="0">0,5&nbsp;% de frais/an</div><div class="gap2"></div><div class="a h" data-d="0.3"><span class="or">≈ 19&nbsp;900&nbsp;€</span></div><div class="gap"></div><div class="a m" data-d="3.4">1&nbsp;% de frais/an</div><div class="gap2"></div><div class="a h" data-d="3.7">≈ 18&nbsp;060&nbsp;€</div>`],
['p_carnet.jpg',`<div class="a p or" data-d="0" style="${BW}">1&nbsp;900&nbsp;€</div><div class="gap2"></div><div class="a m" data-d="0.5">d'écart</div><div class="gap"></div><div class="a h" data-d="1.6">Vérifie tes frais</div>`],
['p_livre.jpg',CTA(0.2,1.2)]]);
