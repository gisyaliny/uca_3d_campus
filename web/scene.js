/* Campus-local orthographic projection. Coordinates and elevations are in metres. */
class CampusScene {
  constructor(canvas, callbacks) {
    this.canvas = canvas;
    // A CPU-backed opaque canvas avoids software WebGL replay on classroom laptops.
    this.ctx = canvas.getContext('2d', {alpha:false, willReadFrequently:true});
    this.canvas.style.willChange='transform';
    this.callbacks = callbacks;
    this.layers = new Set(['road', 'path', 'parking', 'green', 'water', 'labels', 'boundary', 'terrain','trees','facades','signs']);
    this.features = [];
    this.context = [];
    this.aoi = [];
    this.hits = [];
    this.animation = 0;
    this.groundRevision = 0;
    this.visible = null;
    this.basemap = 'map';
    this.guideLandmarks=new Set(['UCA-064A2FAB','UCA-5719F8C2','UCA-01AB91D8','UCA-F169D2CF','UCA-ABCA284A','UCA-764BF050']);
    this.detailAerial = new AtlasAerial(this);
    this.camera = {x: 0, y: 0, angle: -.26, tilt: .72, zoom: 1};
    this.pointers = new Map();
    this.bindInput();
    new ResizeObserver(() => this.resize()).observe(canvas);
  }
  resize() {
    const rect = this.canvas.getBoundingClientRect();
    this.w = rect.width; this.h = rect.height;
    this.setResolution();
    this.drawSoon();
    if(this.pendingFly && this.w>0 && this.h>0){
      const id=this.pendingFly;this.pendingFly=null;this.fly(id);
    }
  }
  setResolution() {
    // Keep interaction responsive on software graphics, then restore crisp native labels.
    const dpr=this.moving ? Math.min(1,Math.min(devicePixelRatio || 1,2)*.66) : Math.min(devicePixelRatio || 1,2);
    const width=Math.round(this.w*dpr),height=Math.round(this.h*dpr);
    if(this.canvas.width!==width || this.canvas.height!==height){
      this.canvas.width=width;this.canvas.height=height;
    }
    this.ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  load(records, aoi, context, terrain) {
    const positions = [];
    function collect(coords) {
      if (typeof coords?.[0] === 'number') positions.push(coords);
      else if (Array.isArray(coords)) coords.forEach(collect);
    }
    for (const record of records) collect(record.geometry.coordinates);
    if (!positions.length) return;
    const bounds = positions.reduce((b, p) => [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])], [Infinity, Infinity, -Infinity, -Infinity]);
    this.lon = (bounds[0] + bounds[2]) / 2;
    this.lat = (bounds[1] + bounds[3]) / 2;
    this.mx = 111320 * Math.cos(this.lat * Math.PI / 180);
    this.my = 111132;
    this.terrain = terrain?.elevations_m?.length === terrain?.cols * terrain?.rows && terrain.cols > 1 && terrain.rows > 1 ? terrain : null;
    const heights = this.terrain?.elevations_m.filter(Number.isFinite).sort((a,b) => a-b);
    this.baseZ = heights?.length ? heights[Math.floor(heights.length / 2)] : 0;
    this.terrainBands = this.buildTerrain();
    this.features = records.map(record => {
      const polygons = this.polygonCoords(record.geometry).map(poly => poly.map(ring => ring.map(p => this.local(p))));
      const b = [Infinity, Infinity, -Infinity, -Infinity];
      for (const polygon of polygons) for (const [x,y] of polygon[0]) {
        b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y);
        b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y);
      }
      const x = (b[0]+b[2])/2, y = (b[1]+b[3])/2;
      const ground = this.terrain?.interpolation==='NW-SE triangles' ? this.groundAt(x,y) :
        Number.isFinite(record.ground_m) && this.terrain ? record.ground_m-this.baseZ : this.groundAt(x,y);
      // Ring orientation determines which façades face the camera; interior rings enclose courtyards.
      const walls=polygons.map(poly=>poly.flatMap((ring,index)=>{
        let area=0;
        for(let i=1;i<ring.length;i++)area+=ring[i-1][0]*ring[i][1]-ring[i][0]*ring[i-1][1];
        const sign=Math.sign(area)*(index ? -1 : 1),edges=[];
        for(let i=1;i<ring.length;i++){
          const a=ring[i-1],b=ring[i],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);
          if(len)edges.push({a,b,nx:dx*sign,ny:dy*sign,shade:Math.round(3*Math.abs(dx*.88+dy*.47)/len)});
        }
        return edges;
      }));
      return {record, polygons, walls, x, y, ground, width:b[2]-b[0], length:b[3]-b[1]};
    });
    const packGround = (ring) => ring.map(p => {const [x,y]=this.local(p);return [x,y,this.groundAt(x,y)];});
    this.aoi = (aoi?.features || (aoi?.geometry ? [aoi] : aoi?.type ? [{geometry:aoi}] : [])).flatMap(f=>this.polygonCoords(f.geometry).map(poly=>poly.map(packGround)));
    this.context = (context?.features || []).map(f=>{
      const g=f.geometry || {}, isLine=/LineString$/.test(g.type);
      const rings=isLine ? (g.type==='LineString' ? [g.coordinates] : g.coordinates) : this.polygonCoords(g).flat();
      const kind=String(f.properties?.kind || '').toLowerCase();
      return {kind, isLine, rings:(rings || []).map(packGround), name:f.properties?.name, subtype:f.properties?.subtype};
    }).filter(f=>f.rings.length);
    this.contextGroups=new Map();
    for(const item of this.context){
      const style=item.kind==='road' && item.isLine ? (item.subtype==='service' ? 'service' : ['primary','secondary','tertiary'].includes(item.subtype) ? 'major' : 'street') : item.subtype==='pitch'?'field':item.kind;
      const key=item.kind+'-'+style+'-'+item.isLine;
      if(!this.contextGroups.has(key))this.contextGroups.set(key,{kind:item.kind,style,isLine:item.isLine,rings:[]});
      this.contextGroups.get(key).rings.push(...item.rings);
    }
    this.bounds = [this.local(bounds.slice(0,2)),this.local(bounds.slice(2,4))];
    const ext=[...this.bounds[0],...this.bounds[1]];
    for(const group of this.contextGroups.values())for(const ring of group.rings)for(const [x,y] of ring){
      ext[0]=Math.min(ext[0],x);ext[1]=Math.min(ext[1],y);ext[2]=Math.max(ext[2],x);ext[3]=Math.max(ext[3],y);
    }
    if(this.terrain){
      const [[west,south],[east,north]]=[this.local([this.terrain.west,this.terrain.south]),this.local([this.terrain.east,this.terrain.north])];
      ext[0]=Math.min(ext[0],west);ext[1]=Math.min(ext[1],south);ext[2]=Math.max(ext[2],east);ext[3]=Math.max(ext[3],north);
    }
    this.mapExtent=ext;
    this.mapTexture=null;
    this.home();
    const core=this.local([-92.45765,35.0789]);
    Object.assign(this.camera,{x:core[0],y:core[1],zoom:1.72});
  }
  polygonCoords(g) {return g?.type==='Polygon' ? [g.coordinates] : g?.type==='MultiPolygon' ? g.coordinates : [];}
  local(p) {return [(p[0]-this.lon)*this.mx, (p[1]-this.lat)*this.my];}
  groundAt(x,y) {
    const t=this.terrain;
    if (!t) return 0;
    const lon=x/this.mx+this.lon, lat=y/this.my+this.lat;
    const col=Math.max(0,Math.min(t.cols-1,(lon-t.west)/(t.east-t.west)*(t.cols-1)));
    const row=Math.max(0,Math.min(t.rows-1,(t.north-lat)/(t.north-t.south)*(t.rows-1)));
    if(t.interpolation==='NW-SE triangles'){
      const c=Math.min(t.cols-2,Math.floor(col)),r=Math.min(t.rows-2,Math.floor(row));
      const a=col-c,b=row-r,k=r*t.cols+c,z=t.elevations_m;
      return (a>=b ? z[k]*(1-a)+z[k+1]*(a-b)+z[k+t.cols+1]*b :
        z[k]*(1-b)+z[k+t.cols]*(b-a)+z[k+t.cols+1]*a)-this.baseZ;
    }
    const c=Math.floor(col),r=Math.floor(row),fx=col-c,fy=row-r;
    let sum=0, weights=0;
    for (const [dx,dy,w] of [[0,0,(1-fx)*(1-fy)],[1,0,fx*(1-fy)],[0,1,(1-fx)*fy],[1,1,fx*fy]]) {
      const z=t.elevations_m[Math.min(t.rows-1,r+dy)*t.cols+Math.min(t.cols-1,c+dx)];
      if (Number.isFinite(z)) {sum+=z*w;weights+=w;}
    }
    return weights ? sum/weights-this.baseZ : 0;
  }
  buildTerrain() {
    const t=this.terrain, bands=new Map();
    if (!t) return bands;
    const [left,bottom]=this.local([t.west,t.south]),[right,top]=this.local([t.east,t.north]);
    const cols=Math.min(44,t.cols-1), rows=Math.min(55,t.rows-1), dx=(right-left)/cols,dy=(top-bottom)/rows;
    for(let r=0;r<rows;r++) for(let c=0;c<cols;c++) {
      const x=left+c*dx,y=bottom+r*dy;
      const points=[[x,y],[x+dx,y],[x+dx,y+dy],[x,y+dy]].map(([a,b])=>[a,b,this.groundAt(a,b)]);
      const gradient=(points[1][2]-points[0][2])/dx-(points[3][2]-points[0][2])/dy;
      const tint=Math.round(Math.max(-4,Math.min(4,gradient*28))/2)*2;
      const color='rgb('+[222+tint,226+tint,207+tint].join(',')+')';
      if(!bands.has(color))bands.set(color,[]);
      bands.get(color).push(points);
    }
    return bands;
  }
  home() {
    if (!this.bounds) return;
    this.animation++;
    Object.assign(this.camera,{x:0,y:0,angle:-.26,tilt:.72,zoom:1});
    if(this.basemap==='guide')Object.assign(this.camera,{angle:0,tilt:0});
    this.drawSoon();
  }
  baseScale() {
    if (!this.bounds) return 1;
    const [a,b]=this.bounds, dx=b[0]-a[0], dy=b[1]-a[1];
    return Math.min(this.w/(dx*.97+dy*.26+60),this.h/(dx*.26+dy*.97+60)/.76)*.89;
  }
  updateProjection() {
    this.scale=this.baseScale()*this.camera.zoom;
    this.ca=Math.cos(this.camera.angle); this.sa=Math.sin(this.camera.angle);
    this.ct=Math.cos(this.camera.tilt); this.st=Math.sin(this.camera.tilt);
  }
  project(p,z=0) {
    const x=p[0]-this.camera.x,y=p[1]-this.camera.y;
    return [this.w*.5+(x*this.ca+y*this.sa)*this.scale,
      this.h*.49-((-x*this.sa+y*this.ca)*this.ct+z*this.st)*this.scale];
  }
  groundPath(rings, close=true) {
    const path=new Path2D();
    for (const ring of rings) ring.forEach((p,i)=>{
      const [x,y]=this.project(p,this.layers.has('terrain') ? p[2] || 0 : 0);
      if(i===0) path.moveTo(x,y); else path.lineTo(x,y);
      if(close && i===ring.length-1) path.closePath();
    });
    return path;
  }
  pathAt(rings,z,dx=0,dy=0) {
    const path=new Path2D();
    for(const ring of rings) ring.forEach((p,i)=>{
      const [x,y]=this.project([p[0]+dx,p[1]+dy],z);
      if(i===0) path.moveTo(x,y); else path.lineTo(x,y);
      if(i===ring.length-1) path.closePath();
    });
    return path;
  }
  drawSoon() {
    if(this.frame) return;
    this.frame=requestAnimationFrame(()=>{this.frame=0;this.draw();});
  }
  navigating() {
    if(!this.moving){this.moving=true;this.setResolution();}
    clearTimeout(this.movementEnd);
    this.movementEnd=setTimeout(()=>{this.moving=false;this.setResolution();this.drawSoon();},180);
    this.drawSoon();
  }
  setAerial({image,bounds}) {
    const [w,s,e,n]=bounds;
    const [left,top]=this.local([w,n]),[right,bottom]=this.local([e,s]);
    this.aerial={image,left,right,top,bottom,cells:[]};
    const extent=this.mapExtent;
    this.mapExtent=[Math.min(extent[0],left),Math.min(extent[1],bottom),Math.max(extent[2],right),Math.max(extent[3],top)];
    // A coarse piecewise ground plane registers the photo to the same elevation
    // grid as the buildings. Flat tiles are sufficient for the plan view.
    const cols=Math.ceil((right-left)/80),rows=Math.ceil((top-bottom)/80);
    for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
      const u=c/cols,v=r/rows,x=left+u*(right-left),y=top+v*(bottom-top);
      const x1=x+(right-left)/cols,y1=y+(bottom-top)/rows;
      this.aerial.cells.push({sx:u*image.width,sy:v*image.height,sw:image.width/cols,sh:image.height/rows,
        corners:[[x,y],[x1,y],[x,y1]].map(([a,b])=>[a,b,this.groundAt(a,b)])});
    }
    this.groundRevision++;this.mapTexture=null;this.drawSoon();
  }
  drawAerial(layer) {
    const {image,top,left,bottom,right,cells}=layer,g=this.ctx;
    const tile=(p,q,r,sx,sy,sw,sh,pad)=>{
      g.save();g.transform((q[0]-p[0])/sw,(q[1]-p[1])/sw,(r[0]-p[0])/sh,(r[1]-p[1])/sh,p[0],p[1]);
      g.drawImage(image,sx,sy,sw,sh,0,0,sw+pad,sh+pad);g.restore();
    };
    if(!cells || !this.st || !this.layers.has('terrain')) {
      tile(this.project([left,top]),this.project([right,top]),this.project([left,bottom]),0,0,layer.sw || image.width,layer.sh || image.height,0);
    } else for(const cell of cells) {
      const [p,q,r]=cell.corners.map(point=>this.project(point,point[2]));
      const pad=.55/Math.max(this.scale,.1);
      const spanX=Math.abs(q[0]-p[0])+Math.abs(r[0]-p[0]),spanY=Math.abs(q[1]-p[1])+Math.abs(r[1]-p[1]);
      if(p[0]+spanX<0||p[0]-spanX>this.w||p[1]+spanY<0||p[1]-spanY>this.h)continue;
      tile(p,q,r,cell.sx,cell.sy,cell.sw,cell.sh,pad);
    }
  }
  drawGround() {
    const g=this.ctx;
    const guide=this.basemap==='guide';
    if(guide){g.fillStyle='#fffefa';g.fillRect(0,0,this.w,this.h);}
    if(!guide && this.layers.has('terrain')) for(const [color,rings] of this.terrainBands) {
      const path=this.groundPath(rings); g.fillStyle=color;g.strokeStyle=color;
      g.lineWidth=.8;g.fill(path);g.stroke(path);
    }
    if(this.layers.has('boundary')) for(const poly of this.aoi) {
      const path=this.groundPath(poly);g.fillStyle='rgba(255,252,238,.17)';g.fill(path,'evenodd');
      g.strokeStyle='#95899b';g.setLineDash([4,5]);g.lineWidth=1;g.stroke(path);g.setLineDash([]);
    }
    const fill=guide?{green:'#e0ebd7',water:'#acd4e2',parking:'#f6f6f1',road:'#adb6bd',path:'#e4dfd5'}:
      {green:'#bfd0ac',water:'#a7cad0',parking:'#dbd7d5',road:'#fffdfa',path:'#f8f5e9'};
    if(guide && !this.parkingHatch){
      const tile=document.createElement('canvas');tile.width=tile.height=7;
      const ink=tile.getContext('2d');ink.strokeStyle='#c7cbca';ink.lineWidth=.8;
      ink.beginPath();ink.moveTo(0,7);ink.lineTo(7,0);ink.stroke();
      this.parkingHatch=g.createPattern(tile,'repeat');
    }
    for(const kind of ['green','water','parking','road','path']) {
      if(!this.layers.has(kind)) continue;
      for(const item of this.contextGroups.values()) {
        if(item.kind!==kind) continue;
        const path=this.groundPath(item.rings,!item.isLine);
        if(item.isLine) {
          const service=item.style==='service';
          const meters=kind==='path' ? 1.8 : service ? 3.3 : item.style==='major' ? 9 : 6;
          const w=Math.max(.65,Math.min(30,meters*this.scale));
          g.lineWidth=w+(service || kind==='path' ? .65 : 1.3);g.strokeStyle=kind==='path'?'#c7bea9':service?'#c4c0b6':'#b5b2a8';g.stroke(path);
          g.lineWidth=w;g.strokeStyle=service?(guide?'#d2d6d6':'#f1eee6'):fill[kind];g.stroke(path);
        } else {
          g.fillStyle=guide && item.style==='field'?'#79b96e':fill[kind];g.fill(path);
          if(guide && kind==='parking'){g.fillStyle=this.parkingHatch;g.fill(path);}
          g.strokeStyle='#918f803d';g.lineWidth=.7;g.stroke(path);
        }
      }
    }
    // Draw only within the survey footprint. The model stays visible outside it.
    if(this.aerial && this.basemap==='aerial') {
      this.drawAerial(this.aerial);
      if(!this.moving)this.detailAerial.draw();
    }
  }
  fastGround() {
    const key=this.basemap+'-'+[...this.layers].sort().join(',');
    if(this.mapTexture?.key!==key){
      const [x0,y0,x1,y1]=this.mapExtent,pad=45,spanX=x1-x0+2*pad,spanY=y1-y0+2*pad;
      const res=Math.min(1.35,2100/Math.max(spanX,spanY)),bitmap=document.createElement('canvas');
      bitmap.width=Math.ceil(spanX*res);bitmap.height=Math.ceil(spanY*res);
      // Reuse the same layer styles and controls for the cached north-up navigation image.
      const atlas=Object.create(this),cx=(x0+x1)/2,cy=(y0+y1)/2;
      Object.assign(atlas,{ctx:bitmap.getContext('2d',{alpha:false,willReadFrequently:true}),w:bitmap.width,h:bitmap.height,
        camera:{x:cx,y:cy,zoom:1},ca:1,sa:0,ct:1,st:0,scale:res});
      atlas.ctx.fillStyle='#eeede5';atlas.ctx.fillRect(0,0,atlas.w,atlas.h);atlas.ctx.lineJoin='round';atlas.ctx.lineCap='round';
      atlas.drawGround();
      this.mapTexture={bitmap,key,res,left:cx-atlas.w*.5/res,top:cy+atlas.h*.49/res};
    }
    const {bitmap,res,left,top}=this.mapTexture,k=this.scale/res,g=this.ctx;
    // Local ground slope keeps the moving raster registered; the settled frame uses actual vertex elevations.
    const {x,y}=this.camera,elevation=this.layers.has('terrain') ? this.groundAt(x,y) : 0;
    let slopeX=0,slopeY=0;
    if(this.layers.has('terrain')){
      slopeX=(this.groundAt(x+80,y)-this.groundAt(x-80,y))/160;
      slopeY=(this.groundAt(x,y+80)-this.groundAt(x,y-80))/160;
    }
    const z=elevation+(left-x)*slopeX+(top-y)*slopeY;
    const origin=this.project([left,top],z);
    this.drawGrid();
    g.save();
    g.transform(k*this.ca,k*(this.sa*this.ct-slopeX*this.st),-k*this.sa,k*(this.ca*this.ct+slopeY*this.st),...origin);
    g.drawImage(bitmap,0,0);g.restore();
  }
  settledGround() {
    // Filtering and highlighting buildings do not change any ground pixels.
    const c=this.camera,{width,height}=this.canvas;
    const key=[this.groundRevision,this.basemap,...this.layers,c.x,c.y,c.zoom,c.tilt,c.angle,width,height,this.w,this.h].join('|');
    const bitmap=this.groundBitmap ??= document.createElement('canvas');
    if(this.groundKey===key){
      this.ctx.save();this.ctx.setTransform(1,0,0,1,0,0);
      this.ctx.drawImage(bitmap,0,0);this.ctx.restore();return;
    }
    this.drawGround();
    if(bitmap.width!==width)bitmap.width=width;
    if(bitmap.height!==height)bitmap.height=height;
    bitmap.getContext('2d',{alpha:false,willReadFrequently:true}).drawImage(this.canvas,0,0);
    this.groundKey=key;
  }
  draw() {
    if(!this.w || !this.h) return;
    this.updateProjection();
    const g=this.ctx;
    g.fillStyle='#eeede5';g.fillRect(0,0,Math.ceil(this.w),Math.ceil(this.h));
    if(!this.bounds) return;
    g.lineJoin='round';g.lineCap='round';
    if(this.moving)this.fastGround();else this.settledGround();
    const depth=f=>-f.x*this.sa+f.y*this.ca;
    const filtered=this.visible && this.visible.size<this.features.length;
    if(filtered) {
      g.fillStyle='#c8c3bd';g.strokeStyle='#b4aea6';g.lineWidth=.7;
      for(const f of this.features) if(!this.visible.has(f.record.id) && f.record.id!==this.selected) {
        for(const poly of f.polygons) {
          const footprint=this.pathAt(poly,this.layers.has('terrain')?f.ground:0);
          g.fill(footprint,'evenodd');g.stroke(footprint);
        }
      }
    }
    const ordered=this.features.filter(f=>!this.visible || this.visible.has(f.record.id) || f.record.id===this.selected).sort((a,b)=>depth(b)-depth(a));
    this.hits=[];
    const visible=[],shadows=new Path2D();
    for(const f of ordered) {
      const ground=this.layers.has('terrain') ? f.ground : 0;
      const height=f.record.height_m ?? 6;
      const p=this.project([f.x,f.y],ground),radius=(Math.hypot(f.width,f.length)*.6+height)*this.scale;
      if(p[0]+radius<0 || p[0]-radius>this.w || p[1]+radius<0 || p[1]-radius>this.h) continue;
      visible.push(f);
      if(this.st>.1 && !this.moving) for(const poly of f.polygons) {
        shadows.addPath(this.pathAt(poly,ground,height*.24,-height*.25));
      }
    }
    if(this.st>.1){g.fillStyle='#514b420e';g.fill(shadows);}
    if(this.basemap!=='guide' && this.appearance && this.layers.has('trees'))this.appearance.drawTrees(this,visible);
    else for(const f of visible) this.drawBuilding(f);
    this.drawSelection();
    this.callbacks.drawWalk?.();
    let occupied=[];
    if(this.layers.has('labels')) {
      occupied=this.drawLabels(visible);
      if(this.layers.has('road')) this.drawStreetLabels(occupied);
    }
    if(this.layers.has('signs')) this.drawSigns(visible,occupied);
    const possible=[1,2,5,10,20,50,100,200,500,1000,2000];
    const bar=possible.filter(n=>n*this.scale<Math.min(92,this.w*.16)).pop() || 1;
    this.callbacks.camera(this.camera,bar,bar*this.scale);
  }
  drawGrid() {
    const g=this.ctx,range=Math.max(this.w,this.h)/this.scale/Math.max(this.ct,.3)*1.1;
    const step=this.scale<.2 ? 500 : this.scale>2 ? 50 : 100;
    const x0=Math.floor((this.camera.x-range)/step)*step,y0=Math.floor((this.camera.y-range)/step)*step;
    g.strokeStyle='#8a87731b';g.lineWidth=.65;g.beginPath();
    for(let x=x0;x<this.camera.x+range;x+=step) {g.moveTo(...this.project([x,y0]));g.lineTo(...this.project([x,this.camera.y+range]));}
    for(let y=y0;y<this.camera.y+range;y+=step) {g.moveTo(...this.project([x0,y]));g.lineTo(...this.project([this.camera.x+range,y]));}
    g.stroke();
  }
  drawBuilding(f) {
    if(this.basemap!=='guide' && this.materialView && f.model) {this.appearance.building(this,f);return;}
    const g=this.ctx,r=f.record,selected=this.selected===r.id,hovered=this.hovered===r.id;
    const ground=this.layers.has('terrain') ? f.ground : 0,top=ground+(r.height_m ?? 6);
    const color=this.callbacks.color(r);
    for(const [idx,poly] of f.polygons.entries()) {
      const hitParts=[];
      if(this.st>.01) {
        const shades=new Map();
        for(const edge of f.walls[idx]){
          if(edge.nx*this.ca+edge.ny*this.sa<=0)continue;
          const {a,b}=edge,shade=this.moving ? 2 : edge.shade;
          if(!shades.has(shade))shades.set(shade,new Path2D());
          const path=shades.get(shade);
          const points=[this.project(a,ground),this.project(b,ground),this.project(b,top),this.project(a,top)];
          points.forEach(([x,y],k)=>k ? path.lineTo(x,y) : path.moveTo(x,y));path.closePath();
        }
        for(const [shade,path] of shades) {
          const light=.85-shade*.055;
          g.fillStyle=this.shade(color,light);g.strokeStyle=this.shade(color,light*.92);g.lineWidth=.6;
          g.fill(path);if(!this.moving)g.stroke(path);hitParts.push(path);
        }
      }
      const roof=this.pathAt(poly,top);
      g.fillStyle=color;g.fill(roof,'evenodd');g.strokeStyle=hovered && !selected ? '#412e52' : this.shade(color,.76);
      g.lineWidth=hovered && !selected ? 2 : .85;g.stroke(roof);hitParts.push(roof);
      this.hits.push({id:r.id,paths:hitParts});
    }
  }
  drawSelection() {
    // The selected building is marked by its own model edges (roof outline,
    // visible wall corners and base), drawn after every building so the
    // highlight stays readable when a neighbour stands in front of it.
    const f=this.selected && this.features.find(item=>item.record.id===this.selected);
    if(!f) return;
    const g=this.ctx,ground=this.layers.has('terrain') ? f.ground : 0;
    const top=ground+(this.basemap!=='guide' && this.materialView && f.model ? f.model.displayHeight : (f.record.height_m ?? 6));
    const edges=new Path2D();
    for(const [idx,poly] of f.polygons.entries()) {
      edges.addPath(this.pathAt(poly,top));
      if(this.st<=.01) continue;
      for(const {a,b,nx,ny} of f.walls[idx]) {
        if(nx*this.ca+ny*this.sa<=0) continue;
        const a0=this.project(a,ground),b0=this.project(b,ground);
        edges.moveTo(...a0);edges.lineTo(...b0);
        edges.moveTo(...a0);edges.lineTo(...this.project(a,top));
        edges.moveTo(...b0);edges.lineTo(...this.project(b,top));
      }
    }
    g.save();g.lineJoin='round';g.lineCap='round';
    g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=5.5;
    if(!this.moving){g.shadowColor='rgba(178,140,226,.95)';g.shadowBlur=12;}
    g.stroke(edges);
    g.shadowBlur=0;g.strokeStyle='#6f37b5';g.lineWidth=2.4;g.stroke(edges);
    g.restore();
  }
  shade(hex,multiplier) {
    const n=parseInt(hex.slice(1),16);
    return 'rgb('+[n>>16,(n>>8)&255,n&255].map(c=>Math.round(c*multiplier)).join(',')+')';
  }
  signRadius() {return Math.max(8.5,Math.min(13,6.5+this.camera.zoom*1.5));}
  // What each building is for (runtime/signs.js), on its roof. Those with a name have theirs from drawLabels.
  drawSigns(visible,occupied) {
    const r=this.signRadius(),spots=[];
    for(const f of visible) {
      if(this.signed?.has(f.record.id)) continue;
      const [x,y]=this.project([f.x,f.y],(this.layers.has('terrain') ? f.ground : 0)+(f.record.height_m ?? 6));
      if(x>r && x<this.w-r && y>r && y<this.h-r) spots.push({id:f.record.id,x,y,r,rank:f.record.footprint_area_m2 || 0});
    }
    for(const s of campusSigns.scatter(this.ctx,spots,occupied)) this.signHit(s.id,s.x,s.y,r);
  }
  signHit(id,x,y,r) {const path=new Path2D();path.arc(x,y,r,0,2*Math.PI);this.hits.push({id,paths:[path]});}
  drawLabels(visible) {
    this.signed=new Set();
    const g=this.ctx;
    const priority=/torreyson library|burdick hall|lewis science|old main|main hall|reynolds performance|farris center|est(e|es)s stadium|windgate|college of business|student center|bear stadium|bear village bldg 1$|conway corp.*science/i;
    const occupied=[];
    const guidePin=f=>this.basemap==='guide' && this.guideLandmarks.has(f.record.id);
    const score=f=>f.record.id===this.selected ? 1e10 : (guidePin(f)?1e9:priority.test(f.record.name)?1e8:0)+(f.record.footprint_area_m2 || 0);
    const named=visible.filter(f=>f.record.id===this.selected || (f.record.named && (this.camera.zoom>1.9 || priority.test(f.record.name)))).sort((a,b)=>score(b)-score(a));
    for(const f of named) {
      const selected=f.record.id===this.selected;
      const ground=this.layers.has('terrain') ? f.ground : 0;
      const [x,y]=this.project([f.x,f.y],ground+(f.record.height_m ?? 6));
      let label=f.record.name;
      if(!selected && this.camera.zoom<2.5) {
        if(/bear village bldg 1$/i.test(label))label='Bear Village';
        if(/^Windgate Center for Fine/i.test(label))label='Windgate Center';
      }
      if(label.length>35) label=label.slice(0,33)+'…';
      g.font=(selected?'600 13px':'600 11px')+' "Segoe UI", Arial, sans-serif';
      const pin=guidePin(f),kind=this.layers.has('signs') && campusSigns.typed(f.record.id) && campusSigns.sign(f.record),r=this.signRadius(),labelY=pin?y+9:kind?y+r+9:y;
      const w=g.measureText(label).width,h=15,box=[x-w/2-3,pin?y-23:kind?y-r-1:y-h/2-2,x+w/2+3,labelY+h/2+2];
      if(box[0]<4 || box[2]>this.w-4 || box[1]<38 || box[3]>this.h-34) continue;
      if(occupied.some(b=>box[0]<b[2]+(kind?4:12) && box[2]>b[0]-(kind?4:12) && box[1]<b[3]+(kind?-3:9) && box[3]>b[1]-(kind?-3:9))) continue;
      if(pin){
        const marker=new Path2D();
        marker.moveTo(x,y);marker.bezierCurveTo(x-3,y-5,x-9,y-10,x-9,y-14);
        marker.arc(x,y-14,9,Math.PI,2*Math.PI);marker.bezierCurveTo(x+9,y-10,x+3,y-5,x,y);
        marker.closePath();g.fillStyle='#f6c349';g.fill(marker);
        g.strokeStyle='#765d30';g.lineWidth=.9;g.stroke(marker);
        if(kind)campusSigns.badge(g,kind,x,y-14,8);
        else{g.beginPath();g.arc(x,y-14,4,0,2*Math.PI);g.fillStyle='#56327b';g.fill();}
        this.hits.push({id:f.record.id,paths:[marker]});
      } else if(kind) {campusSigns.badge(g,kind,x,y,r);this.signHit(f.record.id,x,y,r);}
      this.signed.add(f.record.id);
      g.textAlign='center';g.textBaseline='middle';g.lineWidth=3.7;g.strokeStyle='rgba(255,254,248,.95)';g.strokeText(label,x,labelY);g.fillStyle='#42394a';g.fillText(label,x,labelY);
      occupied.push(box);if(occupied.length>=15) break;
    }
    return occupied;
  }
  drawStreetLabels(occupied) {
    const g=this.ctx,seen=new Set(),choices=[];
    const main=/bruce|donaghey|farris|college ave|student lane|dave ward|marian ross|south boulevard/i;
    for(const f of this.context) {
      if(f.kind!=='road' || !f.name || (!main.test(f.name) && this.camera.zoom<2)) continue;
      for(const ring of f.rings) {
        let length=0,best=0,middle=null,angle=0;
        for(let i=1;i<ring.length;i++) {
          const a=this.project(ring[i-1],this.layers.has('terrain')?ring[i-1][2]:0),b=this.project(ring[i],this.layers.has('terrain')?ring[i][2]:0);
          const dx=b[0]-a[0],dy=b[1]-a[1],segment=Math.hypot(dx,dy),x=(a[0]+b[0])/2,y=(a[1]+b[1])/2;
          if(x<48 || x>this.w-50 || y<50 || y>this.h-58) continue;
          length+=segment;
          if(segment>best){best=segment;middle=[x,y];angle=Math.atan2(dy,dx);}
        }
        if(middle && length>45)choices.push({name:f.name,middle,angle,length});
      }
    }
    choices.sort((a,b)=>b.length-a.length);
    g.font='600 11px "Segoe UI", Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';
    for(const {name,middle,angle,length} of choices) {
      if(seen.has(name) || seen.size>5)continue;
      const [x,y]=middle, w=g.measureText(name).width;
      if(length<w*.8)continue;
      const dx=Math.abs(Math.cos(angle))*w/2+7,dy=Math.abs(Math.sin(angle))*w/2+7;
      const box=[x-dx,y-dy,x+dx,y+dy];
      if(occupied.some(b=>box[0]<b[2] && box[2]>b[0] && box[1]<b[3] && box[3]>b[1]))continue;
      occupied.push(box);seen.add(name);
      g.save();g.translate(x,y);g.rotate(Math.abs(angle)>Math.PI/2 ? angle+Math.PI : angle);
      g.strokeStyle='#fff6de';g.lineWidth=3.4;g.strokeText(name,0,0);g.fillStyle='#594629';g.fillText(name,0,0);g.restore();
    }
  }
  pick(x,y) {
    const g=this.ctx;
    // Canvas hit coordinates are in the untransformed backing-store coordinate system.
    g.save();g.setTransform(1,0,0,1,0,0);
    let id=null;
    for(let i=this.hits.length-1;i>=0;i--) {
      if(this.hits[i].paths.some(p=>g.isPointInPath(p,x,y,'evenodd'))) {id=this.hits[i].id;break;}
    }
    g.restore();return id;
  }
  fly(id) {
    const f=this.features.find(item=>item.record.id===id);if(!f) return;
    // A local deep link can resolve its record before the first ResizeObserver callback.
    if(!(this.w>0 && this.h>0))this.resize();
    if(!(this.w>0 && this.h>0)){this.pendingFly=id;return;}
    const start={...this.camera}, t0=performance.now(),token=++this.animation;
    const target=Math.min(9,Math.max(2.7,Math.min(this.w,this.h)/Math.max(f.width,f.length,65)/this.baseScale()*.48));
    const duration=matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 360;
    const move=now=>{
      if(token!==this.animation) return;
      const progress=duration ? Math.min(1,(now-t0)/duration) : 1,k=1-(1-progress)**3;
      this.camera.x=start.x+(f.x-start.x)*k;this.camera.y=start.y+(f.y-start.y)*k;this.camera.zoom=start.zoom+(target-start.zoom)*k;
      this.navigating();if(progress<1) requestAnimationFrame(move);
    };
    requestAnimationFrame(move);
  }
  pan(dx,dy) {
    const u=-dx/this.scale,v=dy/(this.scale*this.ct);
    this.camera.x+=u*this.ca-v*this.sa;this.camera.y+=u*this.sa+v*this.ca;this.navigating();
  }
  zoom(factor,x=this.w*.5,y=this.h*.49) {
    this.animation++;const prev=this.camera.zoom;
    this.camera.zoom=Math.max(.35,Math.min(25,prev*factor));this.updateProjection();
    const ratio=this.camera.zoom/prev;
    this.pan((x-this.w*.5)*(1-ratio),(y-this.h*.49)*(1-ratio));
  }
  rotate(radians) {this.camera.angle+=radians;this.navigating();}
  setTilt(radians) {this.camera.tilt=Math.max(0,Math.min(1.12,radians));this.navigating();}
  stepTilt() {this.setTilt(this.camera.tilt<.2 ? .6 : this.camera.tilt<.83 ? .98 : 0);}
  bindInput() {
    const c=this.canvas;
    const pos=e=>{const b=c.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top];};
    c.addEventListener('contextmenu',e=>e.preventDefault());
    c.addEventListener('pointerdown',e=>{
      if(!this.bounds || e.button===1) return;
      c.focus({preventScroll:true});c.setPointerCapture(e.pointerId);this.animation++;
      const [x,y]=pos(e);this.pointers.set(e.pointerId,{x,y,startX:x,startY:y,orbit:e.shiftKey || e.button===2,moved:false});
      if(this.pointers.size===2) for(const pointer of this.pointers.values()) pointer.moved=true;
      this.callbacks.hover(null);this.hovered=null;
    });
    c.addEventListener('pointermove',e=>{
      const [x,y]=pos(e),p=this.pointers.get(e.pointerId);
      if(!p) {
        if(e.pointerType==='touch') return;
        const id=this.pick(x,y);if(id!==this.hovered){this.hovered=id;this.drawSoon();}
        this.callbacks.hover(id,x,y);c.style.cursor=id?'pointer':'grab';return;
      }
      const dx=x-p.x,dy=y-p.y;
      if(Math.hypot(x-p.startX,y-p.startY)>4) p.moved=true;
      if(this.pointers.size===2) {
        const q=[...this.pointers.values()].find(other=>other!==p);
        const old=Math.hypot(p.x-q.x,p.y-q.y),dist=Math.hypot(x-q.x,y-q.y);
        if(old>5) this.zoom(dist/old,(x+q.x)/2,(y+q.y)/2);
        this.pan(dx/2,dy/2);
      } else if(p.moved && p.orbit) {this.rotate(dx*.008);this.setTilt(this.camera.tilt+dy*.005);}
      else if(p.moved) this.pan(dx,dy);
      p.x=x;p.y=y;
    });
    c.addEventListener('pointerup',e=>{
      const p=this.pointers.get(e.pointerId);this.pointers.delete(e.pointerId);
      if(p && !p.moved && !p.orbit) {const [x,y]=pos(e),id=this.pick(x,y);if(id) this.callbacks.select(id);}
    });
    c.addEventListener('pointercancel',e=>this.pointers.delete(e.pointerId));
    c.addEventListener('pointerleave',()=>{this.hovered=null;this.callbacks.hover(null);this.drawSoon();});
    c.addEventListener('wheel',e=>{if(this.bounds){e.preventDefault();this.zoom(Math.exp(-Math.sign(e.deltaY)*.12),...pos(e));}},{passive:false});
    c.addEventListener('keydown',e=>{
      const actions={ArrowLeft:()=>this.pan(48,0),ArrowRight:()=>this.pan(-48,0),ArrowUp:()=>this.pan(0,48),ArrowDown:()=>this.pan(0,-48),'+':()=>this.zoom(1.25),'=':()=>this.zoom(1.25),'-':()=>this.zoom(.8),q:()=>this.rotate(-.15),e:()=>this.rotate(.15),t:()=>this.stepTilt(),Home:()=>this.home()};
      if(this.bounds && actions[e.key]) {e.preventDefault();actions[e.key]();}
    });
  }
}
