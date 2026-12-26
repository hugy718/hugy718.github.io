/* "On the map": an old map laid over today's, which zooms from the whole world
   down to single streets. maps.html loads this file when that view is first
   opened, and the map library (MapLibre GL) and the modern map (OpenFreeMap,
   made from OpenStreetMap) only load then too. */
window.createAtlas = async function ({ box, fade, sharper, onPlace }) {
  const LIBRARY = "https://unpkg.com/maplibre-gl@5.24.2/dist/maplibre-gl";
  const STYLE = "https://tiles.openfreemap.org/styles/positron";
  const PLACES = "old-places";
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  if (!document.createElement("canvas").getContext("webgl2")) throw new Error("WebGL 2 is not available");

  const add = (name, values) => new Promise((done, fail) => {
    const element = Object.assign(document.createElement(name), values, { crossOrigin: "anonymous", onload: done, onerror: fail });
    document.head.append(element);
  });
  const [style] = await Promise.all([
    fetch(STYLE).then(answer => { if (!answer.ok) throw new Error("No modern map"); return answer.json(); }),
    window.maplibregl || add("script", { src: LIBRARY + ".js", integrity: "sha384-X6kbdejl82fAIaiA17OIV7LfhWyT6rQvwuUjE6h1+vcrMM+DMjVkzy6lgHDrNksF" }),
    window.maplibregl || add("link", { rel: "stylesheet", href: LIBRARY + ".css", integrity: "sha384-uTttxo/aOKbdE5RlD/SPzSDoDmNvGlUYPjONi2MN/b7c9HPSvW07OIuyP7uL6jxK" }),
  ]);

  // the modern map in the colours of the page
  const COLOURS = {
    background: "#f8f1df", park: "#e3e4c6", water: "#bfd0cd", waterway: "#bfd0cd", landcover_wood: "#e3e4c6",
    landuse_residential: "#f3ead4", building: "#eadfc5", road_area_pier: "#f8f1df", road_pier: "#f8f1df",
  };
  for (const layer of style.layers) {
    const colour = COLOURS[layer.id];
    if (colour) layer.paint[layer.type + "-color"] = colour;
    if (layer.id === "building") layer.paint["fill-outline-color"] = "#d9ccae";
    if (layer.type === "symbol" && layer.paint) layer.paint["text-halo-color"] = "#fcf7ea";
  }

  const map = new maplibregl.Map({
    container: box, style, center: [55, 30], zoom: 1.5, minZoom: 0.5, maxZoom: 18.5,
    dragRotate: false, pitchWithRotate: false, touchPitch: false,
  });
  map.touchZoomRotate.disableRotation();
  map.keyboard.disableRotation();
  map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
  map.addControl(new maplibregl.ScaleControl(), "top-left");
  await new Promise((done, fail) => {
    const late = setTimeout(() => { map.remove(); fail(new Error("The modern map took too long")); }, 30000);
    map.once("load", () => { clearTimeout(late); done(); });
  });

  /* ---------- Cities ---------- */
  map.addSource(PLACES, { type: "geojson", data: { type: "FeatureCollection", features: [] } });
  map.addLayer({
    id: PLACES, type: "circle", source: PLACES, maxzoom: 9,
    paint: { "circle-radius": 7, "circle-color": "#8a2516", "circle-stroke-color": "#fcf7ea", "circle-stroke-width": 2 },
  });
  map.addLayer({
    id: PLACES + "-names", type: "symbol", source: PLACES, maxzoom: 9,
    layout: { "text-field": ["get", "name"], "text-font": ["Noto Sans Bold"], "text-size": 15, "text-variable-anchor": ["left", "right", "top", "bottom"], "text-radial-offset": 0.9 },
    paint: { "text-color": "#8a2516", "text-halo-color": "#fcf7ea", "text-halo-width": 2 },
  });
  for (const layer of [PLACES, PLACES + "-names"]) {
    map.on("click", layer, event => onPlace(event.features[0].properties.name));
    map.on("mouseenter", layer, () => { map.getCanvas().style.cursor = "pointer"; });
    map.on("mouseleave", layer, () => { map.getCanvas().style.cursor = ""; });
  }

  // where a point of the sheet, in thousandths, lies on the earth
  const spot = ({ corners: [a, b, , d] }, [x, y]) => [0, 1].map(i => a[i] + (b[i] - a[i]) * x / 1000 + (d[i] - a[i]) * y / 1000);
  const extent = sheet => sheet.edge.reduce((area, point) => area.extend(spot(sheet, point)), new maplibregl.LngLatBounds());
  const pace = () => calm.matches ? { duration: 0 } : { maxDuration: 3500 };
  let spots = [];

  function places(groups) {
    spots = [...groups].map(([name, sheets]) => ({ name, at: extent(sheets[0]).getCenter().toArray() }));
    map.getSource(PLACES).setData({
      type: "FeatureCollection",
      features: spots.map(({ name, at }) => ({ type: "Feature", properties: { name }, geometry: { type: "Point", coordinates: at } })),
    });
  }

  function everywhere() {
    const area = spots.reduce((area, { at }) => area.extend(at), new maplibregl.LngLatBounds());
    map.fitBounds(area, { padding: 70, maxZoom: 5, ...pace() });
  }

  /* ---------- The old map ---------- */
  let shown = null, layer = null, layers = 0, laid = -1;

  const load = url => new Promise((done, fail) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => done(image);
    image.onerror = fail;
    image.src = url;
  });

  // cut the sheet along its edge and put it in place of the one before
  function lay(sheet, image) {
    const wide = image.naturalWidth, high = image.naturalHeight;
    const scale = Math.min(1, 4096 / wide, 4096 / high, Math.sqrt(16e6 / (wide * high))); // what phones can hold
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(wide * scale);
    canvas.height = Math.round(high * scale);
    const pen = canvas.getContext("2d");
    pen.beginPath();
    for (const [x, y] of sheet.edge) pen.lineTo(x / 1000 * canvas.width, y / 1000 * canvas.height);
    pen.clip();
    pen.drawImage(image, 0, 0, canvas.width, canvas.height);

    const id = "old-map-" + layers++;
    map.addSource(id, { type: "canvas", canvas, animate: false, coordinates: sheet.corners });
    map.addLayer({ id, type: "raster", source: id, paint: { "raster-opacity": fade(), "raster-fade-duration": 0 } }, PLACES);
    clear();
    layer = id;
  }

  function clear() {
    if (!layer) return;
    map.removeLayer(layer);
    map.removeSource(layer);
    layer = null;
  }

  /* Three sizes of picture, about 960px, 1920px and the scan itself. The one that
     suits the size on screen is used: a larger one costs data and looks jagged
     when small, a smaller one looks soft. */
  const sizes = sheet => [sheet.image, sheet.large, sharper(sheet)].filter(Boolean);
  function suits(sheet) {
    const [left, right] = sheet.corners.slice(0, 2).map(corner => map.project(corner));
    const pixels = Math.hypot(right.x - left.x, right.y - left.y) * devicePixelRatio;
    return Math.min(sizes(sheet).length - 1, pixels <= 1200 ? 0 : pixels <= 2400 ? 1 : 2);
  }
  async function use(sheet, size) {
    if (size === laid) return;
    try {
      const image = await load(sizes(sheet)[size]);
      if (shown !== sheet || size === laid) return;
      lay(sheet, image);
      laid = size;
    } catch { /* whatever is there already stays */ }
  }
  map.on("moveend", () => shown && use(shown, suits(shown)));

  async function show(sheet) {
    if (sheet === shown) return;
    const before = shown;
    shown = sheet;
    laid = -1;
    const area = extent(sheet), view = map.getBounds();
    // between maps of one city stay on the same spot, so the years can be compared
    const near = before && before.tags.place[0] === sheet.tags.place[0] && area.contains(map.getCenter())
      && area.getEast() - area.getWest() > (view.getEast() - view.getWest()) * 0.3;
    if (!near) map.fitBounds(area, { padding: 24, ...(before ? pace() : { duration: 0 }) });
    if (!before || before.tags.place[0] !== sheet.tags.place[0]) clear();
    // the gallery picture is there at once, a larger one follows if it is needed
    await use(sheet, 0);
    if (shown === sheet) await use(sheet, suits(sheet));
    if (shown !== sheet) return;
    if (laid < 0) { clear(); shown = null; throw new Error("The scan did not load"); }
  }

  return {
    map, show, places, everywhere,
    reshape: sheet => shown === sheet && layer && map.getSource(layer).setCoordinates(sheet.corners),
    back: () => shown && map.fitBounds(extent(shown), { padding: 24, ...pace() }),
    refade: () => layer && map.setPaintProperty(layer, "raster-opacity", fade()),
  };
};
