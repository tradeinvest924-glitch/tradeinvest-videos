const {tag}=require('./kit');
module.exports={name:'v02_recession2',engine:'engine3bg.html',cover:0.5,scenes:[
{dur:4.19,bg:'bg/v02_1.jpg',html:`${tag('ACTU ÉCO')}
<div class="a p h" data-d="0" style="font-size:96px">La France</div>
<div class="a p h or" data-d="0" style="font-size:96px">en récession</div>
<div class="a m" data-d="2.3">Explication en 30 secondes.</div>`},
{dur:7.49,bg:'bg/v02_2.jpg',html:`
<div class="a pill" data-d="0">PIB · 3<sup>e</sup> TRIMESTRE</div><div class="gap"></div>
<div class="a p h or" data-d="0.1" style="font-size:190px;line-height:1.05;font-weight:800">−0,2&nbsp;%</div>
<div class="a m" data-d="4.3">après un 2<sup>e</sup> trimestre<br>déjà légèrement négatif</div>
<div class="a xs" data-d="0.6">Source&nbsp;: Insee, 27/11/2026</div>`},
{dur:3.89,bg:'bg/v02_3.jpg',html:`
<div class="a h" data-d="0"><span class="gold">2 trimestres</span><br>de baisse d'affilée</div><div class="gap"></div>
<div class="a pill" data-d="1.6" style="font-size:44px">= RÉCESSION TECHNIQUE</div>`},
{dur:7.59,bg:'bg/v02_4.jpg',html:`
<div class="a pill" data-d="0">EN CAUSE</div><div class="gap"></div>
<div class="a m" data-d="0.8">Exportations</div>
<div class="a p h or" data-d="0.9" style="font-size:150px;line-height:1.05;font-weight:800">−1,6&nbsp;%</div><div class="gap2"></div>
<div class="a m" data-d="3.7">Investissement des entreprises</div>
<div class="a p h or" data-d="3.8" style="font-size:150px;line-height:1.05;font-weight:800">−0,9&nbsp;%</div>`},
{dur:3.69,bg:'bg/v02_5.jpg',html:`
<div class="a pill" data-d="0">POINT POSITIF</div><div class="gap"></div>
<div class="a h" data-d="0.2">La consommation<br>des ménages<br><span class="gold">progresse encore</span></div>`},
{dur:3.89,bg:'bg/v02_6.jpg',html:`
<div class="a pill" data-d="0">LE BON RÉFLEXE</div><div class="gap"></div>
<div class="a h" data-d="0.2">Une <span class="gold">épargne<br>de précaution</span><br>solide</div>`},
{dur:4.2,bg:'bg/v02_7.jpg',html:`
<div class="a pill" data-d="0">E-BOOK GRATUIT</div><div class="gap"></div>
<div class="a m" data-d="0.1">Écris en commentaire</div><div class="a p h or" data-d="0.4" style="font-size:110px">EBOOK</div><div class="gap"></div>
<div class="a xs" data-d="0.5">Ceci n'est pas un conseil financier.</div>`}
]};
