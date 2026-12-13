const {chromium}=require('playwright');const {spawn}=require('child_process');
(async()=>{
 const cfg=require('./'+process.argv[2]);const fps=30;
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
 await p.goto('file://'+__dirname+'/'+(cfg.engine||'engine5doc169.html'));
 const total=await p.evaluate(c=>setup(c),{scenes:cfg.scenes});
 await p.evaluate(()=>document.fonts.ready);await p.evaluate(async()=>{const urls=[...new Set([...document.querySelectorAll('.ph')].map(e=>e.style.backgroundImage.slice(5,-2)))];window.__k=[];await Promise.all(urls.map(u=>{const i=new Image();i.src=u;window.__k.push(i);return i.decode().catch(()=>{})}));});
 const n=Math.round(total*fps);
 const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p',`long_${cfg.name}.mp4`],{stdio:['pipe','inherit','inherit']});
 for(let i=0;i<n;i++){await p.evaluate(t=>render(t),i/fps);const buf=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if(i%900==0)console.log(i,'/',n);}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));
 await b.close();console.log('DONE',cfg.name,total.toFixed(1)+'s',n,'frames');
})();
