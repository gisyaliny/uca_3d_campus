"use strict";

// The published image edges clip the rectangular local tile matrix. Cesium
// requests and caches the appropriate local tile as the eye moves.
async function loadNativeCampusAerial(C) {
  const base="native-aerial/";
  const response=await fetch(base+"manifest.json");
  if(!response.ok)throw Error("Native aerial metadata unavailable.");
  const m=await response.json();
  return new C.UrlTemplateImageryProvider({
    url:base+"{z}/{x}/{y}.jpg",tileWidth:m.tile_size,tileHeight:m.tile_size,
    tilingScheme:new C.GeographicTilingScheme({rectangle:C.Rectangle.fromDegrees(...m.tiling_bounds),
      numberOfLevelZeroTilesX:m.root_cols,numberOfLevelZeroTilesY:m.root_rows}),
    rectangle:C.Rectangle.fromDegrees(...m.bounds),maximumLevel:m.max_level,
    credit:m.attribution,hasAlphaChannel:false,enablePickFeatures:false
  });
}

function addConwayAerial(C, viewer) {
  const layers = viewer.imageryLayers;
  const region = C.Rectangle.fromDegrees(-92.515,35.031,-92.399,35.121);
  const neighborhood = C.Rectangle.fromDegrees(-92.4735,35.059,-92.4405,35.093);
  const credit = "Arkansas GIS Office / The Sanborn Map Company, ADOP 2023";
  const load = (name, rectangle) => C.SingleTileImageryProvider.fromUrl("../campus-data/"+name+".jpg",{rectangle,credit});
  let regionLayer = C.ImageryLayer.fromProviderAsync(load("context-conway-preview",region));
  regionLayer.brightness = .94;
  layers.add(regionLayer);
  let neighborhoodLayer, detailPending=false, upgradePending=false, upgraded=false, ready=false, visible=true;

  function update() {
    if(!ready || !visible)return;
    if(!neighborhoodLayer && !detailPending) {
      detailPending=true;
      load("context-neighborhood-2023",neighborhood).then(provider=>{
        neighborhoodLayer=layers.addImageryProvider(provider,layers.indexOf(regionLayer)+1);
        neighborhoodLayer.brightness=.94;
        neighborhoodLayer.show=visible;
        viewer.scene.requestRender();
      }).catch(()=>{}).finally(()=>{detailPending=false;});
    }
    // At a campus overview the district imagery already supplies the finer
    // pixels. Upgrade the outer image when the camera actually studies Conway.
    if(upgraded || upgradePending || viewer.camera.positionCartographic.height>6500)return;
    const canvas=viewer.scene.canvas;
    const center=new C.Cartesian2(canvas.clientWidth/2,canvas.clientHeight/2);
    const ray=viewer.camera.getPickRay(center);
    const hit=ray && viewer.scene.globe.pick(ray,viewer.scene);
    if(!hit)return;
    const target=C.Cartographic.fromCartesian(hit);
    if(!C.Rectangle.contains(region,target) || C.Rectangle.contains(neighborhood,target))return;
    upgradePending=true;
    load("context-conway-2023",region).then(provider=>{
      const previous=regionLayer;
      regionLayer=layers.addImageryProvider(provider,layers.indexOf(previous)+1);
      regionLayer.brightness=.94;
      regionLayer.show=visible;
      layers.remove(previous);
      upgraded=true;
      viewer.scene.requestRender();
    }).catch(()=>{}).finally(()=>{upgradePending=false;});
  }
  return {
    afterBuildings() {
      const remove=viewer.scene.postRender.addEventListener(()=>{
        remove();
        requestAnimationFrame(()=>{
          const activate=()=>{ready=true;update();viewer.camera.moveEnd.addEventListener(update);};
          if(window.requestIdleCallback)requestIdleCallback(activate,{timeout:1000});
          else setTimeout(activate,0);
        });
      });
      viewer.scene.requestRender();
    },
    set show(value) {
      visible=value;
      regionLayer.show=value;
      if(neighborhoodLayer)neighborhoodLayer.show=value;
      if(value)update();
    }
  };
}
