const {tag}=require('./kit');
const BIG='font-size:150px;line-height:1.05;font-weight:800';
module.exports={name:'wb_buffett',engine:'engine4dark.html',cover:0.8,scenes:[
{dur:3.3,bg:'bg/wb_1.jpg',html:`
<div class="a p h" data-d="0" style="font-size:110px">Warren Buffett</div>
<div class="a p h or" data-d="0" style="font-size:96px">1930 – 2026</div><div class="gap"></div>
<div class="a pill" data-d="1.2">MORT À 96 ANS</div>`},
{dur:2.6,bg:'bg/wb_2.jpg',html:`
<div class="a m" data-d="0">Sa 1<sup>re</sup> action ?</div>
<div class="a p h or" data-d="1.4" style="${BIG}">à 11 ans</div>`},
{dur:5.7,bg:'bg/wb_3.jpg',html:`
<div class="a p h or" data-d="0.1" style="${BIG}">1965</div>
<div class="a h" data-d="1.6">il prend le contrôle<br>de <span class="gold">Berkshire Hathaway</span></div><div class="gap"></div>
<div class="a m" data-d="3.6">une usine textile<br>en difficulté</div>`},
{dur:3.0,bg:'bg/v05_wallst.jpg',html:`
<div class="a m" data-d="0">Il en fait un géant de</div>
<div class="a p h or" data-d="1.2" style="${BIG}">≈ 1 000</div>
<div class="a h" data-d="1.2">milliards de dollars</div>`},
{dur:5.8,bg:'bg/wb_5.jpg',html:`
<div class="a pill" data-d="0">SA MÉTHODE</div><div class="gap"></div>
<div class="a h" data-d="1.2">De <span class="gold">bonnes entreprises</span></div>
<div class="a h" data-d="2.5">à un <span class="gold">prix raisonnable</span></div><div class="gap"></div>
<div class="a p h or" data-d="4.0" style="font-size:84px">gardées<br>des années</div>`},
{dur:4.0,bg:'bg/wb_6.jpg',html:`
<div class="a pill" data-d="0">CE QU'IL NOUS LAISSE</div><div class="gap"></div>
<div class="a h" data-d="1.4">La <span class="or">patience</span><br>bat la précipitation</div>`},
{dur:3.7,bg:'bg/wb_1.jpg',html:`
<div class="a pill" data-d="0">RÈGLE N°1</div><div class="gap"></div>
<div class="a p h or" data-d="1.6" style="font-size:104px">Ne jamais<br>perdre d'argent</div>`},
{dur:4.9,bg:'bg/wb_6.jpg',html:`
<div class="a pill" data-d="0">E-BOOK GRATUIT</div><div class="gap"></div>
<div class="a m" data-d="0.1">Écris en commentaire</div><div class="a p h or" data-d="0.6" style="font-size:110px">EBOOK</div><div class="gap"></div>
<div class="a xs" data-d="0.5">Ceci n'est pas un conseil financier.</div>`}
]};
