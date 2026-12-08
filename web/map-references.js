(() => {
  const universityMaps = "https://uca.edu/physicalplant/campus/campus-maps/";
  const physicalPlant = "https://uca.edu/physicalplant/files/";
  const maps = [
    {name: "UCA campus map", description: "Find named buildings, recreation fields and Bear Village on the university’s full-color map.", url: physicalPlant + "2023/05/campus-map-color.pdf"},
    {name: "Bear Partners illustrated map", description: "The printed visitor guide that inspired the illustrated Atlas. Gold pins mark Bear Partners benefits. Bear Village appears in a separate inset.", url: "https://static1.squarespace.com/static/6567be0c2d703d1708240a13/t/65dfb6eb58bc4b67d8774c5b/1709160172450/Campus%2BMap.pdf"},
    {name: "Student Center & amphitheater", description: "Find the Ronnie Williams Student Center, its amphitheater and nearby visitor parking. Includes directions from I-40.", url: physicalPlant + "2025/04/StudentCntr.pdf"},
    {name: "Parking lots", description: "Find numbered parking lots and their locations relative to campus buildings.", url: physicalPlant + "2023/05/campus-map-parking-lots.pdf"},
    {name: "Accessible entrances & parking", description: "Locate the accessible building entrances and parking areas marked by UCA Physical Plant.", url: physicalPlant + "2023/05/Campus-Map-ADA.pdf"},
    {name: "Campus shuttle routes", description: "Follow the color-coded shuttle routes and stops shown on the university map.", url: physicalPlant + "2026/08/campus-map-shuttle-route.pdf"},
    {name: "OpenStreetMap streets", description: "Explore campus streets, pedestrian paths and the surrounding Conway neighborhoods.", url: "https://www.openstreetmap.org/#map=16/35.0772/-92.4575", embed: "https://www.openstreetmap.org/export/embed.html?bbox=-92.467%2C35.064%2C-92.449%2C35.087&layer=mapnik"},
    {name: "UCA virtual tour", description: "Choose a stop in the university’s narrated 360° tour, beginning at Alumni Circle.", url: "https://www.youvisit.com/tour/uca/108095"}
  ];

  const dialog = document.createElement("dialog");
  dialog.id = "map-references";
  dialog.setAttribute("aria-labelledby", "map-ref-title");
  dialog.innerHTML = `
    <header class="map-ref-head">
      <h2 id="map-ref-title">Campus maps</h2>
      <button type="button" class="map-ref-close" aria-label="Close campus maps" autofocus>×</button>
    </header>
    <div class="map-ref-tools">
      <label>Choose a map<select id="map-ref-choice"></select></label>
      <div class="map-ref-local-actions">
        <button type="button" class="map-ref-streets">Open offline street plan</button>
        <button type="button" class="map-ref-local">Open offline walking map</button>
      </div>
    </div>
    <div class="map-ref-caption">
      <p id="map-ref-description" aria-live="polite"></p>
      <a class="map-ref-original" target="_blank" rel="noopener noreferrer"></a>
    </div>
    <div class="map-ref-preview"></div>
    <div class="map-ref-source"><a href="${universityMaps}" target="_blank" rel="noopener noreferrer">UCA Physical Plant map directory ↗</a></div>`;
  document.body.append(dialog);

  const choice = dialog.querySelector("select");
  const description = dialog.querySelector("#map-ref-description");
  const original = dialog.querySelector(".map-ref-original");
  const preview = dialog.querySelector(".map-ref-preview");
  const local = dialog.querySelector(".map-ref-local");
  maps.forEach((map, index) => choice.add(new Option(map.name, index)));

  function updatePreview() {
    const map = maps[Number(choice.value)];
    const pdf = map.url.endsWith(".pdf");
    description.textContent = map.description;
    original.href = map.url;
    original.textContent = (pdf ? "Open original PDF" : "Open full screen") + " ↗";
    original.setAttribute("aria-label", original.textContent.replace(" ↗", "") + " • " + map.name + " (new tab)");
    preview.replaceChildren();
    if (!navigator.onLine) {
      const note = document.createElement("p");
      note.textContent = "This map needs an internet connection. Open the offline street plan or walking map to explore campus.";
      preview.append(note);
      return;
    }
    const frame = document.createElement("iframe");
    frame.title = map.name;
    frame.src = pdf ? map.url + "#view=Fit" : (map.embed || map.url);
    frame.allowFullscreen = true;
    preview.append(frame);
  }
  choice.addEventListener("change", updatePreview);
  ["online", "offline"].forEach(event => window.addEventListener(event, () => {
    if (dialog.open) updatePreview();
  }));
  dialog.querySelector(".map-ref-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => preview.replaceChildren());
  const walkingMap = document.getElementById("walk-map-open");
  if (walkingMap) {
    const sync = () => {local.disabled = walkingMap.disabled;};
    sync();
    new MutationObserver(sync).observe(walkingMap, {attributes: true, attributeFilter: ["disabled"]});
    local.addEventListener("click", () => {dialog.close(); walkingMap.click();});
  } else {
    local.hidden = true;
  }
  const streets = dialog.querySelector(".map-ref-streets");
  const basemap = document.getElementById("basemap");
  const plan = document.getElementById("view-plan");
  const atlas = document.getElementById("atlas");
  if (basemap && plan) {
    streets.addEventListener("click", () => {
      dialog.close();
      basemap.value = "map";
      basemap.dispatchEvent(new Event("change", {bubbles: true}));
      plan.click();
      document.getElementById("north")?.click();
    });
  } else if (atlas) {
    streets.addEventListener("click", () => {
      const destination = new URL(atlas.href, document.baseURI);
      destination.searchParams.set("view", "streets");
      location.assign(destination.href);
    });
  } else {
    streets.hidden = true;
  }
  document.addEventListener("click", event => {
    if (!event.target.closest?.("#map-references-open, [data-open-map-references]") || dialog.open) return;
    dialog.showModal();
    updatePreview();
  });
})();
