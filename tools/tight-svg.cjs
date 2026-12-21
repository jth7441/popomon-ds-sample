// SVG의 실제 그림 영역에 맞게 viewBox를 줄입니다. node tight-svg.cjs file.svg [pad]
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const f=process.argv[2];const pad=+(process.argv[3]||0);const s=fs.readFileSync(f,'utf8');
const b=await chromium.launch();const p=await b.newPage();await p.setContent(s);
const bb=await p.evaluate(()=>{const g=document.querySelector('svg');const r=[...g.children].filter(c=>c.tagName!=='defs').map(c=>c.getBBox());
 let x=1e9,y=1e9,X=-1e9,Y=-1e9;for(const q of r){x=Math.min(x,q.x);y=Math.min(y,q.y);X=Math.max(X,q.x+q.width);Y=Math.max(Y,q.y+q.height)}return [x,y,X-x,Y-y]});
await b.close();
const [x,y,w,h]=bb.map(v=>Math.round(v*100)/100);const W=Math.ceil(w+2*pad),H=Math.ceil(h+2*pad);
const out=s.replace(/width="[\d.]+" height="[\d.]+" viewBox="[^"]+"/,`width="${W}" height="${H}" viewBox="${x-pad} ${y-pad} ${W} ${H}"`);
fs.writeFileSync(f,out);console.log(f,bb)})();
