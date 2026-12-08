"use strict";

// NOAA GEOID18 at 35.078, -92.458. Approximate one campus-wide separation.
const geoidSeparation = -27.96;

function elevation(grid, lon, lat) {
  const x = Math.max(0, Math.min(grid.cols - 1, (lon-grid.west)/(grid.east-grid.west)*(grid.cols-1)));
  const y = Math.max(0, Math.min(grid.rows - 1, (grid.north-lat)/(grid.north-grid.south)*(grid.rows-1)));
  const ix = Math.floor(x), iy = Math.floor(y);
  const next = (dx, dy) => grid.elevations_m[Math.min(grid.rows-1, iy+dy)*grid.cols + Math.min(grid.cols-1, ix+dx)];
  const top = next(0,0)*(1-x+ix) + next(1,0)*(x-ix);
  const bottom = next(0,1)*(1-x+ix) + next(1,1)*(x-ix);
  return top*(1-y+iy) + bottom*(y-iy) + geoidSeparation;
}

function campusTerrain(C, grid, detail) {
  const scheme = new C.GeographicTilingScheme();
  const fringe = 0.002;
  const area = C.Rectangle.fromDegrees(grid.west-fringe, grid.south-fringe, grid.east+fringe, grid.north+fringe);
  const size = detail ? 33 : 17;
  const provider=new C.CustomHeightmapTerrainProvider({width:size, height:size, tilingScheme:scheme,
    callback(x,y,level) {
      const tile = scheme.tileXYToRectangle(x,y,level);
      const samples = new Float32Array(size*size);
      if (!C.Rectangle.intersection(area,tile)) return samples;
      for (let row=0; row<size; row++) {
        const lat = C.Math.toDegrees(tile.north - row*tile.height/(size-1));
        for (let col=0; col<size; col++) {
          const lon = C.Math.toDegrees(tile.west + col*tile.width/(size-1));
          const outside = Math.max(0, grid.west-lon, lon-grid.east, grid.south-lat, lat-grid.north);
          if (outside < fringe) {
            const z=detail?.sample(lon,lat);
            samples[row*size+col]=(z==null ? elevation(grid,lon,lat) : z+geoidSeparation)*(1-outside/fringe);
          }
        }
      }
      return samples;
    }
  });
  // A level-19 tile samples the 2 m survey at ~1.0–1.2 m intervals. Closer
  // subdivision only resamples the same ground and delays the eye-height view.
  const maxLevel=detail ? 19 : 16;
  const geometricError=provider.getLevelMaximumGeometricError.bind(provider);
  // Imagery LOD also uses this divisor. Keeping it finite and positive lets
  // native aerial tiles refine after terrain geometry reaches survey density.
  provider.getLevelMaximumGeometricError=level=>level>=maxLevel ? 1e-6 : geometricError(level);
  return provider;
}

