const BW='font-size:150px;line-height:1;font-weight:700';
const T=[0,3.1,6.6,7.3,7.9,8.5,8.9,9.7,11.6,20.4,26.2,29.7,33.8,38.6];
const Wd=t=>`<div class="a or" data-d="0" style="${BW}">${t}</div>`;
const H=[
['p_dos.jpg',`<div class="a h" data-d="0">Qui est derrière<br><span class="or">Trade Invest</span>&nbsp;?</div><div class="gap"></div><div class="a m" data-d="2.0">C'est Axel.</div>`],
['v10_chart.jpg',`<div class="a h" data-d="0.6">La finance,<br><span class="or">sa passion</span></div><div class="gap"></div><div class="a m" data-d="2.3">Pas juste la Bourse…</div>`],
['p_epargne.jpg',Wd('Épargne')],
['p_budget.jpg',Wd('Budget')],
['p_or.jpg',Wd('Or')],
['p_crypto.jpg',Wd('Crypto')],
['p_eco.jpg',Wd('Économie')],
['p_euros.jpg',`<div class="a h" data-d="0">Tout ce qui touche<br>à <span class="or">l'argent</span></div>`],
['p_classe.jpg',`<div class="a s" data-d="0.3">Un jour, un constat&nbsp;:</div><div class="gap2"></div><div class="a h" data-d="2.5">Personne ne nous explique comment gérer <span class="or">notre argent</span></div><div class="gap"></div><div class="a m" data-d="5.5">Alors on apprend sur le tas…</div>`],
['p_carnet.jpg',`<div class="a h" data-d="0.2">Trade Invest,<br><span class="or">c'est sa réponse</span></div><div class="gap"></div><div class="a m" data-d="2.0">Simple. Sans jargon.<br>Avec de vrais chiffres.</div>`],
['p_livre.jpg',`<div class="a m" data-d="0.1">Tu débutes&nbsp;?</div><div class="gap2"></div><div class="a h" data-d="1.8">Un <span class="or">guide gratuit</span><br>pour poser les bases</div>`],
['p_formation.jpg',`<div class="a m" data-d="0.1">Tu veux aller plus loin&nbsp;?</div><div class="gap2"></div><div class="a h" data-d="2.0">Sa formation<br><span class="or">Trade Invest Academy</span></div>`],
['p_tel.jpg',`<div class="a h" data-d="0">Tout est en<br><span class="or">description</span></div><div class="gap"></div><div class="a m" data-d="1.5">Abonne-toi,<br>on avance ensemble</div>`]];
if(H.length!==T.length-1) throw 'len';
module.exports={name:'yt_p00_presentation',engine:'engine4light.html',cover:2.6,scenes:H.map(([bg,html],i)=>({dur:+(T[i+1]-T[i]).toFixed(2),bg:'bg/'+bg,html}))};
