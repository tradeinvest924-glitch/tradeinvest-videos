const fs=require('fs');
const BW='font-size:170px;line-height:1;font-weight:700';
const CTA=(a,b)=>`<div class="a pill" data-d="0">GUIDE GRATUIT</div><div class="gap"></div><div class="a h" data-d="${a}">Lien en<br><span class="or">description</span></div><div class="gap"></div><div class="a m" data-d="${b}">Abonne-toi pour la suite</div><div class="gap"></div><div class="a xs" data-d="0.5">Ceci n'est pas un conseil financier.</div>`;
const N=(n,t,d)=>`<div class="a p or" data-d="0" style="${BW}">${n}</div><div class="gap2"></div><div class="a h" data-d="0.2">${t}</div>`;
const mk=(name,T,H)=>{if(H.length!==T.length-1)throw name;fs.writeFileSync(name+'.js','module.exports='+JSON.stringify({name,engine:'engine4light.html',cover:1.5,scenes:H.map(([bg,html],i)=>({dur:+(T[i+1]-T[i]).toFixed(2),bg:'bg/'+bg,html}))},null,1)+';\n')};
mk('yt_s10_decouvert',[0,2.3,7.8,10.1,13.8,18.5,23.5],[
['p_euros.jpg',`<div class="a h" data-d="0">Le <span class="or">découvert</span>, ça coûte combien&nbsp;?</div>`],
['p_carnet.jpg',`<div class="a m" data-d="0">Chaque opération à découvert</div><div class="gap"></div><div class="a h" data-d="2.9">= une <span class="or">commission</span></div><div class="gap"></div><div class="a p or" data-d="3.8" style="font-size:140px;font-weight:700;line-height:1">8&nbsp;€</div><div class="gap2"></div><div class="a m" data-d="3.9">max par opération</div>`],
['p_budget.jpg',`<div class="a p or" data-d="0.2" style="font-size:140px;font-weight:700;line-height:1">80&nbsp;€</div><div class="gap2"></div><div class="a m" data-d="0.4">max par mois</div>`],
['p_tel.jpg',`<div class="a h" data-d="0">+ les <span class="or">agios</span></div><div class="gap"></div><div class="a m" data-d="1.7">les intérêts du découvert</div>`],
['p_epargne.jpg',`<div class="a pill" data-d="0">LA SOLUTION</div><div class="gap"></div><div class="a h" data-d="0.8">Un petit coussin</div><div class="gap2"></div><div class="a m" data-d="2.6">même <span class="or"><b>100&nbsp;€</b></span> au début</div>`],
['p_livre.jpg',CTA(0.3,1.6)]]);
mk('yt_s11_abonnements',[0,2.8,7.9,10.7,14.8,17.9,22.5],[
['p_tel.jpg',`<div class="a h" data-d="0">Tes abonnements, <span class="or">moins cher</span></div>`],
['p_carnet.jpg',`<div class="a p or" data-d="0" style="${BW}">1</div><div class="gap2"></div><div class="a h" data-d="0.2">Liste-les tous</div><div class="gap"></div><div class="a m" data-d="1.6">box · téléphone</div><div class="a m" data-d="3.1">assurance · streaming</div>`],
['p_budget.jpg',`<div class="a p or" data-d="0" style="${BW}">2</div><div class="gap2"></div><div class="a h" data-d="0.2">Compare les offres du moment</div>`],
['p_tel.jpg',`<div class="a p or" data-d="0" style="${BW}">3</div><div class="gap2"></div><div class="a h" data-d="0.2">Appelle et demande un <span class="or">meilleur prix</span></div>`],
['p_epargne.jpg',`<div class="a h" data-d="0">Souvent, ils préfèrent faire un <span class="or">geste</span></div><div class="gap"></div><div class="a m" data-d="1.4">plutôt que de te perdre</div>`],
['p_livre.jpg',CTA(0.3,1.5)]]);
mk('yt_s12_urgence',[0,4.3,9.6,15.2,20.6,25.6],[
['p_euros.jpg',`<div class="a h" data-d="0">Investir <span class="or">sans</span> épargne de précaution&nbsp;?</div><div class="gap"></div><div class="a pill" data-d="3.0">MAUVAISE IDÉE</div>`],
['p_essence.jpg',`<div class="a m" data-d="0">Panne de voiture · machine qui lâche</div><div class="gap"></div><div class="a h" data-d="2.8">Tu revends tes placements au <span class="or">mauvais moment</span></div>`],
['p_epargne.jpg',`<div class="a pill" data-d="0">LA RÈGLE</div><div class="gap"></div><div class="a m" data-d="1.0">D'abord</div><div class="gap2"></div><div class="a p or" data-d="2.3" style="font-size:130px;font-weight:700;line-height:1">3 à 6 mois</div><div class="gap2"></div><div class="a m" data-d="3.4">de dépenses sur un livret disponible</div>`],
['v13_pousse.jpg',`<div class="a m" data-d="0">Ensuite seulement</div><div class="gap"></div><div class="a h" data-d="1.0">Tu investis sur le <span class="or">long terme</span></div><div class="gap"></div><div class="a s" data-d="2.7"><b>Risque de perte en capital</b></div>`],
['p_livre.jpg',CTA(0.2,1.2)]]);
