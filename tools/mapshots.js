/* Renders the picture of each free play map shown on the Maps cards, using the game's own renderer.
   Run from the repo root:  node tools/mapshots.js            (every map)
                            node tools/mapshots.js "Skyline"   (just the maps named)
   Needs Playwright with Chromium (npm i playwright && npx playwright install chromium).
   Writes maps/<name>.jpg; a new map then needs pic:'maps/<name>.jpg' in its MAPS entry.
   Set THREE_JS=/path/to/three.min.js to load three.js from disk instead of the CDN. */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const ROOT=path.resolve(__dirname,'..'),OUT=path.join(ROOT,'maps');
/* camera per map: fit = share of the map's width in frame, el = height above it, side = sideways offset, ty = look point up or down (m).
   maps not listed use DEF */
const DEF={fit:.85,el:.4,side:.15,ty:0};
const SHOTS={'Rooftops':{fit:.85,el:.45,side:.12,ty:0},'Crane yard':{fit:.8,el:.32,side:.18,ty:1},'Skyline':{fit:.95,el:.38,side:.1,ty:3},'Back alley':{fit:.8,el:.35,side:.16,ty:1}};
const only=process.argv.slice(2);
(async()=>{fs.mkdirSync(OUT,{recursive:true});
 const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:640,height:400}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 if(process.env.THREE_JS)await p.route('**/three.min.js',r=>r.fulfill({path:process.env.THREE_JS,contentType:'application/javascript'}));
 await p.route('**/fonts.googleapis.com/**',r=>r.abort());
 await p.goto('file://'+path.join(ROOT,'index.html'));await p.waitForFunction(()=>window.__g&&window.__g.MAPS);await p.waitForTimeout(800);
 const names=await p.evaluate(()=>window.__g.MAPS.map(m=>m.n));
 for(let i=0;i<names.length;i++){const name=names[i];if(only.length&&!only.includes(name))continue;
  await p.evaluate(i=>{const g=window.__g;g.S.seenFree=1;g.startFree(i,0)},i);await p.waitForTimeout(1200);
  const url=await p.evaluate(([i,v])=>{const g=window.__g,m=g.MAPS[i],bs=m.b.filter(b=>b.k!=='ground');
   const x0=Math.min(...bs.map(b=>b.x0)),x1=Math.max(...bs.map(b=>b.x1)),yT=Math.max(...bs.map(b=>b.top)),yB=m.ground?0:Math.min(...bs.map(b=>b.top));
   const cx=(x0+x1)/2,cy=(yT+yB)/2+v.ty,c=g.cam,hf=Math.atan(Math.tan(c.fov*Math.PI/360)*c.aspect),d=(x1-x0)*v.fit/2/Math.tan(hf)+4;
   c.position.set(cx-d*v.side,cy+d*v.el,d);c.lookAt(cx,cy,0);c.updateProjectionMatrix();g.render();
   return document.querySelector('#stage canvas').toDataURL('image/jpeg',.82)},[i,Object.assign({},DEF,SHOTS[name]||{})]);
  const file=path.join(OUT,name.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.jpg');fs.writeFileSync(file,Buffer.from(url.split(',')[1],'base64'));
  console.log(path.relative(ROOT,file),Math.round(fs.statSync(file).size/1024)+' KB')}
 if(errs.length)console.log('page errors:',errs);await b.close()})();
