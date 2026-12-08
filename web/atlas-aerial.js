/* The canvas atlas shares the globe's north-up ADOP tile pyramid. */
class AtlasAerial {
  constructor(scene) {
    this.scene=scene; this.base='globe/native-aerial/'; this.tiles=new Map(); this.pending=0;
  }
  async load() {
    const assets=window.CAMPUS_ASSETS, path=this.base+'manifest.json';
    for(const [key,tile] of this.tiles)if(tile.failed)this.tiles.delete(key);
    if(this.info && this.scene.aerial)return;
    const overview=new Image(), preview='campus-data/campus-aerial-preview.jpg';
    overview.src=assets ? assets[preview] : preview;
    const manifest=assets ? assets[path] : fetch(path).then(response=>{
      if(!response.ok)throw Error('Campus survey metadata unavailable');
      return response.json();
    });
    const [info]=await Promise.all([manifest,overview.decode()]);
    if(!info?.levels?.[info.max_level])throw Error('Campus survey detail unavailable');
    this.info=info;
    this.scene.setAerial({image:overview,bounds:info.bounds});
  }
  draw() {
    const s=this.scene;
    const pixelsPerMetre=s.scale*s.canvas.width/s.w;
    if(!this.info || pixelsPerMetre<.8 || s.moving)return;
    // The overview, intermediate tiles and native tiles all come from the
    // same 2023 campus survey. Both delivery formats use native detail.
    const m=this.info, level=pixelsPerMetre<2 ? 2 : m.max_level;
    const layout=m.levels[level], [w,south,e,n]=m.bounds, [tw,ts,te,tn]=m.tiling_bounds;
    const dx=(te-tw)/(m.root_cols*2**level),dy=(tn-ts)/(m.root_rows*2**level);
    const visible=new Set();
    for(let col=0;col<layout.cols;col++)for(let row=0;row<layout.rows;row++){
      const west=w+col*dx,north=n-row*dy,east=Math.min(e,west+dx),bottom=Math.max(south,north-dy);
      const a=s.local([west,north]), b=s.local([east,bottom]);
      const corners=[a,b,[a[0],b[1]],[b[0],a[1]]].map(p=>s.project(p,s.groundAt(...p)));
      if(corners.every(p=>p[0]<-8)||corners.every(p=>p[0]>s.w+8)||corners.every(p=>p[1]<-8)||corners.every(p=>p[1]>s.h+8))continue;
      const key=level+'/'+col+'/'+row+'.jpg';visible.add(key);
      let tile=this.tiles.get(key);
      if(!tile && this.pending<8){
        const image=new Image();
        const cells=[], sw=m.tile_size*(east-west)/dx,sh=m.tile_size*(north-bottom)/dy;
        for(let j=0;j<2;j++)for(let i=0;i<2;i++){
          const positions=[[i,j],[i+1,j],[i,j+1]].map(([x,y])=>{
            const px=a[0]+(b[0]-a[0])*x/2,py=a[1]+(b[1]-a[1])*y/2;
            return [px,py,s.groundAt(px,py)];
          });
          cells.push({sx:i*sw/2,sy:j*sh/2,sw:sw/2,sh:sh/2,corners:positions});
        }
        tile={image,cells,sw,sh,left:a[0],top:a[1],right:b[0],bottom:b[1],ready:false};
        this.tiles.set(key,tile);this.pending++;
        const path=this.base+key;
        image.src=window.CAMPUS_ASSETS ? window.CAMPUS_ASSETS[path] : path;
        image.decode().then(()=>{tile.ready=true;}).catch(()=>{tile.failed=true;}).finally(()=>{
          this.pending--;
          if(s.basemap==='aerial'){s.groundRevision++;s.drawSoon();}
        });
      }
      if(tile?.ready)s.drawAerial(tile);
    }
    if(this.tiles.size>64)for(const [key,tile] of this.tiles){
      if(!visible.has(key) && tile.image.complete)this.tiles.delete(key);
      if(this.tiles.size<=64)break;
    }
  }
}
