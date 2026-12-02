const {tag}=require('./kit');
const BIG='font-size:150px;line-height:1.05;font-weight:800';
module.exports={name:'v08_heures_creuses',engine:'engine4dark.html',cover:0.8,scenes:[
{dur:3.0,bg:'bg/v08_1.jpg',html:`
<div class="a p h" data-d="0" style="font-size:100px">Tes heures creuses</div>
<div class="a p h or" data-d="0" style="font-size:100px">changent</div><div class="gap"></div>
<div class="a pill" data-d="1.4">EN PLEIN APRÈS-MIDI</div>`},
{dur:5.0,bg:'bg/v08_2.jpg',html:`
<div class="a pill" data-d="0">DEPUIS LE 1<sup>er</sup> DÉCEMBRE</div><div class="gap"></div>
<div class="a p h or" data-d="1.1" style="${BIG}">9,3 M</div>
<div class="a h" data-d="2.2">de foyers passent<br><span class="gold">peu à peu</span> aux nouveaux horaires</div>`},
{dur:4.1,bg:'bg/v08_1.jpg',html:`
<div class="a pill" data-d="0">EN HIVER · 8 H CREUSES</div><div class="gap"></div>
<div class="a m" data-d="1.0">le jour, entre</div>
<div class="a p h or" data-d="2.8" style="${BIG}">11 h – 17 h</div>`},
{dur:2.7,bg:'bg/v08_4.jpg',html:`
<div class="a m" data-d="0">et la nuit, entre</div>
<div class="a p h or" data-d="1.1" style="${BIG}">21 h – 7 h</div>`},
{dur:5.2,bg:'bg/v08_5.jpg',html:`
<div class="a pill" data-d="0">TON BON RÉFLEXE</div><div class="gap"></div>
<div class="a h" data-d="1.2">Vérifie tes horaires<br>sur ta <span class="gold">facture</span></div><div class="gap"></div>
<div class="a h" data-d="3.1">Lance tes machines<br><span class="or">en début<br>d'après-midi</span></div>`},
{dur:4.8,bg:'bg/v06_6.jpg',html:`
<div class="a pill" data-d="0">E-BOOK GRATUIT</div><div class="gap"></div>
<div class="a m" data-d="0.1">Écris en commentaire</div><div class="a p h or" data-d="0.6" style="font-size:110px">EBOOK</div><div class="gap"></div>
<div class="a xs" data-d="0.5">Ceci n'est pas un conseil financier.</div>`}
]};
