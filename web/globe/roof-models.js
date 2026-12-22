"use strict";

// Shingle courses for pitched roof faces, shared by the building shells (below)
// and the streamed Blender models (immersive/building-stream.js). The roof
// photograph supplies colour; this multiplies in a CC0 luminance pattern
// (campus-data/roof-detail.json) aligned to the face's eave, and fades it out
// before a course is smaller than a screen pixel.
//   p: plan metres (east, north); n: unit normal (east, north, up).
// Derivatives are taken before any branch: they are undefined in divergent flow.
const CampusRoofDetailGLSL = `
float campusRoofPitched(vec3 n) {
  return smoothstep(.15, .22, length(n.xy)) * step(.35, n.z);
}
float campusRoofDetail(sampler2D detail, vec2 tileM, vec2 p, vec3 n) {
  float s = length(n.xy);
  vec2 down = s > 1e-4 ? n.xy / s : vec2(0., 1.);
  vec2 q = vec2(dot(p, vec2(-down.y, down.x)), -dot(p, down) / max(n.z, .35));
  vec2 gx = dFdx(q), gy = dFdy(q);
  float pixel = max(length(gx), length(gy));
  float pitched = campusRoofPitched(n);
  float close = (1. - smoothstep(.08, .35, pixel)) * pitched;   // mipmaps handle aliasing
  float d = textureGrad(detail, q / tileM, gx / tileM, gy / tileM).r;
  return 1. + (d - .5) * 1.8 * close;
}`;

// A geometry instance belongs to one inventory feature. Instances with the
// same material share a Cesium primitive and retain their own picking IDs.
async function loadPhotoRoofs(C, viewer, geoidSeparation, footprints, options={}) {
  const campusRoot = "../campus-data/";
  async function json(path) {
    const response = await fetch(path);
    if (!response.ok) throw Error("Could not read " + path);
    return response.json();
  }
  async function readImage(path) {
    const image = new Image();
    image.src = path;
    await image.decode();
    return image;
  }
  async function readFacades(styles){
    const entries = await Promise.all(Object.entries(styles.styles).map(async ([style,spec])=>
      [style,await readImage(campusRoot+"facades/"+spec.file)]));
    return new Map(entries);
  }
  const styleList = json(campusRoot+"facades/styles.json");
  // Registered 2023 ADOP roof photographs (scripts/build_roof_photos.py). Optional:
  // without them every roof keeps its solid architectural finish. Only the small
  // per-building UV maps gate the shells; the 2.4 MB atlas image follows.
  const roofPhotos = json(campusRoot+"roof-photo.json")
    .then(spec => ({spec}))
    .catch(err => { console.warn("Roof photographs unavailable", err); return null; });
  const roofDetail = json(campusRoot+"roof-detail.json")
    .catch(err => { console.warn("Roof shingle detail unavailable", err); return null; });
  const [campus, styles, facadeImages, photos, detailSpec] = await Promise.all([
    json(campusRoot+"architectural-roofs.json"), styleList, styleList.then(readFacades), roofPhotos, roofDetail
  ]);
  function imageTexture(image, repeat) {
    // Pre-filter brick, glazing and rooftop detail as the camera pulls back.
    // Sampling a repeating wall directly keeps mip derivatives continuous
    // across adjacent window bays, including on a grazing-angle facade.
    const wrap = repeat ? C.TextureWrap.REPEAT : C.TextureWrap.CLAMP_TO_EDGE;
    const texture = new C.Texture({context:viewer.scene.context,source:image,
      sampler:new C.Sampler({wrapS:wrap,wrapT:wrap,minificationFilter:C.TextureMinificationFilter.LINEAR_MIPMAP_LINEAR,
        maximumAnisotropy:Math.min(4,C.ContextLimits?.maximumTextureFilterAnisotropy || 1)})});
    texture.generateMipmap();
    return texture;
  }
  async function compressedTexture(path) {
    // loadKTX2 transcodes to whichever block format this GPU reports and returns
    // one buffer per stored mip level (a single buffer when there is only one).
    const [base, ...mips] = [].concat(await C.loadKTX2(path));
    return new C.Texture({context:viewer.scene.context,pixelFormat:base.internalFormat,
      width:base.width,height:base.height,source:{arrayBufferView:base.bufferView,mipLevels:mips.map(level => level.bufferView)},
      sampler:new C.Sampler({wrapS:C.TextureWrap.CLAMP_TO_EDGE,wrapT:C.TextureWrap.CLAMP_TO_EDGE,
        minificationFilter:mips.length ? C.TextureMinificationFilter.LINEAR_MIPMAP_LINEAR : C.TextureMinificationFilter.LINEAR,
        maximumAnisotropy:Math.min(4,C.ContextLimits?.maximumTextureFilterAnisotropy || 1)})});
  }
  function imageMaterial(image, repeat=false, gain=1) {
    if (!viewer.scene.context.webgl2) return C.Material.fromType("Image",{image});
    const texture = imageTexture(image, repeat);
    const skyFill=repeat && options.skyFill;
    const diffuse="texture(image, materialInput.st).rgb"+(gain!==1?" * "+gain.toFixed(3):"")+
      (skyFill?" * mix(0.78, 1.0, smoothstep(0.0, 0.18, materialInput.st.t))":"");
    const material = new C.Material({fabric:{type:skyFill?"UcaSkyFilledWall":"UcaPhotoSurface",
      uniforms:{image:C.Material.DefaultImageId},
      components:skyFill ? {diffuse,emission:diffuse+" * 0.32"} : {diffuse}},translucent:false});
    material.uniforms.image = texture;
    return material;
  }
  // Roof photograph x shingle courses. Plan metres come from the atlas UV: the
  // atlas is north-up at a fixed resolution (roofs.json source_pixel_m).
  // Pitched faces take the building's single roof colour (roof-pitch-color.jpg,
  // laid out like the atlas) instead of the photograph, whose own ridges and
  // canopy do not line up with the generalized planes (scripts/build_roof_photos.py).
  function roofMaterial(image, spec, detail) {
    const flat = document.createElement("canvas");
    flat.width = flat.height = 1;
    const paint = flat.getContext("2d");
    paint.fillStyle = "#808080"; paint.fillRect(0,0,1,1);     // 0.5: no detail until loaded
    const metres = spec.metres_per_uv;
    const material = new C.Material({fabric:{type:"UcaPhotoRoof",
      uniforms:{image:C.Material.DefaultImageId,pitch:C.Material.DefaultImageId,detail:C.Material.DefaultImageId,
        tileM:new C.Cartesian2(...(detail?.tile_m || [1,1])),metres:new C.Cartesian2(...metres)},
      source:CampusRoofDetailGLSL+`
czm_material czm_getMaterial(czm_materialInput materialInput) {
  czm_material material = czm_getDefaultMaterial(materialInput);
  vec3 photo = texture(image, materialInput.st).rgb * 0.82;
  vec3 world = (czm_inverseView * vec4(-materialInput.positionToEyeEC, 1.)).xyz;
  vec3 up = normalize(world), east = normalize(vec3(-up.y, up.x, 0.)), north = cross(up, east);
  vec3 nw = czm_inverseViewRotation * materialInput.normalEC;
  vec3 n = vec3(dot(nw, east), dot(nw, north), dot(nw, up));
  photo = mix(photo, texture(pitch, materialInput.st).rgb * 0.82, campusRoofPitched(n));
  material.diffuse = photo * campusRoofDetail(detail, tileM, materialInput.st * metres, n);
  return material;
}`},translucent:false});
    material.uniforms.image = imageTexture(image,false);
    material.uniforms.pitch = imageTexture(image,false);
    material.uniforms.detail = imageTexture(flat,true);
    return material;
  }
  const colorMaterial = color => C.Material.fromType("Color",{color:C.Color.fromCssColorString(color)});
  const neutralWall = colorMaterial("#c0b9a8");
  const materials = new Map([["neutral-wall",neutralWall]]);
  for (const [finish,color] of Object.entries(campus.palette))materials.set(finish,colorMaterial(color));
  for (const [style, image] of facadeImages) materials.set("wall-"+style,imageMaterial(image,true));
  // An aerial photograph already contains sunlight; scale it toward an albedo
  // before the scene lights it again (same factor as scripts/meshopt/roof_photo.mjs).
  if (photos) {
    // Mid roof tone until the atlas has decoded, then the photograph.
    const tone = document.createElement("canvas");
    tone.width = tone.height = 1;
    const paint = tone.getContext("2d");
    paint.fillStyle = "#8e877c"; paint.fillRect(0,0,1,1);
    const material = viewer.scene.context.webgl2 ? roofMaterial(tone, photos.spec, detailSpec) : imageMaterial(tone,false,.82);
    materials.set("roof-photo",material);
    if (detailSpec && material.uniforms.detail) readImage(campusRoot+detailSpec.image).then(image => {
      if (viewer.isDestroyed()) return;
      const placeholder = material.uniforms.detail;
      material.uniforms.detail = imageTexture(image,true);
      placeholder.destroy();
      viewer.scene.requestRender();
    }).catch(err => console.warn("Roof shingle detail unavailable", err));
    if (material.uniforms.pitch && photos.spec.pitch_color) readImage(campusRoot+photos.spec.pitch_color).then(image => {
      if (viewer.isDestroyed()) return;
      const placeholder = material.uniforms.pitch;
      material.uniforms.pitch = imageTexture(image,false);
      placeholder.destroy();
      viewer.scene.requestRender();
    }).catch(err => console.warn("Pitched roof colours unavailable", err));
    // The KTX2 atlas stays block-compressed on the GPU (about 1/8 of the
    // decoded JPEG); fall back to the JPEG wherever Basis cannot transcode.
    // Offline single-file builds (file://) cannot start Cesium's transcoder
    // worker: its importScripts of a blob:null URL fails and the task never settles.
    const context = viewer.scene.context;
    const atlas = photos.spec.atlas_ktx2 && location.protocol !== "file:" && context.webgl2 && C.FeatureDetection.supportsWebAssembly() && context.supportsBasis
      ? compressedTexture(campusRoot+photos.spec.atlas_ktx2).catch(err => {
          console.warn("KTX2 roof atlas unavailable, using JPEG", err);
          return readImage(campusRoot+photos.spec.atlas);
        })
      : readImage(campusRoot+photos.spec.atlas);
    atlas.then(image => {
      if (viewer.isDestroyed()) return;
      const placeholder = material.uniforms.image;
      material.uniforms.image = image instanceof C.Texture ? image : context.webgl2 ? imageTexture(image,false) : image;
      if (placeholder?.destroy) placeholder.destroy();
      viewer.scene.requestRender();
    }).catch(err => console.warn("Roof photographs unavailable", err));
  }

  const models = new Map();
  const batches = new Map();
  const batchesById = new Map();
  const wallBatches = [];
  const surfaces = new C.PrimitiveCollection();
  function addSurface(key,id,points,uv,indices) {
    if (!indices.length) return;
    const geometry = new C.Geometry({
      attributes:{
        position:new C.GeometryAttribute({componentDatatype:C.ComponentDatatype.DOUBLE, componentsPerAttribute:3,
          values:new Float64Array(C.Cartesian3.packArray(points))}),
        st:new C.GeometryAttribute({componentDatatype:C.ComponentDatatype.FLOAT, componentsPerAttribute:2,
          values:new Float32Array(uv)})
      },
      indices:C.IndexDatatype.createTypedArray(points.length, indices),
      primitiveType:C.PrimitiveType.TRIANGLES, boundingSphere:C.BoundingSphere.fromPoints(points)
    });
    C.GeometryPipeline.computeNormal(geometry);
    if (!batches.has(key)) batches.set(key,[]);
    const attributes=options.streamDetails ? {show:new C.ShowGeometryInstanceAttribute(true)} : undefined;
    batches.get(key).push(new C.GeometryInstance({geometry,id,attributes}));
  }
  const props = new Map(footprints.features.map(f => [f.properties.uca_bldg_id,f.properties]));
  const libraryOutline=footprints.features.find(f=>f.properties.uca_bldg_id==="UCA-764BF050")?.geometry.coordinates[0];
  materials.set("library-masonry",colorMaterial("#915f4d"));
  materials.set("library-pediment",materials.get("library-masonry"));
  materials.set("library-stone",colorMaterial("#d8cfb9"));
  materials.set("library-glass",colorMaterial("#344851"));
  materials.set("foundation",colorMaterial("#877c70"));
  for (const [id, building] of Object.entries(campus.buildings)) {
    const feature = props.get(id);
    if (!feature) throw Error("Unmatched model "+id);
    const base=building.ground_m+geoidSeparation;
    const style = styles.uses[feature.use] || "unknown";
    const library = building.slug === "torreyson";
    const bay = library ? {width_m:3,height_m:7.8} : styles.styles[style];
    // options.offsets: id -> [east, north] m (manifest lidarOffset). Geometry moves; roof-photo UVs stay
    // on the footprint coordinates they were registered against.
    const off = options.offsets?.get(id) || [0,0];
    const vertices=off[0]||off[1] ? building.vertices.map(([x,y,...z]) =>
      [x+off[0]/(111320*Math.cos(y*Math.PI/180)), y+off[1]/110940, ...z]) : building.vertices;
    const xyz = (p,z) => C.Cartesian3.fromDegrees(p[0],p[1],base+z);
    const points = vertices.map(p => xyz(p,p[2]));
    const photo = photos?.spec.buildings[id];
    const roofUV = new Float32Array(vertices.length*2);
    if (photo) building.vertices.forEach(([lon,lat],i) => {
      roofUV[2*i] = photo[0]*lon+photo[1]*lat+photo[2];
      roofUV[2*i+1] = photo[3]*lon+photo[4]*lat+photo[5];
    });
    addSurface(photo ? "roof-photo" : building.finish,id,points,roofUV,building.roofTriangles.flat());

    const origin = vertices[0];
    const eastPerDegree = 111320*Math.cos(origin[1]*Math.PI/180);
    const northPerDegree = 110950;
    const typicalHeight = building.display_height_m;
    const floorHeight = library ? bay.height_m : typicalHeight/Math.max(1,Math.round(typicalHeight/bay.height_m));
    const wallPoints=[], wallUV=[], wallIndices=[], outlines=[];
    // Each quad gets independent texture coordinates. Coordinates in metres
    // preserve bay size and continuity across collinear split wall segments.
    function wall(a,b,aBase,bBase) {
      const dx = (b[0]-a[0])*eastPerDegree, dy = (b[1]-a[1])*northPerDegree;
      const length = Math.hypot(dx,dy);
      if (length<.005 || Math.max(a[2]-aBase,b[2]-bBase)<.005) return;
      const offset = ((a[0]-origin[0])*eastPerDegree*dx+(a[1]-origin[1])*northPerDegree*dy)/length;
      const u0 = offset/bay.width_m, u1 = (offset+length)/bay.width_m;
      const n = wallPoints.length;
      wallPoints.push(xyz(a,aBase),xyz(b,bBase),xyz(b,b[2]),xyz(a,a[2]));
      wallUV.push(u0,aBase/floorHeight,u1,bBase/floorHeight,u1,b[2]/floorHeight,u0,a[2]/floorHeight);
      wallIndices.push(n,n+1,n+2,n,n+2,n+3);
      if (aBase<=.05 && bBase<=.05) {
        const end = xyz(b,b[2]+.14), start = xyz(a,a[2]+.14);
        const last = outlines[outlines.length-1];
        if (last && C.Cartesian3.distance(last[last.length-1],start)<.12) last.push(end);
        else outlines.push([start,end]);
      }
    }
    const foundationPoints=[], foundationIndices=[];
    for (let i=0;i<building.wallTriangles.length;i+=2) {
      const [a0,b0,b1]=building.wallTriangles[i],a1=building.wallTriangles[i+1][2];
      wall(vertices[a1],vertices[b1],vertices[a0][2],vertices[b0][2]);
      // Only extend walls that start at the floor datum. Elevated roof risers
      // and the library's separately modeled recessed entry stay open.
      const a=vertices[a0],b=vertices[b0];
      if(!options.sampleGround || library || a[2]!==0 || b[2]!==0)continue;
      const dx=b[0]-a[0],dy=b[1]-a[1];
      const steps=Math.max(1,Math.ceil(Math.hypot(dx*eastPerDegree,dy*northPerDegree)/4));
      let low=Infinity;
      for(let j=0;j<=steps;j++)low=Math.min(low,options.sampleGround(a[0]+dx*j/steps,a[1]+dy*j/steps));
      if(low>building.ground_m+.15)continue;
      const bottom=Math.min(-.02,low-building.ground_m-.25),n=foundationPoints.length;
      foundationPoints.push(xyz(a,bottom),xyz(b,bottom),xyz(b,0),xyz(a,0));
      foundationIndices.push(n,n+1,n+2,n,n+2,n+3);
    }
    addSurface("foundation",id,foundationPoints,new Float32Array(foundationPoints.length*2),foundationIndices);
    if(library && libraryOutline){
      // The survey tier shell has missing perimeter segments. Close the entire
      // footprint even while the detailed Blender asset is loading.
      wallPoints.length=0;wallUV.length=0;wallIndices.length=0;outlines.length=0;
      for(let j=1;j<libraryOutline.length;j++){
        wall([...libraryOutline[j-1],8.38],[...libraryOutline[j],8.38],-2.6,-2.6);
      }
      for(let i=0;i<building.wallTriangles.length;i+=2){
        const [a,b,c]=building.wallTriangles[i],d=building.wallTriangles[i+1][2];
        if(Math.min(vertices[c][2],vertices[d][2])>8.6)
          wall(vertices[d],vertices[c],Math.max(8.38,vertices[a][2]),Math.max(8.38,vertices[b][2]));
      }
      const point=(x,d,z)=>xyz([-92.45690007+(32.13+.9995*x-.03176*d)/91150,
        35.079929645+(-28.392-.03176*x-.9995*d)/110950],z);
      const panels=new Map();
      function panel(key,coords){
        if(!panels.has(key)) panels.set(key,{points:[],indices:[]});
        const batch=panels.get(key), offset=batch.points.length;
        const ix=coords.length===3?[0,1,2]:[0,1,2,0,2,3];
        batch.points.push(...coords.map(v=>point(...v)));
        batch.indices.push(...ix.map(i=>offset+i));
      }
      for(const x of [-5.45,-3.52,3.52,5.45])
        panel("library-stone",[[x-.32,2.8,0],[x+.32,2.8,0],[x+.32,2.8,7.5],[x-.32,2.8,7.5]]);
      panel("library-stone",[[-6,3.3,7.36],[6,3.3,7.36],[6,3.3,8.08],[-6,3.3,8.08]]);
      panel("library-pediment",[[-5.9,3.2,8.08],[5.9,3.2,8.08],[0,3.2,10.9]]);
      panel("library-glass",[[-3,.16,.45],[3,.16,.45],[3,.16,3.3],[-3,.16,3.3]]);
      for(const [key,batch] of panels) addSurface(key,id,batch.points,new Float32Array(batch.points.length*2),batch.indices);
    }
    addSurface(library ? "library-masonry" : "wall-"+style,id,wallPoints,wallUV,wallIndices);
    models.set(id,{slug:building.slug,kind:building.form,
      sphere:C.BoundingSphere.fromPoints(points.concat(wallPoints)),outlines,template:style,
      geometryLabel:"Generalized architectural roof · "+building.form,
      roofLabel:photo ? "2023 ADOP aerial photograph" : "Solid "+building.finish+" material",
      wallLabel:library ? "South entrance and portico modeled from the 2016 entrance photograph" :
        styles.styles[style].label+" · rule-based facade",
      displayHeight:typicalHeight,photoRoof:!!photo});
  }
  for (const [key,instances] of batches) {
    const isWall = key.startsWith("wall-");
    const appearance = new C.MaterialAppearance({material:materials.get(key),translucent:false,closed:false,
      faceForward:true, flat:false});
    // Cesium's compressed ST encoding assumes [0,1]; facade coordinates
    // contain multiple storeys and bays. Preserve those repeats exactly.
    const primitive=surfaces.add(new C.Primitive({geometryInstances:instances,shadows:options.shadows ?? C.ShadowMode.DISABLED,appearance,asynchronous:false,compressVertices:!isWall}));
    if(options.streamDetails && key!=="foundation")for(const {id} of instances){
      if(!batchesById.has(id))batchesById.set(id,[]);
      batchesById.get(id).push(primitive);
    }
    if (isWall) wallBatches.push({appearance,material:appearance.material});
  }
  viewer.scene.primitives.add(surfaces);
  const selection = viewer.scene.primitives.add(new C.PolylineCollection());
  const selectionMaterial = colorMaterial("#ffc85e");
  models.setDetailActive = (id,active) => {
    const matched=batchesById.get(id);
    if(!matched || matched.some(p=>!p.ready))return false;
    for(const primitive of matched){
      const attributes=primitive.getGeometryInstanceAttributes(id);
      attributes.show=C.ShowGeometryInstanceAttribute.toValue(!active,attributes.show);
    }
    viewer.scene.requestRender();
    return true;
  };
  models.setSelected = id => {
    selection.removeAll();
    for (const positions of models.get(id)?.outlines || [])
      selection.add({positions,width:2.5,material:selectionMaterial,id});
    viewer.scene.requestRender();
  };
  models.setFacadeMode = mode => {
    for (const wall of wallBatches) wall.appearance.material = mode === "neutral" ? neutralWall : wall.material;
    viewer.scene.requestRender();
  };
  return models;
}
