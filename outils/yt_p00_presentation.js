const BW='font-size:150px;line-height:1;font-weight:700';
const T=[0,2.2,5.7,6.8,7.6,8.2,8.7,9.2,10.2,12.6,21.6,28.1,31.5,35.7,40.5];
const Wd=t=>`<div class="a or" data-d="0" style="${BW}">${t}</div>`;
const CARD=(w,d)=>`<div class="a p" data-d="${d}"><img src="bg/axel_portrait.jpg" style="width:${w}px;border-radius:44px;border:8px solid #F6F4EF;box-shadow:0 30px 80px rgba(15,28,63,.35);display:block;margin:0 auto"></div>`;
const AV=d=>`<div class="a p" data-d="${d}"><img src="bg/axel_portrait.jpg" style="width:300px;height:300px;object-fit:cover;object-position:50% 25%;border-radius:50%;border:8px solid #F6F4EF;box-shadow:0 20px 60px rgba(15,28,63,.35);display:block;margin:0 auto"></div>`;
const H=[
['p_dos.jpg',`<div class="a h" data-d="0">Qui est derrière<br><span class="or">Trade Invest</span>&nbsp;?</div>`],
['axel_flou.jpg',`${CARD(600,0)}<div class="gap"></div><div class="a h" data-d="0.3">Moi, c'est <span class="or">Axel</span></div><div class="gap2"></div><div class="a m" data-d="1.4">La finance, c'est ma passion</div>`],
['v10_chart.jpg',`<div class="a h" data-d="0.1">Pas juste<br>la <span class="or">Bourse</span>…</div>`],
['p_epargne.jpg',Wd('Épargne')],
['p_budget.jpg',Wd('Budget')],
['p_or.jpg',Wd('Or')],
['p_crypto.jpg',Wd('Crypto')],
['p_eco.jpg',Wd('Économie')],
['p_euros.jpg',`<div class="a h" data-d="0">Tout ce qui touche<br>à <span class="or">l'argent</span></div>`],
['p_classe.jpg',`<div class="a s" data-d="0.2">Un jour, un constat&nbsp;:</div><div class="gap2"></div><div class="a h" data-d="2.4">Personne ne nous explique comment gérer <span class="or">notre argent</span></div><div class="gap"></div><div class="a m" data-d="5.6">Alors on apprend sur le tas…</div>`],
['p_carnet.jpg',`<div class="a h" data-d="0.1">Trade Invest,<br><span class="or">c'est ma réponse</span></div><div class="gap"></div><div class="a m" data-d="2.2">Simple. Sans jargon.<br>Avec de vrais chiffres.</div>`],
['p_livre.jpg',`<div class="a m" data-d="0.2">Tu débutes&nbsp;?</div><div class="gap2"></div><div class="a h" data-d="1.0">Mon <span class="or">guide gratuit</span><br>pour poser les bases</div>`],
['p_formation.jpg',`<div class="a m" data-d="0.2">Tu veux aller plus loin&nbsp;?</div><div class="gap2"></div><div class="a h" data-d="1.8">Ma formation<br><span class="or">Trade Invest Academy</span></div>`],
['axel_flou.jpg',`${AV(0)}<div class="gap"></div><div class="a h" data-d="0.2">Tout est en<br><span class="or">description</span></div><div class="gap"></div><div class="a pill" data-d="1.6">ABONNE-TOI, ON AVANCE ENSEMBLE</div>`]];
if(H.length!==T.length-1) throw 'len';
module.exports={name:'yt_p00_presentation',engine:'engine4light.html',cover:4.5,scenes:H.map(([bg,html],i)=>({dur:+(T[i+1]-T[i]).toFixed(2),bg:'bg/'+bg,html}))};
