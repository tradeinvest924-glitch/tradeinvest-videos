const {tag}=require('./kit');
module.exports={name:'v03_monaco2',engine:'engine3bgl.html',cover:0.4,scenes:[
{dur:4.4,bg:'bg/mc_1.jpg',html:`${tag('MONACO')}
<div class="a p h" data-d="0" style="font-size:100px">Décembre</div>
<div class="a p h gold" data-d="0" style="font-size:100px">à Monaco</div><div class="gap"></div>
<div class="a m" data-d="3.0">… attention à ton <span class="or">budget</span>.</div>`},
{dur:2.3,bg:'bg/mc_2.jpg',html:`
<div class="a pill" data-d="0">SPÉCIAL FÊTES</div><div class="gap"></div>
<div class="a h" data-d="0.2"><span class="gold">3 règles</span><br>simples</div>`},
{dur:3.7,bg:'bg/mc_3.jpg',html:`
<div class="a p h gold" data-d="0" style="font-size:170px;line-height:1">1</div>
<div class="a h" data-d="0.5">Fixe un <span class="gold">budget total</span><br>avant d'acheter<br>le moindre cadeau</div>`},
{dur:3.5,bg:'bg/mc_port.jpg',html:`
<div class="a p h gold" data-d="0" style="font-size:170px;line-height:1">2</div>
<div class="a h" data-d="0.6">Paie <span class="gold">comptant</span></div>
<div class="a m" data-d="1.6">évite les paiements<br>en plusieurs fois</div>`},
{dur:3.0,bg:'bg/mc_1.jpg',html:`
<div class="a p h gold" data-d="0" style="font-size:170px;line-height:1">3</div>
<div class="a h" data-d="0.6">Ne touche <span class="or">jamais</span><br>à ton <span class="gold">épargne<br>de précaution</span></div>`},
{dur:3.4,bg:'bg/mc_aube.jpg',html:`
<div class="a h" data-d="0">Profite des fêtes…</div><div class="gap"></div>
<div class="a h or" data-d="1.1">sans le regret<br>de janvier.</div>`},
{dur:5.3,bg:'bg/mc_3.jpg',html:`
<div class="a pill" data-d="0">E-BOOK GRATUIT</div><div class="gap"></div>
<div class="a m" data-d="0.1">Écris en commentaire</div>
<div class="a p h or" data-d="0.7" style="font-size:110px">EBOOK</div><div class="gap"></div>
<div class="a" data-d="1.2" style="font-size:32px;color:rgba(244,241,234,.92)">Ceci n'est pas un conseil financier.</div>`}
]};
