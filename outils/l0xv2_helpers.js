// Helpers communs vidéos longues style documentaire
const LT=(t,d=0.3,sm)=>`<div class="a lt${sm?' sm':''}" data-d="${d}">${t}</div>`;
const LTS=(arr)=>arr.map(([t,d])=>`<div class="a lt sm" data-d="${d}">${t}</div><div class="gap2"></div>`).join('');
const BIG=(t,d=0.2)=>`<div class="a big p" data-d="${d}">${t}</div>`;
const M=(t,d=0.2)=>`<div class="a m" data-d="${d}">${t}</div>`;
const H=(t,d=0.2)=>`<div class="a h" data-d="${d}">${t}</div>`;
const XS=(t,d=0.5)=>`<div class="a xs" data-d="${d}">${t}</div>`;
const PILL=(t,d=0)=>`<div class="a pill" data-d="${d}">${t}</div><div class="gap2"></div>`;
const G='<div class="gap2"></div>';
const CNT=(f,t,suf,d)=>`<div class="a big" data-d="${d}" data-from="${f}" data-to="${t}" data-cd="${d}" data-cdur="1.6" data-suf="${suf}">${f}</div>`;
const COLS=(arr,mw=360)=>`<div class="row">`+arr.map(([k,v,d,hi])=>`<div class="a col${hi?' hi':''}" data-d="${d}" style="min-width:${mw}px"><div class="k">${k}</div><div class="v"${mw<340?' style="font-size:62px"':''}>${v}</div></div>`).join('')+`</div>`;
const AXEL=`<div class="row" style="align-items:center;gap:70px"><img class="a" data-d="0.1" src="bg/axel_portrait.jpg" style="height:560px;border-radius:28px;box-shadow:0 20px 60px rgba(0,0,0,.5)"><div style="text-align:left">${H('Moi c’est <span class="or">Axel</span>',0.4)}${G}${M('Trade Invest',0.9)}${G}${XS('l’argent, simplement · avec des vrais chiffres',1.8)}</div></div>`;
