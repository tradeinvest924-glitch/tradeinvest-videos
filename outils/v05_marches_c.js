const {tag}=require('./kit');
const BIG='font-size:170px;line-height:1.05;font-weight:800';
module.exports={name:'v05_marches_c',engine:'engine4dark.html',cover:0.5,scenes:[
{dur:2.0,bg:'bg/v05_tel.jpg',html:`${tag('BOURSE')}
<div class="a p h" data-d="0" style="font-size:100px">Pourquoi<br>les marchés</div>
<div class="a p h or" data-d="0.7" style="font-size:100px">baissent ?</div>`},
{dur:6.9,bg:'bg/v05_wallst.jpg',html:`
<div class="a pill" data-d="0">MI-NOVEMBRE · EN 1 SEMAINE</div><div class="gap"></div>
<div class="a m" data-d="0.9">CAC 40</div>
<div class="a p h or" data-d="2.1" style="${BIG}">−5&nbsp;%</div><div class="gap2"></div>
<div class="a m" data-d="4.2">Nasdaq</div>
<div class="a p h or" data-d="5.0" style="${BIG}">−8&nbsp;%</div>`},
{dur:3.6,bg:'bg/v05_cables.jpg',html:`
<div class="a pill" data-d="0">RAISON N°1</div><div class="gap"></div>
<div class="a h" data-d="1.2">Le doute sur<br><span class="gold">l'intelligence<br>artificielle</span></div>`},
{dur:5.0,bg:'bg/v05_serveurs.jpg',html:`
<div class="a h" data-d="0.4">Des <span class="gold">milliards</span><br>dépensés</div><div class="gap"></div>
<div class="a p h or" data-d="2.4" style="font-size:110px">Ça va<br>rapporter ?</div>`},
{dur:4.3,bg:'bg/v05_tel.jpg',html:`
<div class="a pill" data-d="0">NVIDIA</div><div class="gap"></div>
<div class="a p h or" data-d="1.3" style="${BIG}">≈ −40&nbsp;%</div>
<div class="a m" data-d="2.0">sous son sommet d'octobre</div>`},
{dur:7.2,bg:'bg/v05_drapeaux.jpg',html:`
<div class="a pill" data-d="0">RAISON N°2</div><div class="gap"></div>
<div class="a p h or" data-d="0.9" style="font-size:120px">Les taux</div><div class="gap"></div>
<div class="a h" data-d="2.1">Hausse de la <span class="gold">Fed</span><br>attendue en décembre</div><div class="gap"></div>
<div class="a m" data-d="4.6">→ ça pèse sur les actions</div>`},
{dur:4.5,bg:'bg/v05_ecrans.jpg',html:`
<div class="a pill" data-d="0">LA SEMAINE DERNIÈRE</div><div class="gap"></div>
<div class="a h" data-d="0.8">Les marchés<br><span class="gold">ont rebondi</span></div><div class="gap"></div>
<div class="a m" data-d="2.2">mais rien ne dit<br>que la baisse est finie</div>`},
{dur:4.8,bg:'bg/v05_sommet.jpg',html:`
<div class="a pill" data-d="0">RETIENS ÇA</div><div class="gap"></div>
<div class="a m" data-d="1.1">Sur le long terme,</div>
<div class="a h" data-d="2.7">les baisses<br><span class="gold">font partie du jeu</span></div>`},
{dur:4.7,bg:'bg/v05_aube.jpg',html:`
<div class="a pill" data-d="0">E-BOOK GRATUIT</div><div class="gap"></div>
<div class="a m" data-d="0.1">Écris en commentaire</div><div class="a p h or" data-d="0.6" style="font-size:110px">EBOOK</div><div class="gap"></div>
<div class="a xs" data-d="0.5">Ceci n'est pas un conseil financier.</div>`}
]};
