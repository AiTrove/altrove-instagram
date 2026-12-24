const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const D=JSON.parse(fs.readFileSync('slides.json'));const solo=process.argv[2];
const b=f=>fs.readFileSync(f).toString('base64');
const ff=(n,f,w,s='normal')=>`@font-face{font-family:${n};font-weight:${w};font-style:${s};src:url(data:font/woff2;base64,${b(f)})}`;
const css=ff('Fr','fraunces-latin-600-normal.woff2',600)+ff('Ma','manrope-latin-600-normal.woff2',600)+ff('Ma','manrope-latin-800-normal.woff2',800)+ff('Un','unbounded-latin-600-normal.woff2',600)+`
*{margin:0;box-sizing:border-box}body{width:1080px;height:1350px;position:relative;overflow:hidden;font-family:Ma;color:#FBF8F3;background:#00796B}
.f{position:absolute;inset:0;background-size:cover}
.v{position:absolute;inset:0}
.c .v{background:linear-gradient(180deg,rgba(10,16,15,.62) 0%,rgba(10,16,15,.30) 38%,rgba(10,16,15,0) 60%,rgba(10,16,15,.55) 84%,rgba(10,16,15,.78) 100%)}
.p .v{background:linear-gradient(180deg,rgba(10,16,15,.0) 45%,rgba(10,16,15,.55) 68%,rgba(10,16,15,.84) 100%)}
.top{position:absolute;left:80px;right:80px;top:104px}
.over{font:800 46px Ma;margin-bottom:10px}
.c h1{font:600 180px/0.94 Fr;letter-spacing:-5px;text-wrap:balance}
.c .s{position:absolute;left:80px;right:80px;bottom:92px;font:800 42px/1.25 Ma}
.bot{position:absolute;left:80px;right:80px;bottom:92px}
.n{display:inline-block;background:#FFC94D;color:#1F1B18;font:800 34px Ma;padding:12px 24px;border-radius:12px;margin-bottom:26px}
.p h1{font:600 104px/0.98 Fr;letter-spacing:-2.5px;text-wrap:balance;margin-bottom:22px}
.p .s{font:600 42px/1.32 Ma;text-wrap:pretty}
.e{background:#00796B}.e h1{position:absolute;left:80px;right:80px;top:150px;font:600 128px/1 Fr;letter-spacing:-3px;text-wrap:balance}
.e .s{position:absolute;left:80px;right:80px;top:640px;font:600 46px/1.35 Ma}
.e .l{position:absolute;left:80px;bottom:150px;font:600 58px Un}.e .l i{display:inline-block;width:18px;height:18px;border-radius:9px;background:#FFC94D;margin-left:8px}
.e .m{position:absolute;left:80px;right:80px;bottom:84px;font:600 34px Ma;color:#DCEFEC}`;
(async()=>{const br=await chromium.launch();const pg=await br.newPage({viewport:{width:1080,height:1350}});const prob=[];
for(const [dir,sl] of Object.entries(D)){if(solo&&!dir.includes(solo))continue;fs.mkdirSync('out/'+path.dirname(dir),{recursive:true});
 for(let i=0;i<sl.length;i++){const s=sl[i];const fo='foto/'+s.foto+'.jpg';const ok=fs.existsSync(fo);if(s.foto&&!ok)prob.push('manca '+s.foto);
  const bg=s.foto?`<div class=f style="background-position:${s.pos||'50% 50%'};background-image:${ok?`url(data:image/jpeg;base64,${b(fo)})`:'linear-gradient(160deg,#7fb6c9,#e8d3b0 60%,#8a7a5c)'}"></div><div class=v></div>`:'';
  const h=s.k=='cover'?`<body class=c>${bg}<div class=top><div class=over>${s.over}</div><h1 style="${s.fs?`font-size:${s.fs}px`:''}">${s.t}</h1></div><div class=s>${s.s}</div>`:
   s.k=='stop'?`<body class=p>${bg}<div class=bot><div class=n>${s.n}</div><h1>${s.t}</h1><div class=s>${s.s}</div></div>`:
   `<body class=e><h1>${s.t}</h1><div class=s>${s.s}</div><div class=l>altrove<i></i></div><div class=m>Coming soon · @aitrove.travel</div>`;
  await pg.setContent(`<meta charset=utf8><style>${css}</style>${h}`);await pg.evaluate(()=>document.fonts.ready);
  const o=await pg.evaluate(()=>[...document.querySelectorAll('h1,.s,.n,.over')].filter(e=>{const r=e.getBoundingClientRect();return e.scrollWidth>e.clientWidth+2||r.right>1010||r.top<60||r.bottom>1290}).map(e=>e.textContent));if(o.length)prob.push(dir+' '+(i+1)+': '+o);
  await pg.screenshot({path:`out/${dir}-${i+1}.jpg`,type:'jpeg',quality:92});}}
await br.close();console.log(prob.length?prob.join('\n'):'nessun problema')})();
