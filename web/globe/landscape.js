"use strict";

async function loadCampusLandscape(C, viewer, groundElevation) {
  const base = "../landscape-data/";
  const response = await fetch(base+"scene.json");
  if (!response.ok) throw Error("Could not load the campus landscape manifest");
  const data = await response.json();
  const layers = {}, counts = {};
  for (const [kind, alpha] of [["lawns",.28],["roads",.56],["paths",.68]]) {
    const asset = data[kind];
    const provider = new C.SingleTileImageryProvider({
      url:base + asset.file, rectangle:C.Rectangle.fromDegrees(...asset.bounds),
      tileWidth:asset.width, tileHeight:asset.height, credit:"© OpenStreetMap contributors"
    });
    layers[kind] = viewer.imageryLayers.addImageryProvider(provider);
    layers[kind].alpha = alpha;
    counts[kind] = asset.features;
  }
  const crowns = data.trees;
  const [lon, lat] = crowns.origin;
  const origin = C.Cartesian3.fromDegrees(lon,lat,groundElevation(lon,lat));
  const model = await C.Model.fromGltfAsync({
    url:base + crowns.file,
    modelMatrix:C.Transforms.eastNorthUpToFixedFrame(origin),
    upAxis:C.Axis.Y, forwardAxis:C.Axis.X, allowPicking:false,
    shadows:C.ShadowMode.DISABLED, enableVerticalExaggeration:false
  });
  layers.trees = viewer.scene.primitives.add(model);
  model.readyEvent.addEventListener(()=>viewer.scene.requestRender());
  counts.trees = crowns.features;
  viewer.scene.requestRender();
  return {counts, setVisible(kind,visible) {
    if (layers[kind]) {
      layers[kind].show = Boolean(visible);
      viewer.scene.requestRender();
    }
  }};
}
