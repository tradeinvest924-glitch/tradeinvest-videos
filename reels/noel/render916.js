// node render916.js page.html out.mp4 [t1,t2,... pour captures]
const {chromium}=require('playwright');const {spawn}=require('child_process');
(async()=>{
 const [page,out,snaps]=process.argv.slice(2);const fps=30;
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.goto('file://'+require('path').resolve(page));await p.waitForTimeout(1500);
 await p.evaluate(()=>document.fonts.ready);
 const dur=await p.evaluate(()=>window.DUR);
 if(snaps){for(const t of snaps.split(',')){await p.evaluate(t=>render(t),+t);await p.screenshot({path:`${out}_${t}.jpg`,type:'jpeg',quality:80});}await b.close();return;}
 const n=Math.round(dur*fps);
 const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']});
 for(let i=0;i<n;i++){await p.evaluate(t=>render(t),i/fps);const buf=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('DONE',n);
})();
