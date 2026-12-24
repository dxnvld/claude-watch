// node cover.js out/cover.png
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.log('ERR',e.stack);process.exitCode=1});await p.goto('file://'+__dirname+'/src/index.html');await p.waitForFunction(()=>window.ready);await p.evaluate(()=>window.ready);
const u=await p.evaluate(()=>{cover();return C.toDataURL('image/png')});fs.writeFileSync(process.argv[2],Buffer.from(u.split(',')[1],'base64'));await b.close()})()
