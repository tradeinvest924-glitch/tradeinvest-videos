const {tag}=require('./kit');
const BIG='font-size:180px;line-height:1.05;font-weight:800';
module.exports={name:'v04_recession_c',engine:'engine4dark.html',cover:0.5,scenes:[
{dur:2.2,bg:'bg/v02_1.jpg',html:`${tag('ACTU ÉCO')}
<div class="a p h" data-d="0" style="font-size:96px">La France</div>
<div class="a p h or" data-d="0.9" style="font-size:96px">en récession</div>`},
{dur:5.9,bg:'bg/v02_2.jpg',html:`
<div class="a pill" data-d="0">PIB · 3<sup>e</sup> TRIMESTRE</div><div class="gap"></div>
<div class="a p h or" data-d="2.1" style="${BIG}">−0,2&nbsp;%</div><div class="gap"></div>
<div class="a h" data-d="4.6">Et ce n'est pas<br><span class="gold">un accident</span></div>
<div class="a xs" data-d="0.4">Source&nbsp;: Insee, 27/11/2026</div>`},
{dur:4.9,bg:'bg/v02_3.jpg',html:`
<div class="a pill" data-d="0">DEPUIS JANVIER</div><div class="gap"></div>
<div class="a h" data-d="1.5">L'économie <span class="gold">recule</span><br>ou <span class="gold">stagne</span></div><div class="gap"></div>
<div class="a m" data-d="3.2">trimestre après trimestre</div>`},
{dur:4.0,bg:'bg/v02_4.jpg',html:`
<div class="a pill" data-d="0">EN CAUSE</div><div class="gap"></div>
<div class="a h" data-d="0.9">Exportations <span class="or">↓</span></div><div class="gap2"></div>
<div class="a h" data-d="1.7">Investissement<br>des entreprises <span class="or">↓</span></div>`},
{dur:3.5,bg:'bg/v04_paris.jpg',html:`
<div class="a pill" data-d="0">CHÔMAGE</div><div class="gap"></div>
<div class="a p h or" data-d="1.9" style="${BIG}">8,2&nbsp;%</div>
<div class="a m" data-d="1.4">et il monte</div>`},
{dur:7.4,bg:'bg/v02_5.jpg',html:`
<div class="a pill" data-d="0">SI RIEN NE CHANGE</div><div class="gap"></div>
<div class="a m" data-d="1.9">Croissance sur l'année</div>
<div class="a p h or" data-d="3.2" style="${BIG}">0,1&nbsp;%</div><div class="gap"></div>
<div class="a h" data-d="5.0">loin de l'objectif<br><span class="gold">du gouvernement</span></div>`},
{dur:3.3,bg:'bg/v02_6.jpg',html:`
<div class="a pill" data-d="0">TON MEILLEUR BOUCLIER</div><div class="gap"></div>
<div class="a h" data-d="1.3">Une <span class="gold">épargne<br>de précaution</span><br>solide</div>`},
{dur:4.8,bg:'bg/v02_7.jpg',html:`
<div class="a pill" data-d="0">E-BOOK GRATUIT</div><div class="gap"></div>
<div class="a m" data-d="0.1">Écris en commentaire</div><div class="a p h or" data-d="0.6" style="font-size:110px">EBOOK</div><div class="gap"></div>
<div class="a xs" data-d="0.5">Ceci n'est pas un conseil financier.</div>`}
]};
