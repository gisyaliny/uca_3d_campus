"use strict";

// Near an eye-level camera the global terrain quadtree refines progressively.
// Render the surveyed walk surface immediately at its 2 m sampling interval.
export async function loadWalkGround(C,viewer,terrain) {
  const response=await fetch("context-walk-ground.json");
  if(!response.ok)throw new Error("Walk ground photograph metadata unavailable.");
  const info=await response.json(), image=new Image();
  image.src=info.image;
  const [detail]=await Promise.all([terrain.load(),image.decode()]);
  const [west,south,east,north]=info.bounds_wgs84;
  const cols=Math.ceil((east-west)*91100/2)+1,rows=Math.ceil((north-south)*111100/2)+1;
  const count=cols*rows, xyz=new Float64Array(count*3),st=new Float32Array(count*2);
  const indices=new Uint16Array((rows-1)*(cols-1)*6), point=new C.Cartesian3();
  let offset=0;
  for(let y=0;y<rows;y++){
    const v=y/(rows-1),lat=south+(north-south)*v;
    for(let x=0;x<cols;x++){
      const u=x/(cols-1),lon=west+(east-west)*u,i=y*cols+x;
      const ground=detail.sample(lon,lat);
      if(!Number.isFinite(ground))throw new Error("Walk ground extends beyond the LiDAR surface.");
      C.Cartesian3.fromDegrees(lon,lat,ground+geoidSeparation+.04,undefined,point);
      C.Cartesian3.pack(point,xyz,i*3);st[i*2]=u;st[i*2+1]=v;
      if(x<cols-1 && y<rows-1){
        indices[offset++]=i;indices[offset++]=i+1;indices[offset++]=i+cols;
        indices[offset++]=i+1;indices[offset++]=i+cols+1;indices[offset++]=i+cols;
      }
    }
  }
  const geometry=new C.Geometry({
    attributes:{position:new C.GeometryAttribute({componentDatatype:C.ComponentDatatype.DOUBLE,componentsPerAttribute:3,values:xyz}),
      st:new C.GeometryAttribute({componentDatatype:C.ComponentDatatype.FLOAT,componentsPerAttribute:2,values:st})},
    indices,primitiveType:C.PrimitiveType.TRIANGLES,boundingSphere:C.BoundingSphere.fromVertices(xyz)
  });
  C.GeometryPipeline.computeNormal(geometry);
  const appearance=new C.MaterialAppearance({flat:true,translucent:false,
    material:C.Material.fromType("Image",{image,color:new C.Color(.94,.94,.94,1)}),
    renderState:{depthTest:{enabled:true},polygonOffset:{enabled:true,factor:-1,units:-2},depthMask:true}});
  return viewer.scene.primitives.add(new C.Primitive({geometryInstances:new C.GeometryInstance({geometry,id:"walk-ground"}),
    appearance,show:false,asynchronous:false,allowPicking:false,compressVertices:false}));
}
