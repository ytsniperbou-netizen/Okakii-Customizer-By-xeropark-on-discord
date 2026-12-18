(async () => {
  // Looks only: this changes what YOUR browser draws, nothing on the server.
  const KEY = "okakiiTheme", SLOTS = "okakiiSlots", UI = "okakiiUI";
  const AREAS = { all: "Whole site", admin: "Admin pages", trade: "Trading pages" };
  const isTop = window === top, VIDEO = "okakiiVideo_";

  // ---------- settings list: the panel and the import checks are both built from it ----------
  const color = (id, label) => ({ id, label, type: "color" });
  const range = (id, label, min, max, def = 0) => ({ id, label, type: "range", min, max, def });
  const pick = (id, label, options) => ({ id, label, type: "select", options });
  const check = (id, label) => ({ id, label, type: "check" });
  const head = (label) => ({ type: "head", label });
  const fonts = ["Arial", "Verdana", "Trebuchet MS", "Comic Sans MS", "Impact", "Courier New", "Georgia", "Times New Roman", "Consolas", "Segoe UI", "Papyrus", "Brush Script MT", "fantasy", "cursive", "monospace"];
  const TABS = {
    Colors: [head("Main"), color("bg", "Background"), color("text", "Words"), color("heading", "Headings"), color("link", "Links"), color("linkhover", "Link hover"),
      head("Buttons"), color("accent", "Buttons"), color("btntext", "Button words"), color("btnhover", "Button hover"),
      head("Boxes and inputs"), color("box", "Boxes"), color("border", "Borders"), color("input", "Text boxes"), color("inputtext", "Typed words"),
      head("Extras"), color("scroll", "Scrollbar"), color("select", "Highlighted text")],
    Picture: [{ type: "file" }, { id: "image", label: "or paste an image URL", type: "text" },
      pick("layers", "See picture through", [["", "Big outer layers only"], ["all", "Every layer (old way)"]]),
      pick("fit", "Picture fit", [["", "Stretch to corners"], ["cover", "Keep shape (trims edges)"], ["tile", "Repeat (tiles)"]]),
      range("dim", "Darken", 0, 90), range("blur", "Blur", 0, 30), range("bright", "Brightness", 30, 200, 100),
      range("sat", "Color strength", 0, 250, 100), range("hue", "Color spin", 0, 360)],
    Text: [pick("font", "Font", [["", "Default font"], ...fonts.map((f) => [f, f])]), range("fsize", "Word size %", 70, 160, 100),
      range("spacing", "Letter spacing", 0, 8), pick("weight", "Thickness", [["", "Default"], ["300", "Thin"], ["700", "Bold"], ["900", "Extra bold"]]),
      pick("caps", "Letters", [["", "Default"], ["uppercase", "ALL CAPS"], ["lowercase", "all lowercase"], ["capitalize", "Capital Each Word"]]),
      check("italic", "Slanted words"), check("nolines", "No link underlines"), color("glow", "Word glow color"), range("glowsize", "Word glow size", 0, 20)],
    Shapes: [range("clear", "Transparent boxes", 0, 100), range("glass", "Frosted glass", 0, 20), range("round", "Round corners", 0, 30),
      range("bwidth", "Border thickness", 0, 8), range("shadow", "Box shadow", 0, 40), range("size", "Page zoom %", 70, 150, 100),
      range("imground", "Round pictures %", 0, 50), range("imgclear", "Fade pictures", 0, 90), check("noimg", "Hide pictures"),
      check("outline", "Show what is being changed"), check("lift", "Boxes lift on hover"), check("spin", "Pictures spin on hover")],
    Moving: [color("c1", "First color"), color("c2", "Second color"), color("c3", "Third (optional)"),
      check("gword", "Move on headings and links"), check("gtext", "Move on all paragraphs"), check("gbtn", "Move on buttons"),
      check("gbg", "Move on background"), check("gborder", "Move on box borders"), check("gscroll", "Move on scrollbar"),
      range("speed", "Speed", 1, 10, 5), range("angle", "Direction", 0, 360, 90)],
    Effects: [pick("fx", "Falling stuff", [["", "None"], ["snow", "Snow"], ["rain", "Rain"], ["stars", "Twinkling stars"], ["bubbles", "Bubbles"], ["confetti", "Confetti"]]),
      color("fxcolor", "Effect color"), range("fxamount", "Amount", 10, 250, 80), range("fxspeed", "Effect speed", 1, 10, 4),
      pick("trail", "Mouse trail", [["", "None"], ["dots", "Dots"], ["sparkles", "Sparkles"], ["hearts", "Hearts"]]),
      pick("cursor", "Cursor", [["", "Normal"], ["crosshair", "Crosshair"], ["⭐", "Star"], ["💖", "Heart"], ["🗡️", "Sword"], ["👻", "Ghost"]])],
  };
  const GRADS = ["bg", "text", "heading", "link", "linkhover", "accent", "btntext", "btnhover", "box", "border", "input", "scroll", "glow", "fxcolor", "ebg", "etext", "eborder", "pbg", "paccent"];
  const expand = (list) => list.filter((d) => d.id).flatMap((d) => GRADS.includes(d.id) ? [d, color(d.id + "2", "Second color"), check(d.id + "M", "Moving")] : [d]);
  const PANEL = [head("Look of this menu"), color("pbg", "Menu color"), color("paccent", "Menu buttons"), color("ptext", "Menu words"),
    range("pwidth", "Menu width", 300, 560, 370), range("pclear", "Menu see-through", 0, 60), range("pround", "Menu corners", 0, 30, 14),
    range("psize", "Menu text size", 11, 17, 13), pick("pfont", "Menu font", [["", "Default"], ...fonts.map((f) => [f, f])]),
    head("The Customize button"), { id: "plabel", label: "Button name", type: "text" },
    pick("pcorner", "Button spot", [["", "Bottom left"], ["br", "Bottom right"], ["tl", "Top left"], ["tr", "Top right"]])];
  const DROPS = [check("dropon", "Watch this page for new items"), { id: "droppattern", label: "Item link contains (default: catalog)", type: "text" },
    pick("dropsound", "Sound", [["", "Ding"], ["chime", "Chime"], ["bell", "Bell"]]), range("dropvol", "Volume", 1, 100, 60),
    check("dropreload", "Reload the page to check"), range("dropsecs", "Reload every (seconds)", 10, 300, 30)];
  const ELEMENT = [color("ebg", "Fill color"), color("etext", "Word color"), color("eborder", "Border color"),
    range("eclear", "See-through", 0, 100), range("eround", "Round corners", 0, 60), range("esize", "Size %", 30, 200, 100),
    range("ex", "Move left / right", -300, 300), range("ey", "Move up / down", -300, 300),
    check("emove", "Moving colors fill"), check("ehide", "Hide it")];
  const DEFS = expand(Object.values(TABS).flat()), PARTS = expand(ELEMENT), MENU = [...expand(PANEL), ...DROPS];
  const PRESETS = {
    Dark: ["#121212", "#e6e6e6", "#ffffff", "#7ab8ff", "#333333", "#ffffff", "#1e1e1e", "#444444"],
    Ocean: ["#06283d", "#dff6ff", "#47b5ff", "#8ff0e0", "#1363df", "#ffffff", "#0b3c5d", "#47b5ff"],
    Pink: ["#ffe3f1", "#5a1038", "#d6006c", "#b0008e", "#ff5fa8", "#ffffff", "#ffc2e0", "#ff5fa8"],
    Neon: ["#0a0014", "#e8fbff", "#39ff14", "#00f0ff", "#ff00d4", "#ffffff", "#1a0033", "#ff00d4"],
    Forest: ["#14241a", "#e4f2e1", "#a8e063", "#7fd1ae", "#3f7d3a", "#ffffff", "#1f3a29", "#5a8f4e"],
    Sunset: ["#2b1233", "#ffe8d6", "#ffb347", "#ff7e79", "#e4572e", "#ffffff", "#4a1e4f", "#ff8c42"],
    Retro: ["#000080", "#ffffff", "#ffff00", "#00ffff", "#c0c0c0", "#000000", "#0000aa", "#ffffff"],
  };
  const PRESET_KEYS = ["bg", "text", "heading", "link", "accent", "btntext", "box", "border"];

  // ---------- checking values (saved, typed or imported) ----------
  const HEX = /^#[0-9a-f]{6}$/i;
  function valid(d, v) {
    if (typeof v !== "string") return false;
    if (v === "") return true;
    if (d.type === "color") return HEX.test(v);
    if (d.type === "range") return Number(v) >= d.min && Number(v) <= d.max;
    if (d.type === "check") return v === "1";
    if (d.type === "select") return d.options.some(([o]) => o === v);
    return true;
  }
  const goodSel = (s) => {
    if (typeof s !== "string" || /[{}<@;]/.test(s)) return false;
    try { document.createDocumentFragment().querySelector(s); return true; } catch { return false; }
  };
  function clean(t) {
    const out = {};
    for (const d of DEFS) if (valid(d, t?.[d.id])) out[d.id] = t[d.id];
    if (typeof t?.custom === "string") out.custom = t.custom;
    if (Array.isArray(t?.rules)) out.rules = t.rules.filter((r) => goodSel(r?.sel)).map((r) =>
      Object.fromEntries([["sel", r.sel], ...PARTS.filter((d) => valid(d, r[d.id])).map((d) => [d.id, r[d.id]])]));
    return out;
  }

  // ---------- storage (shared by okakii.lol and its subdomains) ----------
  const read = async (k) => { try { return (await chrome.storage.local.get(k))[k]; } catch { return undefined; } };
  const write = async (k, v) => { try { await chrome.storage.local.set({ [k]: v }); return true; } catch { return false; } };
  let saved = await read(KEY);
  if (!saved) try { saved = JSON.parse(localStorage.getItem("okakiiTheme")); } catch {}
  saved ||= {};
  let slots = (await read(SLOTS)) || {};
  const ui = (await read(UI)) || {};
  const undo = [];
  let lastUndo = 0;
  const remember = () => { // one undo step per burst of changes
    if (Date.now() - lastUndo > 800) { undo.push(JSON.stringify(saved)); if (undo.length > 20) undo.shift(); }
    lastUndo = Date.now();
  };
  let pending = 0;
  const flush = () => { clearTimeout(pending); pending = 0; return write(KEY, saved); };
  const save = () => { clearTimeout(pending); pending = setTimeout(flush, 250); };
  addEventListener("pagehide", () => pending && flush());

  const here = () => {
    const p = location.pathname.toLowerCase();
    return p.includes("admin") ? "admin" : p.includes("trad") ? "trade" : "all";
  };
  // Area settings win over "Whole site" wherever they're filled in.
  function current() {
    const a = here(), base = saved.all || {}, own = a === "all" ? {} : saved[a] || {};
    const t = { ...base, ...Object.fromEntries(Object.entries(own).filter(([, v]) => v)) };
    t.rules = a === "all" ? base.rules || [] : [...(base.rules || []), ...(own.rules || [])];
    // Troubleshooting: leave out whole groups of settings.
    const skip = ui.skip || {};
    for (const [name, defs] of Object.entries(TABS)) if (skip[name]) {
      for (const d of expand(defs)) delete t[d.id];
      if (name === "Picture") { delete t.upload; delete t.image; }
    }
    t.videoArea = own.video ? a : base.video ? "all" : "";
    if (!t.videoArea) delete t.video;
    if (skip.Picture) delete t.video;
    if (t.upload?.startsWith("data:image/gif")) delete t.upload; // GIFs are no longer supported
    if (skip.Pick) t.rules = [];
    if (skip.CSS) delete t.custom;
    return t;
  }

  // ---------- building the CSS ----------
  const fade = (hex, clear) => hex + Math.round(255 * (1 - (Number(clear) || 0) / 100)).toString(16).padStart(2, "0");
  const WRAP = "body,main,#app,#root,#__next,[class*=wrapper],[class*=container],[class*=layout],[class*=page]";
  const BOX = "[class*=card],[class*=panel],[class*=modal],nav,table";
  const BTN = "button,input[type=submit],.btn,a[class*=btn]";
  const INPUT = "input:not([type=submit]):not([type=checkbox]):not([type=radio]):not([type=range]),textarea,select";
  const BOOST = ":not(#_a#_b#_c)"; // beats the more general rules
  const KEYFRAMES = `@property --okk-x{syntax:"<percentage>";inherits:false;initial-value:0%}@property --okk-a{syntax:"<angle>";inherits:false;initial-value:0deg}@keyframes okk-flow{to{--okk-x:200%}}@keyframes okk-turn{to{--okk-a:360deg}}`;

  const spin = (speed) => `animation:okk-flow ${11 - speed}s linear infinite,okk-turn ${11 - speed}s linear infinite!important`;
  // A "paint" is either one color or a gradient, which may move.
  function paint(t, id) {
    const a = t[id], b = t[id + "2"];
    return a && b ? { colors: [a, b], move: t[id + "M"] === "1", first: a } : { solid: a || "", first: a || "" };
  }
  // The pieces of a gradient background. Moving ones run along one axis so there's no seam.
  function gradient(p, angle, speed, clear) {
    const c = p.colors.map((x) => fade(x, clear));
    if (!p.move) return { image: `linear-gradient(${angle}deg,${c})`, size: "auto", pos: "0 0", anim: "" };
    const side = (angle > 45 && angle <= 135) || (angle > 225 && angle <= 315);
    const at = angle > 180 ? "calc(200% - var(--okk-x))" : "var(--okk-x)";
    return { image: `linear-gradient(${side ? 90 : 180}deg,${[...c, c[0]]})`, size: "200% 200%",
      pos: side ? `${at} 0` : `0 ${at}`,
      anim: spin(speed) };
  }

  // Big pictures are turned into a short blob address once, instead of pasting megabytes into the style.
  const blobs = new Map();
  function short(src) {
    if (!src || !src.startsWith("data:") || src.length < 300000) return src;
    if (!blobs.has(src)) {
      try {
        const [head, body] = src.split(",");
        const bin = atob(body), bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        blobs.set(src, URL.createObjectURL(new Blob([bytes], { type: head.slice(5, head.indexOf(";")) })));
      } catch { blobs.set(src, src); }
    }
    return blobs.get(src);
  }

  const WRAPC = "[class*=wrapper],[class*=container],[class*=layout],[class*=page]";
  let needTags = false, clearAmt = 0, wrapOn = false, boxMark = false;
  function css(t) {
    needTags = false; wrapOn = false; boxMark = false;
    let out = KEYFRAMES;
    const rule = (sel, body) => { out += `${sel}{${body}}`; };
    const n = (id, def = 0) => (t[id] === undefined || t[id] === "" ? def : Number(t[id]));
    const angle = n("angle", 90), speed = n("speed", 5);
    const moving = t.c1 && t.c2 ? { colors: [t.c1, t.c2, t.c3].filter(Boolean), move: true, first: t.c1 } : null;
    // Own gradient first, then the Moving tab, then the plain color.
    const get = (id, flag) => { const p = paint(t, id); return !p.colors && t[flag] && moving ? moving : p; };
    const fill = (p, clear = 0) => {
      if (!p.colors) return `background-color:${fade(p.solid, clear)}!important`;
      const g = gradient(p, angle, speed, clear);
      return `background:${g.image} ${g.pos}/${g.size} repeat!important;${g.anim}`;
    };
    const edge = (p, width) => `border-style:solid!important;border-width:${width}px!important;border-image:linear-gradient(${p.move ? "var(--okk-a)" : angle + "deg"},${p.colors}) 1!important;${p.move ? spin(speed) : ""}`;
    // Gradient words: painted only on elements tagged as holding text, over their own background.
    const words = (sel, p, under) => {
      needTags = true;
      const g = gradient(p, angle, speed);
      const u = under?.colors ? gradient(under, angle, speed) : null;
      rule(sel, `background-image:${g.image},${u ? u.image : "var(--okk-own,linear-gradient(#0000,#0000))"}!important;background-size:${g.size},${u ? u.size : "auto"}!important;background-position:${g.pos},${u ? u.pos : "0 0"}!important;-webkit-background-clip:text,border-box!important;background-clip:text,border-box!important;-webkit-text-fill-color:transparent!important;${g.anim}`);
    };

    const image = short(isTop ? t.upload : "") || t.image, video = isTop && t.video === "1";
    const bg = get("bg", "gbg");
    const bgLayer = bg.colors && (!image || (t.gbg && moving));
    if (bg.first) rule("html,body", `background-color:${bg.first}!important`);
    if (image || bgLayer || video) {
      // The background lives on its own layer so it can be blurred and recolored.
      rule("html", `background-color:${bg.first || "#000"}!important;min-height:100%`);
      rule("body,main,#app,#root,#__next", "background:transparent!important");
      if (t.layers === "all") rule(WRAPC, "background-color:transparent!important");
      else { wrapOn = true; rule(`[data-okk-wrap]${BOOST}`, "background-color:transparent!important"); }
      let layer = `content:"";position:fixed;inset:${-2 * n("blur")}px;z-index:-1;pointer-events:none;`;
      const shade = `rgba(0,0,0,${n("dim") / 100})`;
      if (bgLayer) layer += `${fill(bg)};`;
      else {
        const size = t.fit === "cover" ? "cover" : t.fit === "tile" ? "auto" : "100% 100%";
        layer += `background:linear-gradient(${shade},${shade}),url(${JSON.stringify(image)}) center/${size} ${t.fit === "tile" ? "repeat" : "no-repeat"}!important;`;
      }
      const bright = bgLayer ? (n("bright", 100) - n("dim")) * (t.gbg && moving && (t.gword || t.gtext) ? 0.35 : 1) : n("bright", 100);
      const parts = [n("blur") && `blur(${n("blur")}px)`, bright !== 100 && `brightness(${bright}%)`, n("sat", 100) !== 100 && `saturate(${n("sat", 100)}%)`, n("hue") && `hue-rotate(${n("hue")}deg)`].filter(Boolean);
      if (parts.length) layer += `filter:${parts.join(" ")}`;
      if (!video) rule("html::before", layer);
    }

    const text = get("text", "gtext"), heading = get("heading", "gword"), link = get("link", "gword");
    const btntext = paint(t, "btntext"), accent = get("accent", "gbtn"), hover = paint(t, "linkhover"), btnhover = paint(t, "btnhover");
    if (text.first) rule("body,body *", `color:${text.first}!important`);
    if (t.font) rule("body,body *:not(i):not([class*=icon])", `font-family:"${t.font}"!important`.replace(/"(fantasy|cursive|monospace)"/, "$1"));
    if (n("fsize", 100) !== 100) { needTags = true; rule("[data-okk]:not([data-okk] *)", `zoom:${n("fsize", 100) / 100}`); }
    if (n("spacing")) rule("body,body *", `letter-spacing:${n("spacing")}px!important`);
    if (t.weight) rule("body,body *", `font-weight:${t.weight}!important`);
    if (t.caps) rule("body,body *", `text-transform:${t.caps}!important`);
    if (t.italic) rule("body,body *", "font-style:italic!important");
    if (t.nolines) rule("body a,body a:hover", "text-decoration:none!important");
    if (n("glowsize")) {
      const [a, b] = paint(t, "glow").colors || [t.glow || "#ffffff"];
      // Gradient words are see-through, so a text shadow would cover them; use a filter there.
      const size = n("glowsize");
      rule("body,body *", `text-shadow:0 0 ${size}px ${a}${b ? `,0 0 ${size * 2}px ${b}` : ""}!important`);
      rule(`[data-okk]${BOOST}`, "text-shadow:none!important");
      rule(`[data-okk]:not([data-okk] *)`, `filter:drop-shadow(0 0 ${size / 3}px ${a})${b ? ` drop-shadow(0 0 ${size / 2}px ${b})` : ""}`);
    }

    const box = get("box");
    clearAmt = box.first ? 0 : n("clear"); // with no box color picked, fade each box's own color instead
    // The box color only goes on boxes that already have a visible background, so empty containers don't turn into solid blocks.
    if (box.first) { boxMark = true; rule(`:is(${BOX})[data-okk-orig]:not([data-okk-orig=none])${BOOST}`, fill(box, t.clear)); }
    if (n("glass")) rule(BOX, `backdrop-filter:blur(${n("glass")}px)!important`);
    if (n("bwidth")) rule(BOX, `border-style:solid!important;border-width:${n("bwidth")}px!important`);
    const border = get("border", "gborder");
    if (border.colors) rule(BOX, edge(border, Math.max(n("bwidth"), 2)));
    else if (border.solid) rule(`${BOX},input,textarea,select,button`, `border-color:${border.solid}!important`);
    if (n("shadow")) rule(BOX, `box-shadow:0 ${n("shadow") / 4}px ${n("shadow")}px #000a!important`);
    if (n("round")) rule(`${BOX},img,input,button,.btn`, `border-radius:${n("round")}px!important`);
    const input = paint(t, "input");
    if (input.first) rule(`body :is(${INPUT})`, fill(input, t.clear));
    if (t.inputtext) rule(`body :is(${INPUT})`, `color:${t.inputtext}!important`);

    if (heading.first) rule("body :is(h1,h2,h3,h4,h1 *,h2 *,h3 *,h4 *)", `color:${heading.first}!important`);
    if (link.first) rule("body :is(a,a *)", `color:${link.first}!important`);
    if (accent.first) rule(`body :is(${BTN})`, fill(accent, t.clear));
    if (btntext.first) rule(`body :is(${BTN},button *,.btn *)`, `color:${btntext.first}!important`);
    if (btnhover.first) rule(`body :is(${BTN}):hover`, fill(btnhover));

    for (const [kind, p] of [["text", text], ["head", heading], ["link", link], ["btn", btntext]]) {
      let use = p.colors ? p : !p.solid && text.colors ? text : null;
      if (kind === "btn" && !p.first && accent.colors) { // no button word color chosen
        rule(`body [data-okk="btn"]${BOOST}`, "color:#fff!important;-webkit-text-fill-color:#fff!important;text-shadow:0 0 3px #000!important");
        continue;
      }
      if (!use) continue;
      words(`[data-okk="${kind}"]${BOOST}`, use);
      if (kind === "btn") words(`[data-okk="btn"]:is(${BTN})${BOOST}`, use, accent);
      if (moving && bgLayer && t.gbg && use === moving) rule(`[data-okk="${kind}"]:not([data-okk] *)`, "filter:drop-shadow(0 0 1px #fff) drop-shadow(0 0 2px #fff)");
    }
    if (hover.first) {
      const sel = `:is([data-okk="link"]:hover,a:hover [data-okk="link"])${BOOST}:hover`;
      rule("body a:hover,body a:hover *", `color:${hover.first}!important`);
      if (hover.colors) { words(`body a:hover [data-okk]${BOOST},[data-okk="link"]:hover${BOOST}`, hover); }
      else rule(`body a:hover [data-okk]${BOOST},[data-okk="link"]:hover${BOOST}`, `-webkit-text-fill-color:${hover.solid}!important`);
    }
    // Anything inside a gradient element that isn't tagged yet keeps a visible color.
    if (needTags) rule("[data-okk] > :not([data-okk])", "-webkit-text-fill-color:currentcolor");

    if (n("size", 100) !== 100) rule("body", `zoom:${n("size", 100) / 100}`);
    if (n("imground")) rule("body img", `border-radius:${n("imground")}%!important`);
    if (n("imgclear")) rule("body img", `opacity:${1 - n("imgclear") / 100}!important`);
    if (t.outline) {
      rule(`[data-okk-orig]:not([data-okk-orig=none])${BOOST}`, "outline:2px dashed red!important");
      rule(`[data-okk-wrap]${BOOST}`, "outline:3px dashed dodgerblue!important;outline-offset:-3px");
    }
    if (t.noimg) rule("body img", "visibility:hidden!important");
    if (t.lift) { rule(BOX, "transition:translate .2s"); rule("[class*=card]:hover", "translate:0 -6px"); }
    if (t.spin) { rule("body img", "transition:rotate .6s"); rule("body img:hover", "rotate:360deg"); }

    const scroll = get("scroll", "gscroll");
    if (scroll.first) {
      rule("::-webkit-scrollbar", "width:12px;height:12px");
      rule("::-webkit-scrollbar-thumb", `background:${scroll.colors ? `linear-gradient(${scroll.colors})` : scroll.solid};border-radius:8px`);
    }
    if (t.select) rule("::selection", `background:${t.select}!important;-webkit-text-fill-color:#fff`);
    if (t.cursor === "crosshair") rule("body,body *", "cursor:crosshair!important");
    else if (t.cursor) {
      const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'><text y='26' font-size='26'>${t.cursor}</text></svg>`;
      rule("body,body *", `cursor:url("data:image/svg+xml,${encodeURIComponent(svg)}") 4 4,auto!important`);
    }

    // Parts you picked by clicking on them.
    for (const r of t.rules || []) {
      const sel = `:is(${r.sel})${BOOST}`;
      const rp = (id) => paint(r, id);
      const ebg = r.emove && moving && !rp("ebg").colors ? moving : rp("ebg"), eborder = rp("eborder"), etext = rp("etext");
      let body = "";
      if (ebg.first) body += `${fill(ebg, r.eclear)};`;
      else if (Number(r.eclear)) body += `opacity:${1 - Number(r.eclear) / 100}!important;`;
      if (eborder.colors) body += `${edge(eborder, 2)};`;
      else if (eborder.solid) body += `border:2px solid ${eborder.solid}!important;`;
      if (Number(r.eround)) body += `border-radius:${Number(r.eround)}px!important;`;
      if (r.esize && r.esize !== "100") body += `scale:${Number(r.esize) / 100};`;
      if (Number(r.ex) || Number(r.ey)) body += `translate:${Number(r.ex) || 0}px ${Number(r.ey) || 0}px!important;`;
      if (r.ehide && !/^(html|body)$/.test(r.sel)) body += "display:none!important;";
      if (body) rule(sel, body);
      if (etext.first) rule(`${sel},${sel} *`, `color:${etext.first}!important;-webkit-text-fill-color:${etext.first}!important`);
      if (etext.colors) {
        words(`:is(${r.sel}) [data-okk]${BOOST}${BOOST}`, etext);
        words(`:is(${r.sel})[data-okk]${BOOST}${BOOST}`, etext, ebg);
      }
    }
    return out + (t.custom || "");
  }

  // Mark the elements that directly hold text, noting their own background first.
  const untag = () => document.querySelectorAll("[data-okk]").forEach((el) => { el.removeAttribute("data-okk"); el.style.removeProperty("--okk-own"); });
  function tag() {
    if (!needTags || !document.body) return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), found = new Set();
    for (let node; (node = walker.nextNode()); ) {
      const el = node.parentElement;
      if (el && node.data.trim() && !el.hasAttribute("data-okk") && !el.closest("script,style,noscript,select,textarea,svg") && !el.matches("[class*=icon]")) found.add(el);
    }
    for (const el of found) {
      const own = getComputedStyle(el).backgroundImage;
      if (own !== "none") el.style.setProperty("--okk-own", own);
      el.setAttribute("data-okk", el.closest(BTN) ? "btn" : el.closest("a") ? "link" : el.closest("h1,h2,h3,h4") ? "head" : "text");
    }
  }

  // The background video lives in its own element, behind the page.
  let vEl = null, vArea = "", vBusy = false;
  async function syncVideo() {
    if (!isTop || vBusy) return;
    const want = theme.video === "1" ? theme.videoArea : "";
    if (!want) { if (vEl) { vEl.remove(); vEl = null; } vArea = ""; return; }
    if (vArea !== want) {
      vBusy = true;
      try {
        const data = await read(VIDEO + want);
        vEl?.remove(); vEl = null;
        if (!data) return;
        vEl = document.createElement("video");
        Object.assign(vEl, { muted: true, loop: true, autoplay: true, playsInline: true, src: short(data) });
        vEl.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none";
        document.documentElement.appendChild(vEl);
        vEl.play().catch(() => {});
        vArea = want;
      } finally { vBusy = false; }
    }
    if (!vEl) return;
    const n = (id, def = 0) => (theme[id] === undefined || theme[id] === "" ? def : Number(theme[id]));
    vEl.style.objectFit = theme.fit === "" || theme.fit === undefined ? "fill" : "cover";
    const f = [n("blur") && `blur(${n("blur")}px)`, `brightness(${n("bright", 100) - n("dim")}%)`, n("sat", 100) !== 100 && `saturate(${n("sat", 100)}%)`, n("hue") && `hue-rotate(${n("hue")}deg)`].filter(Boolean);
    vEl.style.filter = f.join(" ");
    if (vEl.paused) vEl.play().catch(() => {});
  }

  // Only the big outer layers near the top of the page get cleared, not things like item containers.
  function markWrappers() {
    if (!wrapOn) { document.querySelectorAll("[data-okk-wrap]").forEach((e) => e.removeAttribute("data-okk-wrap")); return; }
    for (const el of document.querySelectorAll(WRAPC)) {
      let depth = 0;
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) depth++;
      const r = el.getBoundingClientRect();
      el.toggleAttribute("data-okk-wrap", depth <= 4 && r.width >= innerWidth * 0.4 && r.height >= innerHeight * 0.4);
    }
  }

  // Makes boxes see-through by lowering the opacity of the color they already have.
  function fadeBoxes() {
    if (!clearAmt && !boxMark) {
      document.querySelectorAll("[data-okk-orig]").forEach((el) => {
        if (el.dataset.okkOrig !== "none") {
          const was = el.dataset.okkInline; // put back a color the site set directly on the element
          if (was) el.style.setProperty("background-color", was.replace(/ !important$/, ""), was.endsWith("!important") ? "important" : "");
          else el.style.removeProperty("background-color");
        }
        el.removeAttribute("data-okk-orig"); el.removeAttribute("data-okk-inline");
      });
      return;
    }
    for (const el of document.querySelectorAll(BOX)) {
      if (!el.hasAttribute("data-okk-orig")) {
        el.setAttribute("data-okk-inline", el.style.getPropertyValue("background-color") + (el.style.getPropertyPriority("background-color") ? " !important" : ""));
        const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
        const alpha = m ? (m.length > 3 ? Number(m[3]) : 1) : 0;
        el.setAttribute("data-okk-orig", m && alpha > 0 ? `${m[0]},${m[1]},${m[2]},${alpha}` : "none");
      }
      const o = el.dataset.okkOrig;
      if (clearAmt && o !== "none") {
        const [r, g, b, a] = o.split(",");
        el.style.setProperty("background-color", `rgba(${r},${g},${b},${(a * (1 - clearAmt / 100)).toFixed(3)})`, "important");
      }
    }
  }

  const style = document.createElement("style");
  document.documentElement.appendChild(style);
  let theme = {};
  function apply() {
    theme = ui.off ? {} : current();
    if (ui.off) { needTags = false; clearAmt = 0; wrapOn = false; boxMark = false; }
    const next = ui.off ? "" : css(theme);
    if (style.textContent !== next) { untag(); style.textContent = next; }
    tag(); // also catches words the site adds later
    markWrappers();
    fadeBoxes();
    syncVideo();
  }

  try {
    chrome.storage.onChanged.addListener((c) => {
      if (c[KEY] && !pending) { saved = c[KEY].newValue || {}; apply(); }
      if (Object.keys(c).some((k) => k.startsWith(VIDEO))) vArea = "";
      if (c[SLOTS]) slots = c[SLOTS].newValue || {};
    });
  } catch {}
  apply();
  setInterval(apply, 500); // catches page changes that don't reload
  if (!isTop) return; // embedded frames get the colors only

  // ---------- effects ----------
  const fxHost = document.createElement("div");
  fxHost.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483646";
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "width:100%;height:100%";
  fxHost.attachShadow({ mode: "open" }).appendChild(canvas);
  document.documentElement.appendChild(fxHost);
  const g = canvas.getContext("2d");
  let bits = [], trail = [], kind = "";
  const rand = (a, b) => a + Math.random() * (b - a);
  const bit = () => ({ x: rand(0, innerWidth), y: rand(0, innerHeight), r: rand(1, 4), s: rand(0.4, 1.4), p: rand(0, 6), hue: rand(0, 360) });
  addEventListener("mousemove", (e) => {
    if (theme.trail) trail.push({ x: e.clientX, y: e.clientY, life: 1 });
    if (trail.length > 60) trail.shift();
  }, true);
  (function frame(now) {
    requestAnimationFrame(frame);
    if (canvas.width !== innerWidth || canvas.height !== innerHeight) { canvas.width = innerWidth; canvas.height = innerHeight; }
    g.clearRect(0, 0, canvas.width, canvas.height);
    const fx = theme.fx || "", count = fx ? Number(theme.fxamount || 80) : 0;
    if (fx !== kind) { bits = []; kind = fx; }
    while (bits.length < count) bits.push(bit());
    bits.length = count;
    const v = Number(theme.fxspeed || 4) / 3, c = theme.fxcolor, c2 = theme.fxcolor2 || c;
    for (const b of bits) {
      if (fx === "snow") { b.y += b.s * v; b.x += Math.sin(now / 900 + b.p) * 0.4; }
      if (fx === "rain") b.y += (6 + b.s * 4) * v;
      if (fx === "bubbles") { b.y -= b.s * v; b.x += Math.sin(now / 700 + b.p) * 0.5; }
      if (fx === "confetti") { b.y += b.s * v * 1.5; b.x += Math.sin(now / 400 + b.p); b.p += 0.03; }
      if (b.y > innerHeight + 10) { b.y = -10; b.x = rand(0, innerWidth); }
      if (b.y < -10) { b.y = innerHeight + 10; b.x = rand(0, innerWidth); }
      g.globalAlpha = fx === "stars" ? 0.5 + 0.5 * Math.sin((now / 500) * v + b.p * 3) : 0.85;
      g.fillStyle = g.strokeStyle = (b.p > 3 ? c2 : c) || (fx === "confetti" ? `hsl(${b.hue},90%,60%)` : fx === "rain" ? "#8cc8ff" : "#ffffff");
      g.beginPath();
      if (fx === "rain") { g.moveTo(b.x, b.y); g.lineTo(b.x, b.y + 12); g.stroke(); }
      else if (fx === "confetti") g.fillRect(b.x, b.y, b.r * 2.5, b.r * 2.5 * Math.abs(Math.cos(b.p)));
      else { g.arc(b.x, b.y, fx === "bubbles" ? b.r * 3 : b.r, 0, 7); fx === "bubbles" ? g.stroke() : g.fill(); }
    }
    trail = theme.trail ? trail.filter((d) => (d.life -= 0.035) > 0) : [];
    for (const d of trail) {
      g.globalAlpha = d.life;
      g.fillStyle = (d.life > 0.5 ? theme.fxcolor : theme.fxcolor2 || theme.fxcolor) || theme.c1 || "#ffb703";
      if (theme.trail === "dots") { g.beginPath(); g.arc(d.x, d.y, 6 * d.life, 0, 7); g.fill(); }
      else { g.font = `${8 + 12 * d.life}px sans-serif`; g.fillText(theme.trail === "hearts" ? "♥" : "✦", d.x, d.y + (1 - d.life) * 20); }
    }
    g.globalAlpha = 1;
  })(0);

  // ---------- the panel ----------
  const host = document.createElement("div");
  host.style.cssText = "position:fixed;left:0;top:0;z-index:2147483647";
  const root = host.attachShadow({ mode: "open" });
  const escape = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  const control = (d) => {
    if (d.type === "head") return `<h4>${d.label}</h4>`;
    if (d.type === "color") {
      const row = (id, label, extra) => `<label>${label}<span class="pair"><input type="text" data-id="${id}" placeholder="#------" maxlength="7"><input type="color" data-for="${id}">${extra}<button class="x" data-clear="${id}" title="Clear">×</button></span></label>`;
      if (!GRADS.includes(d.id)) return row(d.id, d.label, "");
      return row(d.id, d.label, `<button class="x" data-grad="${d.id}" title="Make it a gradient">◐</button>`) +
        `<div class="grad" data-row="${d.id}" hidden>${row(d.id + "2", "Second color", "")}<label>Moving<input type="checkbox" data-id="${d.id}M"></label></div>`;
    }
    if (d.type === "range") return `<label>${d.label}<span class="pair"><input type="range" data-id="${d.id}" min="${d.min}" max="${d.max}"><output></output></span></label>`;
    if (d.type === "select") return `<label>${d.label}<select data-id="${d.id}">${d.options.map(([v, n]) => `<option value="${v}">${n}</option>`).join("")}</select></label>`;
    if (d.type === "check") return `<label>${d.label}<input type="checkbox" data-id="${d.id}"></label>`;
    if (d.type === "text") return `<input type="text" data-id="${d.id}" placeholder="${d.label}">`;
    return `<div>Background picture or video (PNG, JPG, WebP, MP4, WebM)<input type="file" accept="image/png,image/jpeg,image/webp,video/mp4,video/webm"></div><button id="nopic">Remove picture</button><div class="note" id="picnote"></div>`;
  };
  const TABNAMES = [...Object.keys(TABS), "Pick", "Themes", "Drops", "Menu"];
  root.innerHTML = `<style>
    * { font:13px system-ui,sans-serif; box-sizing:border-box; margin:0; }
    [hidden] { display:none !important; }
    button { border:0; border-radius:8px; padding:6px 10px; background:#ffb703; color:#1b1b1f; font-weight:700; cursor:pointer; }
    #open { position:fixed; left:16px; bottom:16px; border-radius:999px; padding:9px 16px; }
    #panel { position:fixed; width:370px; max-height:82vh; display:flex; flex-direction:column; background:#1b1b1f; color:#fff; border-radius:14px; box-shadow:0 8px 40px #000a; overflow:hidden; }
    header { display:flex; gap:6px; align-items:center; padding:10px 12px; background:#2a2a31; cursor:move; user-select:none; }
    header b { flex:1; font-size:14px; }
    nav { display:flex; flex-wrap:wrap; gap:4px; padding:8px 12px 0; }
    nav button, header button { background:#3a3a44; color:#fff; }
    nav button.on { background:#ffb703; color:#1b1b1f; }
    #area { margin:8px 12px 0; }
    section { padding:10px 12px 12px; overflow:auto; display:grid; grid-template-columns:minmax(0,1fr); gap:9px; }
    label { display:flex; justify-content:space-between; align-items:center; gap:8px; }
    h4 { color:#ffb703; font-weight:700; margin-top:4px; }
    .pair { display:flex; align-items:center; gap:4px; }
    input[type=text], select, textarea { background:#2a2a31; color:#fff; border:1px solid #45454f; border-radius:6px; padding:5px; max-width:100%; }
    select { min-width:150px; }
    .pair input[type=text] { width:76px; }
    input[type=color] { width:34px; height:26px; border:0; background:none; }
    input[type=range] { width:140px; accent-color:#ffb703; }
    output { width:32px; text-align:right; color:#aaa; }
    button.x { background:#3a3a44; color:#fff; padding:2px 7px; }
    textarea { width:100%; height:70px; font-family:monospace; }
    .row { display:flex; flex-wrap:wrap; gap:6px; }
    .note { color:#aaa; }
    #toast { position:fixed; top:16px; left:50%; translate:-50% 0; background:#1b1b1f; color:#fff; border:2px solid #ffb703; padding:10px 16px; border-radius:12px; font-weight:700; cursor:pointer; box-shadow:0 6px 30px #000a; }
    #outline { position:fixed; pointer-events:none; border:3px solid #ffb703; background:#ffb70333; }
    #panel > * { flex-shrink:0; }
    #panel > section { flex-shrink:1; min-height:0; }
    .grad { display:grid; gap:8px; padding-left:10px; border-left:3px solid #ffb703; }
    .skip { padding:6px 10px !important; }
    button.x.on { background:#ffb703; color:#1b1b1f; }
  </style>
  <style id="look"></style>
  <button id="open">Customize</button>
  <div id="outline" hidden></div>
  <div id="toast" hidden></div>
  <div id="panel" hidden>
    <header><b>lpxenotestgod</b><button id="power"></button><button id="undo">Undo</button><button id="close">✕</button></header>
    <nav>${TABNAMES.map((n) => `<button data-tab="${n}">${n}</button>`).join("")}</nav>
    <select id="area">${Object.entries(AREAS).map(([v, n]) => `<option value="${v}">${n}</option>`).join("")}</select>
    ${Object.entries(TABS).map(([name, defs]) => `<section data-page="${name}">${defs.map(control).join("")}</section>`).join("")}
    <section data-page="Pick">
      <div class="note">Click the button, then click any part of the site: a bar, a menu, a box, a picture. Press Esc to cancel.</div>
      <button id="picker">Pick a part of the site</button>
      <label>Your parts<select id="parts"></select></label>
      <div id="element" hidden>
        <section style="padding:0">
          <input type="text" id="selector" title="CSS selector for this part">
          <div class="row"><button id="similar">All like this</button><button id="parent">Select bigger</button><button id="drop">Remove</button></div>
          ${ELEMENT.map(control).join("")}
        </section>
      </div>
    </section>
    <section data-page="Themes">
      <h4>Presets</h4>
      <div class="row">${Object.keys(PRESETS).map((n) => `<button data-preset="${n}">${n}</button>`).join("")}<button id="random">🎲 Random</button></div>
      <h4>My saved themes</h4>
      <div class="row"><input type="text" id="slotname" placeholder="Name this theme"><button id="slotsave">Save</button></div>
      <div class="row"><select id="slots"></select><button id="slotload">Load</button><button id="slotdelete">Delete</button></div>
      <h4>Share</h4>
      <input type="text" id="code" placeholder="Theme code: paste here to import">
      <div class="row"><button id="export">Copy my code</button><button id="import">Import</button></div>
      <h4>Troubleshooting</h4>
      <div class="note">Something on the site looks wrong? Turn off one group, refresh, and see if it's fixed. Tell me which one did it.</div>
      <div class="row">${[...Object.keys(TABS), "Pick", "CSS"].map((n) => `<button class="x skip" data-skip="${n}">${n === "Pick" ? "Picked parts" : n === "CSS" ? "Custom CSS" : n}</button>`).join("")}</div>
      <h4>Custom CSS (advanced)</h4>
      <textarea id="custom"></textarea>
      <button id="reset">Reset this area</button>
      <div class="note">Alt+H hides or shows the Customize button. Alt+O turns your theme off and on. Uploaded pictures stay out of theme codes.</div>
    </section>
    <section data-page="Drops">
      <div class="note">Open the page where new items show up (like the catalog) and leave the tab open. The first look just remembers what's there; after that, anything new rings. Your browser may stay silent until you've clicked on the page once.</div>
      ${DROPS.map(control).join("")}
      <div class="row"><button id="dingtest">Test ding</button><button id="dropforget">Forget seen items</button></div>
      <div class="note" id="dropnote"></div>
    </section>
    <section data-page="Menu">${PANEL.map(control).join("")}<button id="menureset">Reset the menu look</button></section>
  </div>`;
  document.documentElement.appendChild(host);

  const $ = (id) => root.getElementById(id);
  const all = (s) => [...root.querySelectorAll(s)];
  const field = (id) => root.querySelector(`[data-id="${id}"]`);
  const swatch = (id) => root.querySelector(`[data-for="${id}"]`);
  const area = () => $("area").value;
  const mine = () => (saved[area()] ||= {});
  let tab = "Colors", part = -1;
  const rules = () => (mine().rules ||= []);

  function show(d, value) {
    const el = field(d.id), v = value ?? "";
    if (d.type === "check") el.checked = v === "1";
    else el.value = d.type === "range" ? v || d.def : d.id === "fit" && !["cover", "tile"].includes(v) ? "" : v;
    if (d.type === "color") swatch(d.id).value = v || "#000000";
    if (d.type === "range") el.nextElementSibling.textContent = el.value;
  }
  const opened = new Set(); // gradient rows the user has unfolded
  function gradRows(values, ids) {
    for (const id of ids) {
      const row = root.querySelector(`[data-row="${id}"]`);
      if (!row) continue;
      row.hidden = !(values[id + "2"] || opened.has(id));
      root.querySelector(`[data-grad="${id}"]`).classList.toggle("on", !row.hidden);
    }
  }
  // the menu's own look
  function stylePanel() {
    const n = (id, def) => Number(ui[id] || def);
    const bg = paint(ui, "pbg"), accent = paint(ui, "paccent");
    const back = (p, clear) => {
      if (!p.colors) return `background:${fade(p.solid, clear)}`;
      const g = gradient(p, 135, 5, clear);
      return `background:${g.image} ${g.pos}/${g.size};${g.anim}`;
    };
    let css = KEYFRAMES + `#panel{width:${n("pwidth", 370)}px;max-width:96vw;border-radius:${n("pround", 14)}px}`;
    css += `#panel,#panel *{font-size:${n("psize", 13)}px${ui.pfont ? `;font-family:"${ui.pfont}"` : ""}}`;
    if (bg.first || n("pclear", 0)) css += `#panel{${back(bg.first ? bg : { solid: "#1b1b1f" }, ui.pclear)}} header{background:#0003}`;
    if (accent.first) css += `#open,#panel nav button.on,section button:not(.x){${back(accent, 0)}} h4{color:${accent.first}}`;
    if (ui.ptext) css += `#panel,#panel label,#panel header b,#panel .note,#panel h4,#panel output{color:${ui.ptext}}`;
    const spot = { br: "right:16px;bottom:16px;left:auto", tl: "left:16px;top:16px;bottom:auto", tr: "right:16px;top:16px;left:auto;bottom:auto" }[ui.pcorner];
    if (spot) css += `#open{${spot}}`;
    $("look").textContent = css;
    $("open").textContent = ui.plabel || "Customize";
  }
  function load() {
    const t = saved[area()] || {};
    DEFS.forEach((d) => show(d, t[d.id]));
    MENU.forEach((d) => show(d, ui[d.id]));
    if (!$("dropnote").textContent) $("dropnote").textContent = ui.dropon ? "Watching this page." : "";
    root.querySelector("input[type=file]").value = "";
    $("picnote").textContent = t.upload ? "Using your picture." : t.video ? "Using your video." : "";
    $("custom").value = t.custom || "";
    $("power").textContent = ui.off ? "Off" : "On";
    all("[data-skip]").forEach((b) => b.classList.toggle("on", !!ui.skip?.[b.dataset.skip]));
    const list = t.rules || [];
    if (part >= list.length || part < 0) part = list.length - 1;
    $("parts").innerHTML = list.length ? list.map((r, i) => `<option value="${i}">${i + 1}. ${escape(r.sel.slice(-40))}</option>`).join("") : "<option value='-1'>None yet</option>";
    $("parts").value = String(part);
    $("element").hidden = !list[part];
    if (list[part]) { $("selector").value = list[part].sel; PARTS.forEach((d) => show(d, list[part][d.id])); }
    gradRows(t, GRADS);
    gradRows(list[part] || {}, ["ebg", "etext", "eborder"]);
    gradRows(ui, ["pbg", "paccent"]);
    $("slots").innerHTML = Object.keys(slots).map((n) => `<option>${escape(n)}</option>`).join("") || "<option value=''>None saved</option>";
    all("[data-page]").forEach((s) => (s.hidden = s.dataset.page !== tab));
    all("[data-tab]").forEach((b) => b.classList.toggle("on", b.dataset.tab === tab));
  }
  const change = (fn) => { remember(); fn(); save(); apply(); };

  // every setting: the site theme, a picked part, or this menu
  for (const [list, kind] of [[DEFS, "site"], [PARTS, "part"], [MENU, "menu"]]) for (const d of list) {
    const el = field(d.id);
    const put = (v) => {
      if (kind === "menu") { ui[d.id] = v; write(UI, ui); stylePanel(); return; }
      change(() => { const target = kind === "part" ? rules()[part] : mine(); if (target) target[d.id] = v; });
    };
    el.oninput = () => {
      let v = d.type === "check" ? (el.checked ? "1" : "") : el.value;
      if (d.type === "color") {
        if (v && !v.startsWith("#")) v = "#" + v;
        if (v && !HEX.test(v)) return; // wait for a full code
        swatch(d.id).value = v || "#000000";
      }
      if (d.type === "range") el.nextElementSibling.textContent = v;
      put(v);
    };
    if (d.type === "color") swatch(d.id).oninput = () => put((el.value = swatch(d.id).value));
  }
  const empty = (id) => { const el = field(id); el.value = ""; el.oninput(); };
  all("[data-clear]").forEach((b) => (b.onclick = (e) => {
    e.preventDefault();
    const id = b.dataset.clear;
    empty(id);
    if (GRADS.includes(id)) empty(id + "2");
  }));
  all("[data-grad]").forEach((b) => (b.onclick = (e) => {
    e.preventDefault();
    const id = b.dataset.grad, row = root.querySelector(`[data-row="${id}"]`);
    if (row.hidden) {
      opened.add(id); row.hidden = false; b.classList.add("on");
    } else { // folding it away turns the gradient off
      opened.delete(id); row.hidden = true; b.classList.remove("on");
      empty(id + "2");
    }
  }));
  all("[data-skip]").forEach((b) => (b.onclick = () => {
    ui.skip = { ...ui.skip, [b.dataset.skip]: !ui.skip?.[b.dataset.skip] };
    write(UI, ui); apply(); load();
  }));
  $("menureset").onclick = () => { MENU.forEach((d) => delete ui[d.id]); ["pbg", "paccent"].forEach((id) => opened.delete(id)); write(UI, ui); stylePanel(); load(); };

  // pictures are shrunk before saving so they fit in storage; videos are kept whole (up to 25 MB)
  root.querySelector("input[type=file]").onchange = async (e) => {
    const file = e.target.files[0], where = area(), note = (m) => ($("picnote").textContent = m);
    if (!file) return;
    try {
      if (file.type === "image/gif") return note("GIFs aren't supported. Use an MP4 or WebM video instead.");
      if (file.type.startsWith("video/")) {
        if (file.size > 25e6) return note(`That video is ${(file.size / 1e6).toFixed(0)} MB. The limit is 25 MB, so shorten or compress it first.`);
        note("Loading the video...");
        const url = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(file); });
        const info = await new Promise((ok) => { // can this browser play it?
          const v = document.createElement("video");
          v.onloadedmetadata = () => ok(`${v.videoWidth}x${v.videoHeight}, ${Math.round(v.duration)}s`);
          v.onerror = () => ok("");
          v.src = short(url);
        });
        if (!info) return note("Your browser couldn't play that video. Try an MP4 (H.264) or a WebM.");
        remember();
        if (!(await write(VIDEO + where, url))) return note("The video was too big to save.");
        Object.assign((saved[where] ||= {}), { video: "1", upload: "" });
        vArea = ""; apply(); await flush(); load();
        return note(`Using your video (${info}, ${(file.size / 1e6).toFixed(1)} MB).`);
      }
      const img = await createImageBitmap(file);
      const scale = Math.min(1, 1920 / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      remember();
      Object.assign((saved[where] ||= {}), { upload: c.toDataURL("image/webp", 0.85), video: "" });
      apply();
      const kept = await flush();
      load();
      if (!kept) note("Picture is showing but too big to save. Try a smaller one.");
    } catch { note("Couldn't read that file."); }
  };
  $("nopic").onclick = () => {
    change(() => Object.assign(mine(), { upload: "", video: "" }));
    try { chrome.storage.local.remove(VIDEO + area()); } catch {}
    vArea = ""; load();
  };

  // ----- picking parts of the site -----
  // Short selector for an element: its id, or its tag and classes down from a parent.
  function selectorFor(el) {
    const path = [];
    for (; el && el !== document.body && path.length < 5; el = el.parentElement) {
      if (el.id) { path.unshift("#" + CSS.escape(el.id)); break; }
      let s = el.tagName.toLowerCase() + [...el.classList].slice(0, 3).map((c) => "." + CSS.escape(c)).join("");
      const sibs = [...(el.parentElement?.children || [])].filter((x) => x.tagName === el.tagName);
      if (sibs.length > 1) s += `:nth-of-type(${sibs.indexOf(el) + 1})`;
      path.unshift(s);
    }
    return path.join(" > ") || "body";
  }
  let picking = false;
  const ours = (e) => e.composedPath().includes(host);
  const hover = (e) => {
    const o = $("outline");
    o.hidden = ours(e);
    const r = e.target.getBoundingClientRect();
    Object.assign(o.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
  };
  const block = (e) => { if (!ours(e)) { e.preventDefault(); e.stopImmediatePropagation(); } };
  const grab = (e) => {
    if (ours(e)) return;
    block(e);
    const sel = selectorFor(e.target);
    stopPicking();
    let i = rules().findIndex((r) => r.sel === sel);
    if (i < 0) change(() => (i = rules().push({ sel }) - 1));
    part = i; tab = "Pick"; $("panel").hidden = false; load();
  };
  const esc = (e) => { if (e.key === "Escape") { stopPicking(); $("panel").hidden = false; } };
  const EVENTS = { mouseover: hover, click: grab, mousedown: block, mouseup: block, pointerdown: block, pointerup: block, keydown: esc };
  function stopPicking() {
    picking = false; $("outline").hidden = true;
    for (const [n, f] of Object.entries(EVENTS)) removeEventListener(n, f, true);
  }
  $("picker").onclick = () => {
    if (picking) return;
    picking = true; $("panel").hidden = true;
    for (const [n, f] of Object.entries(EVENTS)) addEventListener(n, f, true);
  };
  $("parts").onchange = () => { part = Number($("parts").value); load(); };
  const reselect = (sel) => { if (goodSel(sel)) change(() => (rules()[part].sel = sel)); load(); };
  $("selector").onchange = () => reselect($("selector").value);
  $("similar").onclick = () => reselect(rules()[part].sel.replace(/:nth-of-type\(\d+\)/g, ""));
  $("parent").onclick = () => {
    const el = document.querySelector(rules()[part].sel);
    if (el?.parentElement && el.parentElement !== document.documentElement) reselect(selectorFor(el.parentElement));
  };
  $("drop").onclick = () => { change(() => rules().splice(part, 1)); load(); };

  // ----- themes -----
  const recolor = (v) => Object.fromEntries(PRESET_KEYS.flatMap((k, i) => [[k, v[i]], [k + "2", ""], [k + "M", ""]]));
  const keepUpload = (t) => ({ ...t, ...(mine().upload ? { upload: mine().upload } : {}) });
  all("[data-preset]").forEach((b) => (b.onclick = () => {
    change(() => Object.assign(mine(), recolor(PRESETS[b.dataset.preset])));
    load();
  }));
  const hsl = (h, s, l) => {
    const f = (n) => { const k = (n + h / 30) % 12; return Math.round(255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, "0"); };
    return "#" + f(0) + f(8) + f(4);
  };
  $("random").onclick = () => { // random hue, but light words on dark backgrounds so it stays readable
    const h = rand(0, 360), h2 = (h + rand(90, 270)) % 360;
    const v = [hsl(h, 0.45, 0.1), hsl(h, 0.2, 0.92), hsl(h2, 0.9, 0.7), hsl(h2, 0.8, 0.75), hsl(h2, 0.7, 0.4), "#ffffff", hsl(h, 0.4, 0.18), hsl(h2, 0.6, 0.5)];
    change(() => Object.assign(mine(), recolor(v), { c1: v[2], c2: v[4] }));
    load();
  };
  $("slotsave").onclick = async () => {
    const name = $("slotname").value.trim() || `Theme ${Object.keys(slots).length + 1}`;
    slots = { ...slots, [name]: clean(mine()) };
    await write(SLOTS, slots); load(); $("slots").value = name;
  };
  $("slotload").onclick = () => { const t = slots[$("slots").value]; if (t) { change(() => (saved[area()] = keepUpload(clean(t)))); load(); } };
  $("slotdelete").onclick = async () => { delete slots[$("slots").value]; await write(SLOTS, slots); load(); };
  $("export").onclick = () => {
    $("code").value = JSON.stringify(clean(mine()));
    $("code").select();
    navigator.clipboard?.writeText($("code").value).catch(() => {});
  };
  $("import").onclick = () => {
    try {
      const t = clean(JSON.parse($("code").value));
      if (!Object.keys(t).length) throw 0;
      change(() => (saved[area()] = keepUpload(t))); load();
    } catch { $("code").value = ""; $("code").placeholder = "That code didn't work"; }
  };
  $("custom").oninput = () => change(() => (mine().custom = $("custom").value));
  $("reset").onclick = () => { opened.clear(); change(() => delete saved[area()]); load(); };

  // ----- window controls -----
  // ----- drop alerts -----
  let audio;
  const wake = () => { try { audio ||= new AudioContext(); audio.resume(); } catch {} };
  addEventListener("pointerdown", wake, true); addEventListener("keydown", wake, true);
  function ding() {
    try {
      wake();
      const vol = Number(ui.dropvol || 60) / 100, kind = ui.dropsound || "";
      const notes = kind === "chime" ? [[523, 0], [659, 0.15], [784, 0.3]] : kind === "bell" ? [[1047, 0], [1568, 0.01]] : [[880, 0], [1320, 0.02]];
      for (const [hz, at] of notes) {
        const o = audio.createOscillator(), g2 = audio.createGain(), t0 = audio.currentTime + at;
        o.type = "sine"; o.frequency.value = hz;
        g2.gain.setValueAtTime(0.0001, t0); g2.gain.exponentialRampToValueAtTime(vol * 0.5, t0 + 0.01); g2.gain.exponentialRampToValueAtTime(0.0001, t0 + (kind === "bell" ? 1.6 : 0.9));
        o.connect(g2).connect(audio.destination); o.start(t0); o.stop(t0 + 1.7);
      }
    } catch {}
  }
  $("dingtest").onclick = ding;
  const SEEN = "okakiiSeen", pageKey = () => location.host + location.pathname;
  let seen = (await read(SEEN)) || {}, baseline = false;
  const found = () => {
    const pat = (ui.droppattern || "catalog").toLowerCase();
    return [...new Set([...document.querySelectorAll("a[href]")].map((a) => a.pathname + a.search).filter((h) => h.toLowerCase().includes(pat) && h.length > pat.length + 1))];
  };
  let toastTimer = 0;
  function scan() {
    if (!ui.dropon || !document.body) return;
    const now = found(), key = pageKey(), had = seen[key];
    if (!now.length) return;
    if (!had) { seen[key] = now; write(SEEN, seen); $("dropnote").textContent = `Remembered ${now.length} items here. New ones will ring.`; return; }
    const fresh = now.filter((h) => !had.includes(h));
    $("dropnote").textContent = `Watching ${now.length} items.`;
    if (!fresh.length) return;
    seen[key] = [...had, ...fresh].slice(-3000); write(SEEN, seen);
    ding();
    const t = $("toast");
    t.textContent = `🔔 ${fresh.length} new item${fresh.length > 1 ? "s" : ""}! Click to open`;
    t.onclick = () => (location.href = fresh[0]);
    t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => (t.hidden = true), 15000);
  }
  $("dropforget").onclick = () => { delete seen[pageKey()]; write(SEEN, seen); $("dropnote").textContent = "Forgot this page. The next look starts fresh."; };
  let scanTimer = 0;
  new MutationObserver(() => { clearTimeout(scanTimer); scanTimer = setTimeout(scan, 700); }).observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(scan, 2500);
  if (ui.dropon && ui.dropreload) setTimeout(() => location.reload(), Math.max(10, Number(ui.dropsecs || 30)) * 1000);

  $("open").hidden = !!ui.hidden;
  $("open").onclick = () => {
    const p = $("panel");
    stopPicking();
    if ((p.hidden = !p.hidden)) return;
    $("area").value = here(); part = -1;
    load();
    place();
  };
  function place() {
    const p = $("panel");
    p.style.left = Math.max(0, Math.min(ui.x ?? 16, innerWidth - p.offsetWidth - 8)) + "px";
    p.style.top = Math.max(0, Math.min(ui.y ?? innerHeight * 0.08, innerHeight - p.offsetHeight - 8)) + "px";
  }
  addEventListener("resize", () => !$("panel").hidden && place());
  stylePanel();
  $("close").onclick = () => ($("panel").hidden = true);
  $("area").onchange = () => { opened.clear(); part = -1; load(); };
  all("[data-tab]").forEach((b) => (b.onclick = () => { tab = b.dataset.tab; load(); }));
  $("power").onclick = () => { ui.off = !ui.off; write(UI, ui); apply(); load(); };
  $("undo").onclick = () => { if (undo.length) { saved = JSON.parse(undo.pop()); lastUndo = 0; save(); apply(); load(); } };
  addEventListener("keydown", (e) => {
    if (e.altKey && e.code === "KeyO") { ui.off = !ui.off; write(UI, ui); apply(); load(); }
    if (e.altKey && e.code === "KeyH") { ui.hidden = !ui.hidden; $("open").hidden = ui.hidden; if (ui.hidden) $("panel").hidden = true; write(UI, ui); }
  });
  root.querySelector("header").onpointerdown = (e) => {
    if (e.target.tagName === "BUTTON") return;
    const p = $("panel"), dx = e.clientX - p.offsetLeft, dy = e.clientY - p.offsetTop;
    const move = (m) => {
      ui.x = Math.max(0, Math.min(m.clientX - dx, innerWidth - 80)); ui.y = Math.max(0, Math.min(m.clientY - dy, innerHeight - 40));
      p.style.left = ui.x + "px"; p.style.top = ui.y + "px";
    };
    addEventListener("pointermove", move);
    addEventListener("pointerup", () => { removeEventListener("pointermove", move); write(UI, ui); }, { once: true });
  };
})();
