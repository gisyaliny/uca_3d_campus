"use strict";

// Reuse one mesh per botanical form and submit transforms to the GPU. A batch
// contains only the prototypes and LOD it needs, even in the offline HTML app.
window.CampusCanopyBatch=(()=>{
  const utf8=new TextEncoder(),reader=new TextDecoder(),pad=n=>(n+3)&~3;
  function read(bytes){
    const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
    if(v.getUint32(0,true)!==0x46546c67||v.getUint32(4,true)!==2)throw Error("Invalid campus tree library");
    const length=v.getUint32(12,true),doc=JSON.parse(reader.decode(bytes.subarray(20,20+length)));
    const lodCount=doc.meshes.length/3;
    if(lodCount!==2&&lodCount!==3)throw Error("Incomplete campus tree library");
    return {doc,lodCount,binary:bytes.subarray(28+length)};
  }
  function make(library,rows,lod){
    if(!Number.isInteger(lod)||lod<0||lod>=library.lodCount||!rows.length)throw Error("Tree batch needs a level and instances");
    const src=library.doc,parts=[],groups=[[],[],[]],views=[],accessors=[],meshes=[],nodes=[];
    for(const r of rows)groups[r[6]].push(r);
    let byteLength=0;
    function append(bytes,view){
      byteLength=pad(byteLength);
      const id=views.length;
      views.push({...view,buffer:0,byteOffset:byteLength,byteLength:bytes.byteLength});
      parts.push([byteLength,bytes]);byteLength+=bytes.byteLength;
      return id;
    }
    const accessorMap=new Map();
    function copy(id){
      if(accessorMap.has(id))return accessorMap.get(id);
      const a=src.accessors[id],v=src.bufferViews[a.bufferView],start=v.byteOffset||0;
      const b=append(library.binary.subarray(start,start+v.byteLength),v);
      const ix=accessors.push({...a,bufferView:b})-1;accessorMap.set(id,ix);return ix;
    }
    function transforms(values,count,size,limits){
      const a={bufferView:append(new Uint8Array(values.buffer),{target:34962}),componentType:5126,count,type:"VEC"+size};
      if(limits){a.min=limits[0];a.max=limits[1];}
      return accessors.push(a)-1;
    }
    for(let form=0;form<groups.length;form++){
      const group=groups[form],n=group.length;
      if(!n)continue;
      const proto=src.meshes[form*library.lodCount+lod],p=proto.primitives[0],attrs={};
      for(const [name,id] of Object.entries(p.attributes))attrs[name]=copy(id);
      const mesh=meshes.push({name:proto.name,primitives:[{...p,attributes:attrs,indices:copy(p.indices)}]})-1;
      const translations=new Float32Array(n*3),scales=new Float32Array(n*3),rotations=new Float32Array(n*4);
      const low=[Infinity,Infinity,Infinity],high=[-Infinity,-Infinity,-Infinity];
      group.forEach(([east,north,z,r,h,angle],i)=>{
        const xyz=[east,z,-north];translations.set(xyz,3*i);scales.set([r,h,r],3*i);
        rotations.set([0,Math.sin(angle/2),0,Math.cos(angle/2)],4*i);
        for(let j=0;j<3;j++){
          const stored=translations[i*3+j];low[j]=Math.min(low[j],stored);high[j]=Math.max(high[j],stored);
        }
      });
      const instanceAttrs={TRANSLATION:transforms(translations,n,3,[low,high]),
        ROTATION:transforms(rotations,n,4),SCALE:transforms(scales,n,3)};
      nodes.push({mesh,extensions:{EXT_mesh_gpu_instancing:{attributes:instanceAttrs}}});
    }
    byteLength=pad(byteLength);
    const doc={asset:src.asset,buffers:[{byteLength}],bufferViews:views,accessors,materials:src.materials,meshes,nodes,
      scenes:[{nodes:nodes.map((_,i)=>i)}],scene:0,extensionsUsed:["EXT_mesh_gpu_instancing"],extensionsRequired:["EXT_mesh_gpu_instancing"]};
    const header=utf8.encode(JSON.stringify(doc)),jsonBytes=pad(header.length),binAt=28+jsonBytes;
    const out=new Uint8Array(binAt+byteLength),v=new DataView(out.buffer);
    for(const [offset,value] of [[0,0x46546c67],[4,2],[8,out.length],[12,jsonBytes],[16,0x4e4f534a],
        [20+jsonBytes,byteLength],[24+jsonBytes,0x004e4942]])v.setUint32(offset,value,true);
    out.fill(32,20,20+jsonBytes);out.set(header,20);
    for(const [offset,part] of parts)out.set(part,binAt+offset);
    return out;
  }
  return {read,make};
})();
