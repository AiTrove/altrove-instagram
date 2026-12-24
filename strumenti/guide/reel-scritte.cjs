const fs=require('fs');const {chromium}=require('playwright');const b=f=>fs.readFileSync(f).toString('base64');
const ff=(n,f,w)=>`@font-face{font-family:${n};font-weight:${w};src:url(data:font/woff2;base64,${b(f)})}`;

const S=[{n:'The route',t:'Peru in<br>10 nights'},{i:0,n:'2 nights',t:'Lima'},{i:1,n:'2 nights',t:'Arequipa'},{i:2,n:'2 nights',t:'Sacred<br>Valley'},{i:3,n:'1 night',t:'Machu<br>Picchu'},{i:4,n:'3 nights',t:'Cusco'},{i:5,n:'Low first, high last',t:'Save this<br>route'}];
const css=ff('Fr','fraunces-latin-600-normal.woff2',600)+ff('Ma','manrope-latin-800-normal.woff2',800)+ff('Un','unbounded-latin-600-normal.woff2',600)+`*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;position:relative;color:#FBF8F3;font:800 40px Ma;background:linear-gradient(180deg,rgba(10,16,15,.42),rgba(10,16,15,.10) 28%,rgba(10,16,15,0) 42%,rgba(10,16,15,.52) 68%,rgba(10,16,15,.42))}
.c{position:absolute;left:80px;top:300px}.c h1{font:600 190px/.95 Fr;letter-spacing:-5px}.c div{font-size:52px;margin-bottom:14px}
.p{position:absolute;left:80px;right:150px;bottom:560px}.p h1{font:600 150px/.96 Fr;letter-spacing:-4px}.n{display:inline-block;background:#FFC94D;color:#1F1B18;font-size:44px;padding:14px 28px;border-radius:14px;margin-bottom:26px}
.r{position:absolute;left:80px;width:850px;bottom:430px;display:flex;gap:14px}.r i{flex:1;height:12px;border-radius:6px;background:rgba(251,248,243,.38)}.r i.d{background:#FFC94D}
.l{position:absolute;left:80px;top:200px;font:600 46px Un}.l i{display:inline-block;width:14px;height:14px;border-radius:7px;background:#FFC94D;margin-left:6px}`;
(async()=>{const br=await chromium.launch();const pg=await br.newPage({viewport:{width:1080,height:1920}});
for(let k=0;k<S.length;k++){const s=S[k];const n=[2,2,2,1,3];let q=[];n.forEach((m,i)=>{for(let j=0;j<m;j++)q.push(i<=(s.i??-1))});
await pg.setContent(`<style>${css}</style><body><div class=l>altrove<i></i></div>`+(s.c?`<div class=c><div>${s.o}</div><h1>${s.t}</h1></div>`:`<div class=p><div class=n>${s.n}</div><h1>${s.t}</h1></div>`)+`<div class=r>${q.map(d=>`<i class="${d?'d':''}"></i>`).join('')}</div>`);
await pg.evaluate(()=>document.fonts.ready);await pg.screenshot({path:`rperu/o${k}.png`,omitBackground:true});}await br.close()})();
