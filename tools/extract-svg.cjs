// 사용: node extract-svg.cjs <source.svg> <jobs.json> <outDir>
// jobs: [{file, selector|gid, rect:[x,y,w,h], mono:bool}]
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{
 const [src,jobsF,out]=process.argv.slice(2);const jobs=JSON.parse(fs.readFileSync(jobsF,'utf8'));
 fs.mkdirSync(out,{recursive:true});
 const b=await chromium.launch();const p=await b.newPage();
 await p.setContent('<!doctype html><body style="margin:0">'+fs.readFileSync(src,'utf8')+'</body>');
 const res=await p.evaluate((jobs)=>{
  const svg=document.querySelector('svg');const r=[];
  const byId=id=>svg.querySelector('[id="'+CSS.escape(id)+'"]');
  for(const j of jobs){
   let el=j.gid?[...svg.querySelectorAll('g')].filter(g=>g.getAttribute('id')===j.gid)[j.nth||0]:null;
   let nodes;
   if(el)nodes=[el];
   else{ // rect 안에 완전히 들어가는 최상위 요소 모으기
     const [x,y,w,h]=j.rect;nodes=[];
     const walk=e=>{for(const c of e.children){if(['defs','clipPath','mask','linearGradient','radialGradient','style'].includes(c.tagName))continue;
       let bb;try{bb=c.getBBox()}catch(_){continue}
       const ctm=c.getCTM&&c.getCTM();let bx=bb.x,by=bb.y;if(ctm){bx=bb.x*ctm.a+ctm.e;by=bb.y*ctm.d+ctm.f}
       const bw=bb.width*(ctm?ctm.a:1),bh=bb.height*(ctm?ctm.d:1);
       const inside=bx>=x-0.5&&by>=y-0.5&&bx+bw<=x+w+0.5&&by+bh<=y+h+0.5;
       const overl=!(bx>x+w||by>y+h||bx+bw<x||by+bh<y);
       if(inside&&(bw>0||bh>0))nodes.push(c);else if(overl&&c.tagName==='g')walk(c)}};
     walk(svg)}
   if(j.exclude){const exl=j.exclude;const ex={has:id=>!!id&&exl.some(x=>id===x||id.startsWith(x+"_"))};const strip=e=>{for(const c of [...e.children]){if(ex.has(c.getAttribute('id')))c.remove();else strip(c)}};nodes=nodes.map(n=>{const c=n.cloneNode(true);if(ex.has(c.getAttribute('id')))return null;strip(c);return c}).filter(Boolean)}
   if(!nodes.length){r.push({file:j.file,err:'notfound'});continue}
   // 참조된 defs 모으기
   const need=new Set();const q=[...nodes];const defs=[];
   while(q.length){const n=q.pop();const html=n.outerHTML;for(const m of html.matchAll(/url\(#([^)]+)\)|href="#([^"]+)"/g)){const id=m[1]||m[2];if(need.has(id))continue;need.add(id);const d=byId(id);if(d){defs.push(d);q.push(d)}}}
   const [x,y,w,h]=j.rect;
   const [x0,y0]=j.rect;
   let body=nodes.map(n=>n.outerHTML).join('');
   let defsHtml=defs.length?'<defs>'+defs.map(d=>d.outerHTML).join('')+'</defs>':'';
   r.push({file:j.file,svg:`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}" fill="none">${defsHtml}${body}</svg>`});
  }
  return r;},jobs);
 let ok=0;
 for(const x of res){if(x.err){console.log('ERR',x.file,x.err);continue}
  const used=new Set([...x.svg.matchAll(/url\(#([^)]+)\)|href="#([^"]+)"/g)].map(m=>m[1]||m[2]));
  let s=x.svg.replace(/ id="([^"]*)"/g,(m,id)=>used.has(id)?m:''); // 다른 곳에서 참조하는 id는 남겨야 그림이 안 깨짐
  // 단색이면 currentColor
  const job=jobs.find(j=>j.file===x.file);
  const i0=s.indexOf('</defs>');const head=i0>=0?s.slice(0,i0):'';let bodyS=i0>=0?s.slice(i0):s;
  const cols=[...new Set([...bodyS.matchAll(/(?:fill|stroke)="(#[0-9A-Fa-f]{3,8}|black|white)"/g)].map(m=>m[1].toUpperCase()))];
  if(job.mono&&cols.length===1){bodyS=bodyS.replace(new RegExp('(fill|stroke)="'+cols[0]+'"','gi'),'$1="currentColor"');s=head+bodyS}
  fs.mkdirSync(path.dirname(path.join(out,x.file)),{recursive:true});fs.writeFileSync(path.join(out,x.file),s);ok++}
 console.log('wrote',ok,'/',jobs.length);await b.close();
})();
