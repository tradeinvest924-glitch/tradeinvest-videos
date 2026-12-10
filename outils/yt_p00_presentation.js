const B='font-size:190px;line-height:1;font-weight:700';
const C=(t,d)=>`<span class="a pill" data-d="${d}" style="margin:8px">${t}</span>`;
const T=[0,2.3,10.9,20.1,25.6,29.7,34.6,44.4];
const H=[
['v13_sablier.jpg',`<div class="a h" data-d="0">Qui se cache<br>derrière<br><span class="or">Trade Invest</span>&nbsp;?</div>`],
['v10_chart.jpg',`<div class="a p or" data-d="0.3" style="${B}">Axel</div><div class="gap"></div><div class="a m" data-d="2.4">Passionné de finance</div><div class="gap"></div><div style="display:flex;flex-wrap:wrap;justify-content:center;width:860px">${C('Épargne',4.7)}${C('Budget',5.5)}${C('Bourse',6.1)}${C('Or',6.7)}${C('Crypto',7.1)}${C('Économie',7.7)}</div>`],
['v13_chambre.jpg',`<div class="a h" data-d="0">Personne ne nous apprend à gérer <span class="or">notre argent</span></div><div class="gap"></div><div class="a m" data-d="4.3">Trade Invest :<br><b>la finance simplement</b></div><div class="gap"></div><div class="a s" data-d="7.2">sans jargon · chiffres concrets</div>`],
['l1_6.jpg',`<div class="a pill" data-d="0">CHAQUE SEMAINE</div><div class="gap"></div><div class="a m" data-d="1.4"><span class="or"><b>Shorts</b></span><br>les bons réflexes</div><div class="gap"></div><div class="a m" data-d="3.4"><span class="or"><b>Vidéo longue</b></span><br>le fond des choses</div>`],
['l1_7.jpg',`<div class="a pill" data-d="0">GUIDE GRATUIT</div><div class="gap"></div><div class="a h" data-d="0.8">Des bases <span class="or">solides</span> avec ton argent</div>`],
['v07_4.jpg',`<div class="a pill" data-d="0">FORMATION</div><div class="gap"></div><div class="a h" data-d="1.0">Trade Invest<br><span class="or">Academy</span></div><div class="gap"></div><div class="a m" data-d="3.8">+ de 2&nbsp;000 élèves</div>`],
['l1_3.jpg',`<div class="a h" data-d="0">Liens en<br><span class="or">description</span></div><div class="gap"></div><div class="a pill" data-d="1.6">ABONNE-TOI</div><div class="gap"></div><div class="a xs" data-d="5.3">Ceci n'est pas un conseil financier.<br>Investir comporte un risque de perte en capital.</div>`]];
module.exports={name:'yt_p00_presentation',engine:'engine4light.html',cover:1.6,scenes:H.map(([bg,html],i)=>({dur:+(T[i+1]-T[i]).toFixed(2),bg:'bg/'+bg,html}))};
