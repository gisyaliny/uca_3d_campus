// Shared architectural roof planes and repeated facade materials for the portable Atlas.
class CampusAppearance {
  static async load() {
    const assets=window.CAMPUS_ASSETS;
    async function json(path) {
      if(assets) return assets[path];
      const response=await fetch(path);
      if(!response.ok) throw Error("Missing "+path);
      return response.json();
    }
    async function image(path) {
      const img=new Image();
      img.src=assets ? assets[path] : path;
      await img.decode();return img;
    }
    const root='campus-data/';
    const [roofs,styles,trees,wall,entrance,entranceImage,wingImage]=await Promise.all([
      json(root+'architectural-roofs.json'),json(root+'facades/styles.json'),
      json('landscape-data/trees.json'),image(root+'torreyson-wall.jpg'),
      json('walk-data/old-main-entrance.json').catch(()=>null),image('walk-data/old-main-entrance.jpg').catch(()=>null),
      image('walk-data/old-main-wing.jpg').catch(()=>null)]);
    const facades={};
    await Promise.all(Object.entries(styles.styles).map(async ([key,spec])=>{
      facades[key]={...spec,image:await image(root+'facades/'+spec.file)};
    }));
    facades.library={width_m:3,height_m:7.8,color:'#945f49',label:'Library entrance photograph, repeated bay',image:wall};
    const app=new CampusAppearance();
    Object.assign(app,{buildings:roofs.buildings,palette:roofs.palette,styles,facades,trees:trees.trees,entrance,entranceImage,wingImage});
    return app;
  }

  attach(scene) {
    const ctx=scene.ctx;
    for(const facade of Object.values(this.facades)) facade.pattern=ctx.createPattern(facade.image,'repeat');
    for(const f of scene.features) {
      const data=this.buildings[f.record.id];
      if(!data)continue;
      const vertices=data.vertices.map(v=>[...scene.local(v),v[2]]);
      const facade=this.facades[data.slug==='torreyson'?'library':this.styles.uses[f.record.use] || 'unknown'];
      const walls=[];
      for(let i=0;i<data.wallTriangles.length;i+=2){
        const [a0,b0,b1]=data.wallTriangles[i],a1=data.wallTriangles[i+1][2];
        walls.push([a1,b1,vertices[a0][2],vertices[b0][2]]);
      }
      const color=this.palette[data.finish],rgb=[1,3,5].map(k=>parseInt(color.slice(k,k+2),16));
      const triangles=data.roofTriangles,shades=triangles.map(([i,j,k])=>{
        const [a,b,c]=[vertices[i],vertices[j],vertices[k]],dx=b[0]-a[0],dy=b[1]-a[1],ex=c[0]-a[0],ey=c[1]-a[1];
        const nz=dx*ey-dy*ex;
        if(Math.abs(nz)<1e-5)return color;
        const dz=b[2]-a[2],ez=c[2]-a[2],sx=(dz*ey-ez*dy)/nz,sy=(dx*ez-ex*dz)/nz;
        const light=1+Math.max(-.13,Math.min(.10,.12*(sy-sx)));
        return 'rgb('+rgb.map(v=>Math.round(v*light)).join(',')+')';
      });
      f.model={data,vertices,walls,triangles,shades,color,facade,displayHeight:data.display_height_m};
      if(this.entranceImage && f.record.id===this.entrance?.id){
        const spec=this.entrance;
        const surface=(edge,lo,hi,img,flip=false)=>({edge:edge.map(p=>scene.local(p)),lo,hi,img,flip,
          pattern:img ? ctx.createPattern(img,'no-repeat') : null});
        f.model.eastFace=[surface(spec.edge,0,spec.bottom_m,null),
          surface(spec.edge,spec.bottom_m,spec.top_m,this.entranceImage)];
        if(this.wingImage)spec.wings.forEach((edge,i)=>f.model.eastFace.push(surface(edge,0,spec.wingTop_m,this.wingImage,i===0)));
      }
    }
    this.crowns=this.trees.map(([lon,lat,height,radius])=>{
      const [x,y]=scene.local([lon,lat]);return {x,y,height,radius,ground:scene.groundAt(x,y)};
    });
    this.sprites=Array.from({length:8},(_,i)=>{
      const sprite=document.createElement('canvas');sprite.width=sprite.height=56;
      const g=sprite.getContext('2d'),hue=90+i*2;
      const color=g.createRadialGradient(18,14,3,30,31,25);
      color.addColorStop(0,'hsl('+hue+' 27% '+(56+i)+'%)');color.addColorStop(.65,'hsl('+hue+' 24% 41%)');color.addColorStop(1,'hsl('+hue+' 22% 31%)');
      g.fillStyle=color;g.beginPath();
      for(let n=0;n<24;n++){
        const a=n*Math.PI/12,r=24+1.15*Math.sin(n*3.83+i);
        const x=28+Math.cos(a)*r,y=28+Math.sin(a)*r;
        if(n)g.lineTo(x,y);else g.moveTo(x,y);
      }
      g.closePath();g.fill();return sprite;
    });
  }

  drawTrees(scene,visible) {
    const order=visible.map(f=>({depth:-f.x*scene.sa+f.y*scene.ca,building:f}));
    const groundOn=scene.layers.has('terrain');
    for(let i=0;i<this.crowns.length;i++){
      const t=this.crowns[i],base=groundOn?t.ground:0;
      const [x,y]=scene.project([t.x,t.y],base+t.height*.65);
      const rx=Math.max(1.2,t.radius*scene.scale),ry=Math.max(1,rx*scene.ct+t.height*.29*scene.st*scene.scale);
      if(x+rx<0||x-rx>scene.w||y+ry<0||y-ry>scene.h)continue;
      order.push({depth:-t.x*scene.sa+t.y*scene.ca,x,y,rx,ry,i,t,base});
    }
    order.sort((a,b)=>b.depth-a.depth);
    for(const item of order) {
      if(item.building){scene.drawBuilding(item.building);continue;}
      const {x,y,rx,ry,i,t,base}=item;
      if(scene.scale>1 && scene.st>.2){
        const ground=scene.project([t.x,t.y],base);
        scene.ctx.fillStyle='#77634d';scene.ctx.fillRect(x-rx*.09,y,Math.max(1,rx*.18),ground[1]-y);
      }
      scene.ctx.drawImage(this.sprites[i%8],x-rx,y-ry,rx*2,ry*2);
    }
  }

  // Map three image pixels to their three projected screen positions.
  fill(ctx,path,pattern,a,b,c,p,q,r) {
    const u=b[0]-a[0],v=b[1]-a[1],s=c[0]-a[0],t=c[1]-a[1],den=u*t-s*v;
    if(Math.abs(den)<.0001)return;
    const dx=q[0]-p[0],dy=q[1]-p[1],ex=r[0]-p[0],ey=r[1]-p[1];
    const m=(dx*t-ex*v)/den,n=(dy*t-ey*v)/den,k=(ex*u-dx*s)/den,l=(ey*u-dy*s)/den;
    pattern.setTransform(new DOMMatrix([m,n,k,l,p[0]-m*a[0]-k*a[1],p[1]-n*a[0]-l*a[1]]));
    ctx.fillStyle=pattern;ctx.fill(path,'evenodd');
  }

  building(scene,f) {
    const {vertices,walls,triangles,shades,color,facade,displayHeight}=f.model;
    const g=scene.ctx,ground=scene.layers.has('terrain')?f.ground:0;
    const detail=scene.scale>.95;
    const parts=[],makePath=(points)=>{
      const p=new Path2D();points.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();return p;
    };
    const top=ground+displayHeight;
    if(detail) {
      const pts=vertices.map(p=>scene.project(p,ground+p[2]));
      const ordered=[];
      const depth=i=>-vertices[i][0]*scene.sa+vertices[i][1]*scene.ca;
      triangles.forEach((tri,index)=>ordered.push({d:tri.reduce((v,i)=>v+depth(i),0)/3,tri,shade:shades[index]}));
      if(scene.st>.01) for(const wall of walls){
        const a=vertices[wall[0]],b=vertices[wall[1]];
        // Only exterior-facing walls are visible. A back wall can otherwise
        // paint over a wide uninterrupted roof when their centroids cross.
        if((b[0]-a[0])*scene.ca+(b[1]-a[1])*scene.sa>0)
          ordered.push({d:(depth(wall[0])+depth(wall[1]))/2,wall});
      }
      if(f.model.eastFace && scene.layers.has('facades') && scene.st>.01 && scene.sa>.03)
        for(const panel of f.model.eastFace){
          const [a,b]=panel.edge;
          const d=-(a[0]+b[0])/2*scene.sa+(a[1]+b[1])/2*scene.ca;
          ordered.push({d:d-.12,panel});
        }
      ordered.sort((a,b)=>b.d-a.d);
      const hit=new Path2D();
      for(const {wall,tri,panel,shade} of ordered){
        if(panel){
          const [a,b]=panel.edge, lo=ground+panel.lo, hi=ground+panel.hi;
          const p=scene.project(a,hi),q=scene.project(b,hi),r=scene.project(a,lo);
          const path=makePath([p,q,scene.project(b,lo),r]);
          if(panel.img){
            const left=panel.flip?panel.img.width:0,right=panel.img.width-left;
            this.fill(g,path,panel.pattern,[left,0],[right,0],[left,panel.img.height],p,q,r);
          }else{g.fillStyle='#928e88';g.fill(path);}
          hit.addPath(path);
        } else if(tri) {
          const [a,b,c]=tri;const path=makePath([pts[a],pts[b],pts[c]]);
          // Same-color subpixel overlap closes antialiasing gaps between adjacent planes.
          g.fillStyle=shade;g.fill(path);g.strokeStyle=shade;g.lineWidth=.65;g.stroke(path);
          hit.addPath(path);
        } else {
          const [a,b,z0,z1]=wall,A=vertices[a],B=vertices[b];
          const p=scene.project(A,ground+z0),q=scene.project(B,ground+z1),dx=B[0]-A[0],dy=B[1]-A[1];
          const path=makePath([p,q,pts[b],pts[a]]);g.fillStyle=scene.layers.has('facades')?facade.color:'#beb7aa';g.fill(path);
          const len=Math.hypot(dx,dy),height=A[2]-z0;
          if(!scene.moving && len>.02 && height>.02 && scene.layers.has('facades')){
            const sx=facade.image.width/facade.width_m,sy=facade.image.height/facade.height_m;
            this.fill(g,path,facade.pattern,[0,-z0*sy],[len*sx,-z1*sy],[0,-A[2]*sy],p,q,pts[a]);
            g.fillStyle='rgba(43,35,38,'+(.07+.14*Math.abs(dx/len))+')';g.fill(path);
          }
          hit.addPath(path);
        }
      }
      parts.push(hit);
    } else {
      for(const [index,poly] of f.polygons.entries()){
        if(scene.st>.01){
          const w=new Path2D();
          for(const e of f.walls[index])if(e.nx*scene.ca+e.ny*scene.sa>0)
            w.addPath(makePath([scene.project(e.a,ground),scene.project(e.b,ground),scene.project(e.b,top),scene.project(e.a,top)]));
          g.fillStyle=scene.layers.has('facades')?facade.color:'#beb7aa';g.fill(w);parts.push(w);
        }
        const path=scene.pathAt(poly,top);g.fillStyle=color;g.fill(path,'evenodd');
        parts.push(path);
      }
    }
    if(scene.hovered===f.record.id && scene.selected!==f.record.id){
      g.strokeStyle='#bf7816';g.lineWidth=2;
      for(const poly of f.polygons)g.stroke(scene.pathAt(poly,top));
    }
    scene.hits.push({id:f.record.id,paths:parts});
  }
}
