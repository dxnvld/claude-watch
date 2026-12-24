// node render.js cuadroIni cuadroFin salida.mp4  -> canvas determinista -> JPEG 0.96 -> x264
const {chromium}=require('playwright'),{spawn}=require('child_process');(async()=>{const[,,a,b,out]=process.argv;
const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r','60','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-threads','2','-preset','fast','-crf','17','-g','60','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-r','60',out],{stdio:['pipe','inherit','inherit']});
const br=await chromium.launch(),p=await br.newPage();let err=0;p.on('pageerror',e=>{console.error(e.message);err=1});await p.goto('file://'+__dirname+'/src/index.html');await p.waitForFunction(()=>window.ready);await p.evaluate(()=>window.ready);
for(let i=+a;i<+b;i++){const d=await p.evaluate(i=>{draw(i/60);return C.toDataURL('image/jpeg',.96)},i);if(!ff.stdin.write(Buffer.from(d.slice(23),'base64')))await new Promise(r=>ff.stdin.once('drain',r))}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await br.close();process.exit(err)})()
