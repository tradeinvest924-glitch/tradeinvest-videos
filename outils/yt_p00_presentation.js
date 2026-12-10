const W=(t,d)=>`<span class="a" data-d="${d}" style="display:inline-block;margin:0 10px">${t}</span>`;
const T=[0,3.1,11.6,20.4,26.2,29.7,33.8,41.3];
const H=[
['v13_sablier.jpg',`<div class="a h" data-d="0">Qui est derrière<br><span class="or">Trade Invest</span>&nbsp;?</div><div class="gap"></div><div class="a m" data-d="2.0">C'est Axel.</div>`],
['v10_chart.jpg',`<div class="a h" data-d="0.6">La finance,<br><span class="or">sa passion</span></div><div class="gap"></div><div class="m" style="line-height:1.6">${W('épargne',3.5)}${W('budget',4.2)}${W('or',4.8)}${W('crypto',5.4)}${W('économie',5.8)}</div>`],
['v13_chambre.jpg',`<div class="a s" data-d="0.3">Un jour, un constat&nbsp;:</div><div class="gap2"></div><div class="a h" data-d="2.5">Personne ne nous explique comment gérer <span class="or">notre argent</span></div><div class="gap"></div><div class="a m" data-d="5.5">Alors on apprend sur le tas…</div>`],
['l1_6.jpg',`<div class="a h" data-d="0.2">Trade Invest,<br><span class="or">c'est sa réponse</span></div><div class="gap"></div><div class="a m" data-d="2.0">Simple. Sans jargon.<br>Avec de vrais chiffres.</div>`],
['l1_7.jpg',`<div class="a m" data-d="0.1">Tu débutes&nbsp;?</div><div class="gap2"></div><div class="a h" data-d="1.8">Un <span class="or">guide gratuit</span><br>pour poser les bases</div>`],
['v07_4.jpg',`<div class="a m" data-d="0.1">Tu veux aller plus loin&nbsp;?</div><div class="gap2"></div><div class="a h" data-d="2.0">Sa formation<br><span class="or">Trade Invest Academy</span></div>`],
['l1_3.jpg',`<div class="a h" data-d="0">Tout est en<br><span class="or">description</span></div><div class="gap"></div><div class="a m" data-d="1.5">Abonne-toi,<br>on avance ensemble</div><div class="gap"></div><div class="a xs" data-d="4.2">Ceci n'est pas un conseil financier.<br>Investir comporte un risque de perte en capital.</div>`]];
module.exports={name:'yt_p00_presentation',engine:'engine4light.html',cover:2.6,scenes:H.map(([bg,html],i)=>({dur:+(T[i+1]-T[i]).toFixed(2),bg:'bg/'+bg,html}))};
