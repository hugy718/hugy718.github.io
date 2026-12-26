/* Shift, turn and resize an old map on the modern one, then save its corners to
   data/maps.js. maps.html loads this only when the site is opened with
   tools/edit.ps1 on the owner's computer; visitors never get it. */
(() => {
  const style = document.createElement("style");
  style.textContent = `
    .adjust { display: flex; flex-wrap: wrap; align-items: center; gap: 0 22px; padding: 6px 16px; margin-top: 8px; background: var(--chart); font: 1.0625rem var(--display); }
    .adjust[hidden] { display: none; }
    .adjust label { display: flex; align-items: center; gap: 8px; }
    .adjust input { width: 5.2em; min-height: 34px; padding: 2px 6px; font: 1rem var(--body); font-variant-numeric: lining-nums; color: inherit; background: var(--paper); border: 1px solid var(--soft); }
    .adjust button:disabled { color: #a59d8b; cursor: default; }
    .adjust p { flex: 1 0 100%; margin: 0 0 6px; font: 0.9375rem/1.45 var(--body); color: var(--soft); }`;
  document.head.append(style);

  const make = (name, values) => Object.assign(document.createElement(name), values);
  const button = text => make("button", { type: "button", textContent: text });
  const number = (step, min, max) => make("input", { type: "number", step, min, max });
  const label = (before, input, after) => { const box = make("label"); box.append(before, input, after); return box; };

  const start = button("Adjust"), panel = make("div", { className: "atlas-tools adjust", hidden: true }), hint = make("p");
  hint.setAttribute("role", "status");
  const turn = number(0.1, -180, 180), size = number(0.1, 10, 1000);
  const pinning = button("Pin a point"), panning = button("Move modern map");
  const undo = button("Undo"), reset = button("Back to saved"), save = button("Save");
  panel.append(label("Turn", turn, "°"), label("Size", size, "%"), pinning, panning, undo, reset, save, hint);
  $("atlas-moves").append(start);
  document.querySelector(".atlas-tools").after(panel);

  let it = null, sheet = null, on = false, pin = null, marker = null, picking = false, pan = false, drag = null, word = "";
  const saved = new Map(), steps = new Map(); // for each map: its saved corners, and earlier ones for Undo

  /* ---------- Positions ----------
     Points are pairs in the flat world of the map, so turning and resizing is
     one multiplication of complex numbers. */
  const flat = place => { const { x, y } = maplibregl.MercatorCoordinate.fromLngLat(place); return [x, y]; };
  const round = ([x, y]) => { const { lng, lat } = new maplibregl.MercatorCoordinate(x, y).toLngLat(); return [+lng.toFixed(6), +lat.toFixed(6)]; };
  const plus = (a, b) => [a[0] + b[0], a[1] + b[1]], minus = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const times = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
  const over = (a, b) => { const d = b[0] ** 2 + b[1] ** 2; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
  const now = () => sheet.corners.map(flat);
  const middle = corners => [0, 1].map(i => corners.reduce((sum, corner) => sum + corner[i], 0) / 4);
  const changed = map => saved.has(map) && JSON.stringify(map.corners) !== JSON.stringify(saved.get(map));

  // how far it is turned and resized since it was last saved
  function sinceSaved() {
    const top = corners => minus(flat(corners[1]), flat(corners[0]));
    const [x, y] = over(top(sheet.corners), top(saved.get(sheet)));
    return { turn: Math.atan2(y, x) * 180 / Math.PI, size: Math.hypot(x, y) * 100 };
  }

  function put(corners) {
    sheet.corners = corners.map(round);
    it.reshape(sheet);
    refresh();
  }
  const around = (corners, centre, by) => corners.map(corner => plus(centre, times(by, minus(corner, centre))));
  function remember() { word = ""; steps.get(sheet).push(sheet.corners); }

  function onSheet(point) {
    const [a, b, , d] = now(), side = minus(b, a), down = minus(d, a), to = minus(point, a);
    const area = side[0] * down[1] - side[1] * down[0];
    const x = (to[0] * down[1] - to[1] * down[0]) / area * 1000, y = (side[0] * to[1] - side[1] * to[0]) / area * 1000;
    let inside = false;
    sheet.edge.forEach(([px, py], i) => {
      const [qx, qy] = sheet.edge.at(i - 1);
      if (py > y !== qy > y && x < (qx - px) * (y - py) / (qy - py) + px) inside = !inside;
    });
    return inside;
  }

  /* ---------- Panel ---------- */
  function refresh() {
    panel.hidden = !on || !sheet;
    start.setAttribute("aria-pressed", on);
    if (panel.hidden) return;
    const since = sinceSaved();
    if (document.activeElement !== turn) turn.value = (+since.turn.toFixed(2) || 0).toFixed(2);
    if (document.activeElement !== size) size.value = since.size.toFixed(2);
    pinning.textContent = pin ? "Remove pin" : "Pin a point";
    pinning.setAttribute("aria-pressed", picking);
    panning.setAttribute("aria-pressed", pan);
    undo.disabled = !steps.get(sheet).length;
    reset.disabled = save.disabled = !changed(sheet);
    hint.textContent = word || (picking ? "Click a point of the old map that is already in the right place."
      : pan ? "Dragging moves the modern map. Press the button again to move the old one."
      : pin ? "Drag the old map: it turns and resizes around the pin. Bring a second landmark, far from the pin, into place."
      : "Drag the old map to shift it until one landmark fits. Then pin that point, to turn and resize around it.")
      + (changed(sheet) ? " Not saved yet." : "");
  }

  function unpin() {
    if (marker) marker.remove();
    pin = marker = null;
    picking = false;
  }

  function begin(map) {
    unpin();
    drag = null;
    word = "";
    sheet = map;
    if (!saved.has(map)) { saved.set(map, map.corners); steps.set(map, []); }
    refresh();
  }

  const typed = (input, by) => input.addEventListener("input", () => {
    if (!input.value || !input.checkValidity()) return;
    remember();
    const corners = now();
    put(around(corners, pin || middle(corners), by(+input.value, sinceSaved())));
  });
  typed(turn, (value, since) => { const angle = (value - since.turn) * Math.PI / 180; return [Math.cos(angle), Math.sin(angle)]; });
  typed(size, (value, since) => [value / since.size, 0]);
  for (const input of [turn, size]) input.addEventListener("change", () => { input.blur(); refresh(); });

  pinning.addEventListener("click", () => { word = ""; if (pin) unpin(); else { picking = !picking; pan = false; } refresh(); });
  panning.addEventListener("click", () => { word = ""; pan = !pan; picking = false; refresh(); });
  undo.addEventListener("click", () => { word = ""; put(steps.get(sheet).pop().map(flat)); });
  reset.addEventListener("click", () => { remember(); put(saved.get(sheet).map(flat)); });

  save.addEventListener("click", async () => {
    const map = sheet, corners = map.corners;
    save.disabled = true;
    try {
      const answer = await fetch("save-corners", {
        method: "POST", headers: { "Content-Type": "application/json", "X-Map-Room": "adjust" },
        body: JSON.stringify({ source: map.source, corners }),
      });
      if (!answer.ok) throw new Error(await answer.text());
      saved.set(map, corners);
      word = "Saved in data/maps.js on this computer. The public site changes once this goes through a pull request.";
    } catch (problem) {
      word = "Not saved: " + problem.message + ". Is tools/edit.ps1 still running?";
    }
    refresh();
  });
  addEventListener("beforeunload", event => { if ([...saved.keys()].some(changed)) event.preventDefault(); });

  /* ---------- Dragging ---------- */
  function listen(map) {
    map.on("mousedown", event => {
      if (!on || pan || event.originalEvent.button) return;
      const point = flat(event.lngLat);
      if (!onSheet(point)) return; // beside the old map, the modern one moves as usual
      event.preventDefault();
      if (picking) {
        unpin();
        pin = point;
        marker = new maplibregl.Marker({ color: "#8a2516" }).setLngLat(event.lngLat).addTo(map);
        refresh();
        return;
      }
      if (pin && event.point.dist(map.project(marker.getLngLat())) < 25) return; // too close to turn by
      drag = { point, corners: now(), moved: false };
    });
    map.on("mousemove", event => {
      const point = flat(event.lngLat);
      if (!drag) {
        if (on) map.getCanvas().style.cursor = pan || !onSheet(point) ? "" : picking ? "crosshair" : "move";
        return;
      }
      if (!drag.moved) { remember(); drag.moved = true; }
      put(pin ? around(drag.corners, pin, over(minus(point, pin), minus(drag.point, pin)))
        : drag.corners.map(corner => plus(corner, minus(point, drag.point))));
    });
    addEventListener("mouseup", () => { drag = null; });
  }

  start.addEventListener("click", async () => {
    if (!atlas) return;
    if (!it) { it = await atlas; listen(it.map); }
    on = !on;
    it.map.dragPan.enable(on ? { linearity: 0.3, easing: t => t, maxSpeed: 0, deceleration: 2500 } : {}); // no gliding on after a drag
    if (on) begin(current); else { unpin(); it.map.getCanvas().style.cursor = ""; }
    refresh();
  });
  document.addEventListener("sheet", event => { if (on) begin(event.detail); });
})();
