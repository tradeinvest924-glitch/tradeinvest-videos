const {tag}=require('./kit');
const BIG='font-size:170px;line-height:1.05;font-weight:800';
module.exports={name:'v06_decembre',engine:'engine4dark.html',cover:0.5,scenes:[
{dur:3.2,bg:'bg/v06_1.jpg',html:`${tag('DÉCEMBRE 2026')}
<div class="a p h" data-d="0" style="font-size:104px">Ton argent<br>en décembre</div>
<div class="a p h or" data-d="1.2" style="font-size:88px">3 changements</div>`},
{dur:5.7,bg:'bg/v06_2.jpg',html:`
<div class="a pill" data-d="0">1 · LE SMIC</div><div class="gap"></div>
<div class="a p h or" data-d="1.5" style="${BIG}">+1,6&nbsp;%</div>
<div class="a h" data-d="3.2">≈ 1&nbsp;502&nbsp;€ net<br><span class="gold">par mois</span></div>`},
{dur:6.1,bg:'bg/v06_3.jpg',html:`
<div class="a pill" data-d="0">2 · LE GAZ</div><div class="gap"></div>
<div class="a p h or" data-d="2.4" style="${BIG}">+5,8&nbsp;%</div>
<div class="a h" data-d="3.6">4<sup>e</sup> hausse d'affilée<br><span class="gold">et un record</span></div>`},
{dur:5.5,bg:'bg/v06_4.jpg',html:`
<div class="a m" data-d="0">Chauffage au gaz,<br>offre indexée&nbsp;:</div>
<div class="a p h or" data-d="3.1" style="${BIG}">≈ +16&nbsp;€</div>
<div class="a m" data-d="3.6">sur ta facture de décembre</div>`},
{dur:6.0,bg:'bg/v05_drapeaux.jpg',html:`
<div class="a pill" data-d="0">3 · LES TAUX</div><div class="gap"></div>
<div class="a h" data-d="1.0">La <span class="gold">Fed</span> devrait<br>remonter ses taux</div>
<div class="a p h or" data-d="2.5" style="font-size:110px">8-9 déc.</div>
<div class="a m" data-d="3.9">→ les marchés risquent<br>de bouger fort</div>`},
{dur:5.0,bg:'bg/v06_6.jpg',html:`
<div class="a pill" data-d="0">MON CONSEIL</div><div class="gap"></div>
<div class="a h" data-d="0.9">Fais le point<br>sur ton <span class="gold">budget</span></div><div class="gap"></div>
<div class="a h" data-d="2.7">Compare ton<br><span class="or">contrat de gaz</span></div>`},
{dur:4.6,bg:'bg/v06_7.jpg',html:`
<div class="a pill" data-d="0">E-BOOK GRATUIT</div><div class="gap"></div>
<div class="a m" data-d="0.1">Écris en commentaire</div><div class="a p h or" data-d="0.6" style="font-size:110px">EBOOK</div><div class="gap"></div>
<div class="a xs" data-d="0.5">Ceci n'est pas un conseil financier.</div>`}
]};
