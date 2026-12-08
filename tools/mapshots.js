/* Renders the picture of each free play map shown on the Maps cards, using the game's own renderer.
   Run from the repo root:  node tools/mapshots.js            (every map)
                            node tools/mapshots.js "City"      (just the maps named)
   Needs Playwright with Chromium (npm i playwright && npx playwright install chromium).
   Writes maps/<name>.jpg; a new map then needs pic:'maps/<name>.jpg' in its MAPS entry.
   A map with day/night variants gets one picture per variant, written to each variant's pic path.
   Set THREE_JS=/path/to/three.min.js to load three.js from disk instead of the CDN. */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const ROOT=path.resolve(__dirname,'..'),OUT=path.join(ROOT,'maps');
/* camera per map: fit = share of the map's width in frame, el = height above it, side = sideways offset, ty = look point up or down (m).
   or cam = exact camera position p and look point l, for indoor maps and the long city. si = the spot the player stands on. maps not listed use DEF */
const DEF={fit:.85,el:.4,side:.15,ty:0};
/* the city's camera is in the frame of the hotel (origin (205,8), its jumps facing north): the pool in front, the building site and the towers behind */
const SHOTS={'City':{si:18,cam:{p:[-34,76,38],l:[2,60,-6]}},
 'Gym':{si:7,cam:{p:[41.5,5.2,13],l:[53,2.2,-3]}},
 /* the beach's camera is in the frame of the spot's part: Kiosk roof is in the promenade, origin (-60,40), facing east */
 'Beach':{si:0,cam:{p:[45,12,-85],l:[-10,8,-35]}},
 /* the streets' camera is in the frame of the main street pavement (origin (250,-88.6), facing west): down the street past the scaffold, hanging off the signal arm */
 'Streets':{si:4,cam:{p:[-8,5.2,9.5],l:[24,4.2,0]}},
 /* the waterpark's camera is in the frame of the Kicker's lane (origin (0,70), facing east): the slide tower, its splash pool, the volcano off behind */
 'Waterpark':{si:5,cam:{p:[-3,15,19],l:[30,2,-16]}},
 /* the temple town's camera is in the frame of the Keep balcony's lane (origin (0,96), facing east): the castle, the festival street, the garden and the stairs up behind */
 'Temple':{si:0,cam:{p:[100,38,40],l:[48,16,-40]}}};
const only=process.argv.slice(2);
(async()=>{fs.mkdirSync(OUT,{recursive:true});
 const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:640,height:400}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 if(process.env.THREE_JS)await p.route('**/three.min.js',r=>r.fulfill({path:process.env.THREE_JS,contentType:'application/javascript'}));
 await p.route('**/fonts.googleapis.com/**',r=>r.abort());
 await p.goto('file://'+path.join(ROOT,'index.html'));await p.waitForFunction(()=>window.__g&&window.__g.MAPS);await p.waitForTimeout(800);
 const maps=await p.evaluate(()=>window.__g.MAPS.map(m=>({n:m.n,vars:m.vars?m.vars.map(v=>v.pic):null,pic:m.pic})));
 for(let i=0;i<maps.length;i++){const m=maps[i];if(only.length&&!only.includes(m.n))continue;const v=Object.assign({},DEF,SHOTS[m.n]||{});
  for(const [k,pic] of (m.vars?m.vars.map((x,k)=>[k,x]):[[-1,m.pic||'maps/'+m.n.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.jpg']])){
   await p.evaluate(([i,k,si])=>{const g=window.__g;g.S.seenFree=1;if(k>=0)g.S.mv[g.MAPS[i].n]=k;g.startFree(i,si||0)},[i,k,v.si]);await p.waitForTimeout(1200);
   const url=await p.evaluate(([i,v])=>{const g=window.__g,m=g.MAPS[i],c=g.cam;
    if(v.cam){c.position.set(...v.cam.p);c.lookAt(...v.cam.l)}
    else{const bs=m.b.filter(b=>b.k!=='ground');
     const x0=Math.min(...bs.map(b=>b.x0)),x1=Math.max(...bs.map(b=>b.x1)),yT=Math.max(...bs.map(b=>b.top)),yB=m.ground?0:Math.min(...bs.map(b=>b.top));
     const cx=(x0+x1)/2,cy=(yT+yB)/2+v.ty,hf=Math.atan(Math.tan(c.fov*Math.PI/360)*c.aspect),d=(x1-x0)*v.fit/2/Math.tan(hf)+4;
     c.position.set(cx-d*v.side,cy+d*v.el,d);c.lookAt(cx,cy,0)}
    c.updateProjectionMatrix();g.render();
    return document.querySelector('#stage canvas').toDataURL('image/jpeg',.82)},[i,v]);
   const file=path.join(ROOT,pic);fs.writeFileSync(file,Buffer.from(url.split(',')[1],'base64'));
   console.log(path.relative(ROOT,file),Math.round(fs.statSync(file).size/1024)+' KB')}}
 if(errs.length)console.log('page errors:',errs);await b.close()})();
