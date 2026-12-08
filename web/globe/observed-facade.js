// A single photographic panel, facing east along the surveyed building's mapped entrance bay.
// Geometry and attribution come from scripts/old_main_facade.py.
window.attachOldMainFacade = async function attachOldMainFacade(C, viewer, geoidSeparation, footprints) {
  const specUrl = new URL("../walk-data/old-main-entrance.json", import.meta.url);
  const response = await fetch(specUrl);
  if (!response.ok) throw Error("Old Main entrance registration unavailable");
  const spec = await response.json();
  if (!footprints.features.some(f => f.properties.uca_bldg_id === spec.id)) {
    throw Error("Old Main entrance missing its building ID");
  }
  async function loadImage(path) {
    const image = new Image();
    image.src = new URL(path, specUrl).href;
    await image.decode();
    return image;
  }
  const [image, wing] = await Promise.all([loadImage(spec.image), loadImage(spec.wingImage)]);
  const base = spec.ground_m + geoidSeparation;
  const [south, north] = spec.edge;
  // Five centimetres in front of the matching wall prevents coplanar depth flicker.
  const offsetLon = .05 / (111320 * Math.cos(south[1] * Math.PI / 180));
  const position = (p, z, depth=0) => C.Cartesian3.fromDegrees(p[0] + offsetLon*(1+depth/.05), p[1], base + z);
  const wall = (a,b,top,bottom=0,depth=0) => [position(a,bottom,depth),position(b,bottom,depth),
    position(b,top,depth),position(a,top,depth)];
  function quad(points, material, flip=false) {
    const geometry = new C.Geometry({
    attributes: {
      position: new C.GeometryAttribute({componentDatatype: C.ComponentDatatype.DOUBLE,
        componentsPerAttribute: 3, values: new Float64Array(C.Cartesian3.packArray(points))}),
      st: new C.GeometryAttribute({componentDatatype: C.ComponentDatatype.FLOAT,
        componentsPerAttribute: 2, values: new Float32Array(flip ? [1,0, 0,0, 0,1, 1,1] : [0,0, 1,0, 1,1, 0,1])})
    },
    indices: new Uint16Array([0,1,2, 0,2,3]),
    primitiveType: C.PrimitiveType.TRIANGLES, boundingSphere: C.BoundingSphere.fromPoints(points)
    });
    C.GeometryPipeline.computeNormal(geometry);
    return viewer.scene.primitives.add(new C.Primitive({
    geometryInstances: new C.GeometryInstance({geometry, id: spec.id}),
    appearance: new C.MaterialAppearance({
      material,
      translucent: false, flat: true, faceForward: false,
      renderState: {depthTest: {enabled: true}, cull: {enabled: true, face: C.CullFace.BACK}}
    }),
    asynchronous: false
    }));
  }
  const panel = quad(wall(south,north,spec.top_m,spec.bottom_m), C.Material.fromType("Image", {image}));
  const materials = [panel];
  for (const [i,[a,b]] of spec.wings.entries()) {
    materials.push(quad(wall(a,b,spec.wingTop_m), C.Material.fromType("Image",{image:wing}),i===0));
  }
  // The LiDAR landing is 2.8 m above the building reference. Render its short
  // projecting slab, which also closes the model below the photographed sill.
  const pedestal = (points,fill) => quad(points,C.Material.fromType("Color",{color:C.Color.fromCssColorString(fill)}));
  const h = spec.bottom_m, d = spec.landingDepth_m;
  const front = wall(south,north,h,0,d);
  const back = wall(south,north,h);
  materials.push(pedestal(front,"#928e88"),
    pedestal([front[3],front[2],back[2],back[3]],"#ab9e92"),
    pedestal([back[0],front[0],front[3],back[3]],"#8e8b83"),
    pedestal([front[1],back[1],back[2],front[2]],"#89877f"));
  viewer.scene.requestRender();
  return {setVisible(visible) {materials.forEach(p=>{p.show=visible;});viewer.scene.requestRender();}};
};
