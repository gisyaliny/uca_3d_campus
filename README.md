# UCA Virtue and Campus Atlas

**UCA Virtue** is a virtual University of Central Arkansas campus to walk, cycle and fly over in the browser: [open it](https://gisyaliny.github.io/uca_3d_campus/). The terms of use are under [Licence and permission](#licence-and-permission).

An English-language, building-level atlas of the University of Central Arkansas main campus for faculty demonstrations and GIS teaching. Search by campus name, abbreviation or stable ID, compare building uses and representative roof heights, or explore the model on modeled grounds or over optional aerial imagery.

## Present the atlas

Atlas opens as an illustrated campus map in 3D. It draws the 175 building records at their mapped locations, including Bear Village. The **Campus maps** menu links to the Bear Partners print map that inspired this style.

Choose **Library** in `UCA-Campus-Walk.html` to approach Torreyson's south entrance. The editable exterior is in `Blender-Studio/UCA-Campus-Evening.blend`, object `UCA-764BF050`. The Conway footprint and campus roof tiers locate the wings. The 2016 south entrance photograph guided the recessed doors, columns and pediment. Individual architectural dimensions and unphotographed elevations are estimates. [Entrance photograph](https://commons.wikimedia.org/wiki/File:TorrLib.jpg) · [UCA entrance information](https://uca.edu/library/accessibility/1000/)

**Open `UCA-Evening-Walk.html` beside `UCA-Campus-Walk.html` for a ground-level view of the Harding Plaza planting beds.** The same fixed evening sky and lighting apply throughout Walk and Orbit. GlTF models share a constant ambient light and do not build local reflection probes as visitors move. The interactive buildings retain their campus records.

**Open `UCA-Harding-Trees.html` beside `UCA-Campus-Walk.html` to compare two tree treatments at Harding Centennial Plaza.** Switch between the campus meshes and a shared outdoor tree reconstructed from 205 photographs. Both choices use the same two mapped locations and preserve your camera position. The photographed tree is a representative asset from outside the campus inventory.

**Start with `UCA-Campus-Atlas.html` for a faculty demonstration.** Filter the directory, select a building and choose **Orbit building** or **Walk here**. Orbit and Walk share a Cesium scene. Return to **Map** to resume the previous query and camera. Keep the Atlas, Walk and Studio HTML files in the same folder for offline use.

**Choose Campus grounds in the 4K gallery** for the Harding Centennial Plaza fountain and the Estes Stadium district. **Walk from here** opens the same landmark in the interactive model. The gallery also retains the earlier photographic campus and Student Center studies. The hosted gallery loads a render when opened. The portable `UCA-Studio-Map.html` includes the images for offline projection.

Open `Blender-Studio/UCA-Campus-Game.blend` to edit the current scene. Frame 400 shows Harding Plaza and frame 425 shows the athletics district. The campus includes 175 selectable building records in the web app, modeled playing fields and courts, street and path surfaces, trees, and mapped outdoor furniture. The ground and fixtures use vertex colors. Photographic evidence, visual interpretation and mapping sources are documented in `web/immersive/grounds/sources.json`.

The live scene streams individual Blender exteriors from `web/immersive/buildings/` over the queryable campus inventory. The same models are embedded in the portable Walk file. `Blender-Studio/UCA-Campus-Architecture.blend` contains the editable full-campus architectural detail. Four additional photographed facades appear on Thompson Hall, the College of Business, Donaghey Hall and Irby Hall. See the building record for the photo and interpretation.

The source of the earlier 4K gallery is `Blender-Studio/UCA-Campus-Studio.blend`. Frame 1 shows the whole campus, frames 25–325 follow the Student Center walk, and frame 350 shows the academic core. The file contains its textures and uses local east, north and up in metres relative to 92.457631° W, 35.0779143° N and 93.7 m NAVD88. Each of the 175 inventory objects stores its campus ID, use and geometry source. The north entrance is interpreted from a 2016 photograph, and its pavement layout follows the campus orthophoto. The four full-resolution PNGs beside the Blender file can be used directly in presentations.

**Open `UCA-Campus-Walk.html` directly in Chrome or Edge for the first-person campus.** The HTML contains the WebGL viewer, smooth campus grade, modeled landscape and building exteriors. The 3D grounds use geometry, vertex colors and procedural material detail. Roads have modeled curbs, sidewalk joints and mapped crosswalks. Tree positions share crown and branch meshes at three levels of detail. Choose **Plaza** to see the fountain approach. The 2D walking map and building records still offer photographs. An internet connection is only needed when you choose an external panorama or source. Keep `UCA-Campus-Atlas.html` beside it to move between the two portable views.

**Walking map & real views** opens the campus pedestrian network in both views. Choose an outdoor starting area and a building to preview a route, inspect its distance and step through junctions. In Reality View choose **Walk in 3D** to follow the mini-map, or explore from a selected starting area without directions. The network uses mapped pedestrian connections. A route ends at a nearby mapped path and does not certify an entrance or accessibility. Disconnected or unmapped approaches are identified in the planner.

**Campus maps** offers an offline street plan and walking map. With a connection, compare OpenStreetMap with UCA's campus, Student Center, parking, accessibility and shuttle maps, or open its virtual tour.

**Gaussian splat study** opens from **More views** in Walk, or directly in `UCA-Splat-Objects.html`. Orbit a captured houseplant or a mesh-derived tree and switch between one and four copies. Both are credited external reference objects. Each model is loaded once. Each visible copy contributes additional splats. The campus uses instanced tree geometry for its tree population.

**Student Center splat study** opens from the building’s photo gallery. Keep `UCA-Student-Center-Splat.html` beside the two campus HTMLs for offline access. Rotate the building and compare colors fitted from the 2016 entrance photo with colors fitted using that photo and two AI-generated views. Both versions use the same footprint and LiDAR roof geometry. The generated views are historical appearance hypotheses with estimated camera poses. The experiment is available separately so it adds no model download to the campus map on startup.

The **Real views** tab distinguishes individually verified Google Street View panoramas, UCA tour stops and locally available site photographs. University stop markers can represent the associated building rather than an exact camera location. The map identifies the source and the location precision for each point. Unverified stretches remain visible as pedestrian paths. The audit and source links are in `web/walk-data/ground-views.json`.

The hosted **Globe** opens in Hybrid with aerial imagery and place names. **Reality View** has the same first-person scene as the portable walking HTML. Use W/A/S/D to walk, drag to look, or use the touch controls. Default pace is 4 m/s. Hold Shift for 10 m/s and a lower-right readout of actual speed. Releasing Shift hides the readout. All 175 inventory records remain searchable whether or not the pedestrian network reaches them. Old Main’s photo-derived portico retains its measured elevation reference. The walking surface uses a smooth 95 × 147 grid constrained at building foundations. Furniture locations follow mapped observations. Shapes, colors and some dimensions are interpreted from photographs.

**For a portable classroom copy, open `UCA-Campus-Atlas.html` in Chrome or Edge.** The atlas opens in Campus Model. Choose Aerial to inspect the 2023 campus orthophoto and click a roof to find its building record. It includes the searchable campus model, Bear Village, the landscape and both roof studies. Zoom in to see façade materials and roof geometry, or use **Layers** to color buildings by a query attribute. In the hosted atlas, a building record opens the same feature in Cesium.

**For the campus field walk, choose “Campus walk”.** The 236 m route follows mapped outdoor paths from Old Main to Torreyson Library and the Ronnie Williams Student Center. Click a stop for its building record and dated site photograph. Click the photograph to enlarge it. Old Main also links to the university’s online 360° tour. The three bundled photographs and both elevation profiles work offline.

In the globe, **View from path** places the camera at approximately 1.7 m above local ground facing the building. **Show route** restores the overview. Choose a walkway segment and drag the elevation cursor, or use its arrow keys, to locate a ground sample on the map. **Follow cursor at eye level** looks along the path as the cursor advances. The ground grid uses 2 m spacing across the campus and Bear Village. The displayed local slope comes from nearby elevations and describes the survey surface. The offline atlas provides the route, linked profile and photos in plan or oblique view.

**For a presentation focused on the two buildings, open `UCA-Photo-Models.html`.** Rotate either building and select **Plan**, then click the roof to read its local height. Switch between the aerial photograph, roof heights and sampled LiDAR points to compare the reconstruction with its observations. The Torreyson record also includes a ground photograph of the entrance. Both standalone files include their images and measurements.

To host the full site, extract `UCA-Campus-Web.zip` to a static web directory and preserve every subdirectory. Serve `index.html` for the atlas, `globe/` for the campus scene, `immersive/` for Reality View and `reality/` for the two measured roof studies. The globe requires WebGL. A local alternative from the project folder is

```powershell
python scripts/present.py
```

## Three-minute faculty walkthrough

Every building has a footprint-marked aerial photograph in its record. Ground photographs appear where a named and licensed view was matched. Select a photograph to enlarge it or follow **View 2025 county aerial online** for newer imagery centered on that building. The campus globe and both editions of the atlas include local 20 cm aerial tiles for close inspection. The portable atlas also includes the building photographs. **Export GIS** embeds the selected photographs in each feature’s `properties.images[].href` as image data URLs. The bundled `data/campus-model.geojson` uses paths relative to that GeoJSON so web clients load photos only when needed.

1. Search **Geography**, then open **A. E. Burdick Hall**. Its record links the university reference and GIS geometry and reports the 11.4 m representative roof estimate with its quality flag.
2. Clear the search, select **Academic**, open the height filter and enter **15**. Seven of the 21 primarily academic buildings meet that threshold in this release. Return to All uses and clear the threshold to restore the inventory.
3. Open **Layers** and color by **Footprint rank**. The rank comes from a separate table joined to stable building IDs. Toggle parking or walkways to place buildings in context. In the locally served edition, open the Cesium globe to compare footprints against the aerial image.

Choose **Export GIS** in the directory to download the matching footprints with their stable IDs, names, uses, numeric heights, quality flags and model materials. The full analysis layer is also bundled at `data/campus-model.geojson`. Its planar footprints are suitable for GIS joins and spatial analysis. The indexed three-dimensional meshes are in `campus-data/roofs.json` and `reality/data/`.

For a discussion of uncertainty, search **Torreyson Library** and expand **View LiDAR point profile**. The point returns show two roof bands. The atlas reports 8.6 m for the representative roof and the smaller upper surface is near 13 m. Reynolds Performance Hall offers a second example with multiple roof levels and a withheld height. Point profiles are available for all 20 QA sample buildings.

Open **Explore photographed roof** for the same library. In **Roof height**, inspect both broad wings and the lower projections, near 12.6, 8.4 and 4.4 m above local ground. Select **Aerial photo** to see the same surfaces in the 2023 Arkansas orthophoto. The model's neutral walls connect roof edges to ground or the next tier. The entrance photograph documents a ground-level view taken in 2016.

## Reading the model

The study area follows the mapped UCA campus and Bear Village. It contains 175 individually queryable buildings and structures, including 22 in the southern inset. The 153 previously published IDs are retained. The map includes affiliated facilities. A campus or institutional reference supports 94 names. Other records distinguish source labels, addresses and unidentified structures. This geographic inventory does not certify university ownership or the completeness of an official facilities register.

The display model covers 175 roofs with 150 flat forms, 19 stepped forms, four pitched forms and two individually modeled roofs. The survey inventory keeps the original LiDAR surfaces and height estimates for analysis. Of the 175 objects, 161 have a representative LiDAR height for numerical queries (117 medium, 44 low quality). Fourteen lack a reliable single height, including three whose complex roof surfaces could still be reconstructed. The survey dates are December 2023–January 2024.

Of 175 roofs, 173 show photographed surfaces from 2023 Arkansas ADOP imagery. Two obscured roofs use a neutral material. Torreyson Library's wall tile samples a two-storey window bay from Ronny Willhite's 2016 entrance photo. Its repeated placement is illustrative. Other buildings use one of six documented façade templates. The models include 1,878 inferred tree crowns and mapped streets, walkways, lawns and fields. The portable atlas uses a simplified roof silhouette at overview scales and draws the detailed surfaces on zoom. The Cesium globe uses the meshes throughout. All runtime assets are bundled.

## Evidence and maintenance

| Local path | Contents |
|---|---|
| `docs/local_audit_report.md` | Inventory, coverage, licenses, exclusions and source dates |
| `docs/buildings-audit.md` | Footprint selection, UCA identity crosswalk, boundary and use |
| `docs/heights-audit.md` | Point classifications, roof estimator, terrain, quality flags and reproducibility |
| `docs/reality-geometry.md` | Pilot surface reconstruction, spatial validation and limitations |
| `docs/reality-imagery.md` | Aerial sources, roof texture alignment and visual checkpoint results |
| `docs/campus-roofs.md` and `docs/campus-landscape.md` | Campus-wide model evidence, mesh and imagery QA, canopy derivation and southern coverage |
| `web/reality/data/imagery.json` | Source tiles, permissions, image bounds and roof-to-photo registration |
| `web/data/` | GIS layers and separate ID-keyed height and rank tables, with source notices |
| `data/reference/` | Stable ID registry, exclusions, building-name sources, QA sample and LiDAR manifest |
| `qa/` | Tested desktop views, point-cloud profiles, source-return sample, browser metrics |
| `scripts/` | Source acquisition, GIS processing, release packaging and browser verification |

To rebuild from the cached snapshots, use a GIS Python environment with Shapely 2, pyproj, NumPy, SciPy, laspy and matplotlib, plus the PDAL CLI with EPT support. The audit files list the tested versions and describe how to refresh source data intentionally.

```text
python scripts/buildings.py
python scripts/build_context.py
python scripts/heights_build.py
python scripts/heights_qa.py
python scripts/reality_geometry.py
python scripts/reality_imagery.py
python scripts/campus_roofs.py
python scripts/campus_landscape.py
python scripts/terrain_detail.py
python scripts/landscape_assets.py
python scripts/walk_route.py
python scripts/old_main_facade.py
python scripts/build_walk_profile.py
python scripts/build_facade_templates.py
python scripts/library_wall.py
python scripts/release.py
```

`scripts/release.py` uses Pillow and NumPy to prepare the gallery images and picking masks. It checks the Blender catalog against the campus inventory, recomputes footprint rankings and packages the portable HTML and static website. Include the licensing and attribution information in `web/data/SOURCES.txt` when redistributing the GIS data.

Use the included Playwright acceptance runner with installed Chrome to check a rebuilt release. It starts a local test server, checks the desktop and narrow-screen workflows, blocks external HTTP requests, verifies the standalone copy and saves screenshots.

```powershell
python scripts/check_delivery.py --chrome "C:/Program Files/Google/Chrome/Application/chrome.exe"
python scripts/check_reality.py --chrome "C:/Program Files/Google/Chrome/Application/chrome.exe"
```

## Licence and permission

Copyright (c) 2026 Yanan Wu and Yalin Yang. All rights reserved, see [LICENSE](LICENSE). The repository is public to read, it is not open source.

To use any of the code, models or parameters, first [open an issue](https://github.com/gisyaliny/uca_3d_campus/issues) that says who you are, which parts you need and what for, and wait for written permission. No answer means no permission. Material by others keeps its own terms.

## Third-party notices

Material by others keeps its own terms. This list, [LICENSE](LICENSE), [web/data/SOURCES.txt](web/data/SOURCES.txt) and [web/virtua/CREDITS.txt](web/virtua/CREDITS.txt) hold the notices for the published site.

**Made by**

- [Yanan Wu](https://gisynw.github.io/), UCA Geography: fieldwork class and teaching content
- [Yalin Yang](https://github.com/gisyaliny): campus reconstruction, spatial data, modelling and software

**Used with the author's permission**

- Xiao Huang, [Emory Virtual Campus](https://github.com/alanhuang116/emory-virtual-campus): movement recordings and character animation, riding, vehicles and their paint, asphalt, autumn leaf colours, picture grading, compass, device speed test, icons, fallen leaves, lawn and sunlight

**Models, materials and software**

| Source | Used for | Terms |
|---|---|---|
| [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) | Student and staff figures | MIT |
| [Poly Haven](https://polyhaven.com/license), including para by Rob Tuytel | Ground scans, street seating, picnic tables | CC0 |
| [ambientCG](https://ambientcg.com/) | Scans of fallen leaves | CC0 |
| [Blend Swap](https://blendswap.com/) | Litter bins | CC0 |
| lawn-tree by Charin Rungchaowarat | Trees | CC0 |
| [C. A. Fukuchi, R. K. Fukuchi, M. Duarte](https://doi.org/10.6084/m9.figshare.5722711) | Walking and running recordings, adapted | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| [CMU Graphics Lab](http://mocap.cs.cmu.edu/), Mesh2Motion | Yoga, ball game and gesture recordings | See CREDITS.txt |
| Gregor Quendel, [Free Crowd Cheering Sounds](https://opengameart.org/content/free-crowd-cheering-sounds) | Sound of the stadium crowd, cut and looped | CC BY 4.0 |
| Marcel Padilla, warmarine759 | Splat reference objects | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Three.js, meshoptimizer | Rendering and mesh compression | MIT |
| CesiumJS | Globe | Apache 2.0 |
| Source Sans, Source Serif (Adobe) | Lettering | SIL OFL 1.1 |

**Maps and measurements**

| Source | Used for | Terms |
|---|---|---|
| [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) | Paths, streets, boundary and outdoor furniture | [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) |
| [City of Conway GIS](https://data-conwayargis.opendata.arcgis.com/) | Building footprints | See SOURCES.txt |
| USGS 3D Elevation Program | LiDAR terrain and roof heights, 2023–24 | Public domain |
| Arkansas GIS Office / The Sanborn Map Company | Aerial photography, ADOP 2023 | See SOURCES.txt |
| USDA NAIP | Aerial photography, 2023 and 2025 | Public domain |

**Photographs, and the textures and models derived from them**

| Photographer | Buildings | Terms |
|---|---|---|
| Ronny Willhite | Old Main, Torreyson Library, Student Center, Irby, Donaghey, Estes Stadium | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| U458625 | Thompson Hall, College of Business | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Arraz | Student Center courtyard | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |

Buildings and grounds are interpreted reconstructions, and the football game in UCA Virtue is staged.

This is not an official University of Central Arkansas website. The university's name and marks belong to the university.
