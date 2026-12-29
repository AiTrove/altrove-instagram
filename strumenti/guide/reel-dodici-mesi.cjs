const fs=require('fs');const {chromium}=require('playwright');const b=f=>fs.readFileSync(f).toString('base64');
const ff=(n,f,w)=>`@font-face{font-family:${n};font-weight:${w};src:url(data:font/woff2;base64,${b(f)})}`;
const M=[['bokaap','January','Cape Town',.45],['yucatan','February','Yucatán',.62],['HOIAN','March','Hoi An',.72],['kiyomizu','April','Kyoto',.5],['istcover','May','Istanbul',.5],['polignano1','June','Puglia',.5],['mpnebbia','July','Machu Picchu',.5],['essa','August','Essaouira',.5],['lecce1','September','Lecce',.5],['dune','October','The Sahara',.5],['cattedrale','November','Mexico City',.55],['nzcover','December','New Zealand',.62]];
const css=ff('Fr','fraunces-latin-600-normal.woff2',600)+ff('Ma','manrope-latin-800-normal.woff2',800)+ff('Un','unbounded-latin-600-normal.woff2',600)+`*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;position:relative;color:#FBF8F3;font:800 40px Ma;overflow:hidden}
.f{position:absolute;inset:0;background-size:cover}.v{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,16,15,.45),rgba(10,16,15,.12) 30%,rgba(10,16,15,.10) 45%,rgba(10,16,15,.66) 72%,rgba(10,16,15,.5))}
.p{position:absolute;left:80px;right:120px;bottom:560px}.p h1{font:600 168px/.96 Fr;letter-spacing:-4px;text-wrap:balance}.n{display:inline-block;background:#FFC94D;color:#1F1B18;font-size:58px;padding:16px 32px;border-radius:16px;margin-bottom:28px}
.s{font-size:54px;line-height:1.25;margin-top:26px}.l{position:absolute;left:80px;top:200px;font:600 46px Un}.l i{display:inline-block;width:14px;height:14px;border-radius:7px;background:#FFC94D;margin-left:6px}`;
(async()=>{const br=await chromium.launch();const pg=await br.newPage({viewport:{width:1080,height:1920}});
for(const m of M)if(!fs.existsSync('foto/v_'+m[0]+'.jpg'))require('child_process').execSync(`convert grandi/${m[0]}.jpg -resize '1240x2000^' -quality 88 foto/v_${m[0]}.jpg`);
const f=async(n,foto,x,h)=>{await pg.setContent(`<style>${css}</style><body><div class=f style="background-position:${x*100}% 50%;background-image:url(data:image/jpeg;base64,${b('foto/v_'+foto+'.jpg')})"></div><div class=v></div><div class=l>altrove<i></i></div><div class=p>${h}</div>`);await pg.evaluate(()=>document.fonts.ready);await pg.screenshot({path:`r12/${n}.png`})};
await f('a','nzcover',.62,'<div class=n>12 months · 12 places</div><h1>Screenshot this</h1>');
for(let i=0;i<12;i++)await f('m'+i,M[i][0],M[i][3],`<div class=n>${M[i][1]}</div><h1>${M[i][2]}</h1>`);
await f('z','dune',.5,'<div class=n>Your 2027 trip</div><h1>What did you get?</h1><div class=s>The full list is in the caption. Save it.</div>');
await br.close()})();
