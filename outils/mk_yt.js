const fs=require('fs');
const CTA=`
<div class="a pill" data-d="0">GUIDE GRATUIT</div><div class="gap"></div>
<div class="a h" data-d="0.3">Lien en<br><span class="or">description</span></div><div class="gap"></div>
<div class="a m" data-d="2.6">Abonne-toi pour la suite</div><div class="gap"></div>
<div class="a xs" data-d="0.5">Ceci n'est pas un conseil financier.</div>`;
const jobs=[['v07_habitudes','yt_s1_habitudes',[6.2,5.9,4.5,5.9,5.1]],
 ['v14_503020','yt_s2_503020',[6.6,4.8,5.5,6.2,3.5,5.1]],
 ['v13_interets','yt_s3_interets',[2.8,2.2,4.1,2.6,3.5,2.8,3.9,4.7]]];
for(const [src,dst,durs] of jobs){
  const m=require('./'+src);
  if(m.scenes.length!==durs.length) throw dst+' scenes '+m.scenes.length;
  const scenes=m.scenes.map((s,i)=>({...s,dur:durs[i]}));
  scenes[scenes.length-1].html=CTA;
  const out={...m,name:dst,scenes};
  fs.writeFileSync(dst+'.js','module.exports='+JSON.stringify(out,null,1)+';\n');
  console.log(dst,durs.reduce((a,b)=>a+b,0).toFixed(1));
}
