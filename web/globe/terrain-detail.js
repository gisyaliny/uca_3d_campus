"use strict";

const CampusTerrainDetail = {
  attach(C, viewer, grid) {
    let pending, sampler;
    async function readGrid() {
      const base = new URL("../data/", document.baseURI);
      const response = await fetch(new URL("terrain-detail.json", base));
      if (!response.ok) throw Error("The detailed terrain metadata could not be loaded.");
      const info = await response.json();
      const dataResponse = await fetch(new URL(info.data, base));
      if (!dataResponse.ok) throw Error("The detailed terrain grid could not be loaded.");
      const bytes = await dataResponse.arrayBuffer();
      const {cols, rows} = info;
      if (bytes.byteLength !== cols * rows * info.bytes_per_sample) {
        throw Error("The detailed terrain grid is incomplete.");
      }
      const data = new DataView(bytes);
      const value = info.bytes_per_sample === 1 ? i => data.getUint8(i) : i => data.getUint16(2*i,true);
      const [west, south, east, north] = info.bounds;
      const scaleX = (cols-1)/(east-west), scaleY = (rows-1)/(north-south);
      const detail = {info, sample(lon,lat) {
        if (lon < west || lon > east || lat < south || lat > north) return null;
        const x = (lon-west)*scaleX, y = (north-lat)*scaleY;
        const i = Math.min(cols-2,Math.floor(x)), j = Math.min(rows-2,Math.floor(y));
        const fx = x-i, fy = y-j, k = j*cols+i;
        const top = value(k)*(1-fx) + value(k+1)*fx;
        const bottom = value(k+cols)*(1-fx) + value(k+cols+1)*fx;
        return info.offset_m + info.scale_m*(top*(1-fy)+bottom*fy);
      }};
      viewer.terrainProvider = campusTerrain(C,grid,detail);
      viewer.scene.requestRender();
      sampler = detail;
      return detail;
    }
    function load() {
      if (!pending) pending = readGrid().catch(err => {pending = undefined; throw err;});
      return pending;
    }
    let lastFailure = 0;
    function nearCampus() {
      if (pending || Date.now()-lastFailure < 30000) return;
      const camera = viewer.camera.positionCartographic;
      const lon = C.Math.toDegrees(camera.longitude), lat = C.Math.toDegrees(camera.latitude);
      if (camera.height < 1250 && lon > grid.west-.015 && lon < grid.east+.015 &&
          lat > grid.south-.015 && lat < grid.north+.015) {
        load().catch(() => {lastFailure = Date.now();});
      }
    }
    viewer.camera.changed.addEventListener(nearCampus);
    viewer.camera.moveEnd.addEventListener(nearCampus);
    nearCampus();
    return {load, get sampler() {return sampler;}};
  }
};
