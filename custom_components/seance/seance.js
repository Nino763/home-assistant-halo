/* SÉANCE pour Home Assistant 1.5.1 - complément du thème
   - la même barre flottante en bas sur toutes les pages, sur téléphone
   - Paramètres : fond coloré, cartes arrondies, onglets en capsules
   - grands interrupteurs façon iOS, police Séance dans les fenêtres
   Actif seulement avec le thème Séance ; réglages dans seance.yaml. */

const PILL = `
  box-sizing: border-box;
  height: 60px;
  padding: 0 8px;
  border: 0;
  border-radius: 99px;
  background: var(--s-glass);
  -webkit-backdrop-filter: var(--s-glass-filter-strong);
  backdrop-filter: var(--s-glass-filter-strong);
  box-shadow: inset 0 0 0 .5px var(--s-hairline), 0 12px 40px rgba(0, 0, 0, .5);`;

const DOCK = `
  position: absolute;
  top: auto;
  left: max(16px, calc(50% - 230px));
  right: max(16px, calc(50% - 230px));
  bottom: calc(12px + var(--safe-area-inset-bottom, 0px));
  width: auto;
  z-index: 5;
  ${PILL}`;

const SPACE = "calc(88px + var(--safe-area-inset-bottom, 0px))";
const PAGE = ":host { background: var(--s-page, var(--primary-background-color)); }";
const TITLE = "font-weight: 700; letter-spacing: -.02em;";

const topAppBar = `
  ${PAGE}
  .title { ${TITLE} }
  .top-app-bar { background: transparent; box-shadow: none !important; }
  .row, .sub-row { border-bottom: 0; }
  :host([narrow]) .top-app-bar { position: static; padding: 0; }
  :host([narrow]) .row { ${DOCK} }
  :host([narrow]) .row .section { padding: 0; }
  :host([narrow]) .title { font-size: 17px; line-height: 60px; }
  :host([narrow]) .sub-row {
    position: absolute;
    top: var(--safe-area-inset-top, 0px);
    left: 0;
    z-index: 4;
  }
  :host([narrow]) .top-app-bar-fixed-adjust {
    top: calc(var(--sub-row-height, 0px) + var(--safe-area-inset-top, 0px));
    padding-top: 8px;
    padding-bottom: ${SPACE};
  }`;

const settingsCards = `
  @media all and (max-width: 600px) {
    ha-card {
      width: auto;
      margin-inline: 12px;
      padding: 0;
      border-width: 0;
      border-radius: var(--ha-card-border-radius);
      box-shadow: var(--ha-card-box-shadow);
    }
    ha-config-section { margin-top: -20px; }
  }`;

const STYLES = {
  "ha-top-app-bar-fixed": topAppBar,
  "ha-two-pane-top-app-bar-fixed": topAppBar,

  "hass-subpage": `
    ${PAGE}
    .toolbar { background: transparent; }
    .toolbar-content { border-bottom: 0; }
    .main-title { ${TITLE} }
    :host([narrow]) .toolbar { ${DOCK} }
    :host([narrow]) .toolbar-content { height: 100%; padding: 0; }
    :host([narrow]) .main-title { font-size: 17px; -webkit-line-clamp: 1; }
    :host([narrow]) .content {
      box-sizing: border-box;
      height: 100%;
      padding-top: calc(8px + var(--safe-area-inset-top, 0px));
      padding-bottom: ${SPACE};
    }
    :host([narrow]) #fab, :host([narrow]) #fab.tabs { bottom: ${SPACE}; }`,

  "hass-tabs-subpage": `
    ${PAGE}
    :host { --data-table-background-color: transparent; }
    .toolbar { background: transparent; border-bottom: 0; }
    .main-title { ${TITLE} }

    #tabbar { --header-height: 40px; }
    #tabbar:not(.bottom-bar) {
      flex: 0 1 auto;
      margin: 0 auto;
      padding: 4px;
      border-radius: 99px;
      background: var(--s-glass);
      box-shadow: inset 0 0 0 .5px var(--s-hairline);
    }
    #tabbar > a { border-radius: 99px; }

    :host([narrow]) .toolbar { ${DOCK} }
    :host([narrow]) .toolbar-content { height: 100%; padding: 0; }
    :host([narrow]) .main-title { font-size: 17px; }
    :host([narrow]) .container { height: 100%; }
    :host([narrow]) .content,
    :host([narrow][show-tabs]) .content {
      margin-bottom: 0;
      padding-top: calc(8px + var(--safe-area-inset-top, 0px));
      padding-bottom: ${SPACE};
    }
    :host([narrow][show-tabs]) .content {
      padding-top: calc(76px + var(--safe-area-inset-top, 0px));
    }
    :host([narrow]) #tabbar.bottom-bar {
      --header-height: 52px;
      top: calc(8px + var(--safe-area-inset-top, 0px));
      bottom: auto;
      left: 12px;
      width: calc(100% - 24px);
      z-index: 3;
      ${PILL}
      padding: 4px;
    }
    :host([narrow]) #fab, :host([narrow][show-tabs]) #fab { bottom: ${SPACE}; }`,

  "hass-tabs-subpage-data-table": `
    .table-header { background: transparent; border-bottom: 0; }`,

  "ha-tab": `
    :host { font-weight: 600; border-radius: 99px; }
    :host([active]) { background: var(--s-accent); color: var(--s-on-accent); }
    :host(:not([narrow])) { display: block; }
    :host(:not([narrow])[active]) div { border-bottom: 0; }
    :host(:not([narrow])) div::before, :host(:not([narrow])) div::after { width: 16px; }`,

  "ha-config-dashboard": settingsCards,
  "ha-config-system-navigation": settingsCards,

  /* L'image reste en place quand la page défile. Safari sur iPhone ignore
     « background-attachment: fixed », on fixe donc l'élément lui-même. */
  "hui-view-background": `
    @media (max-width: 870px) {
      :host {
        position: fixed !important;
        inset: 0;
        width: 100%;
        height: 100vh;
        height: 100lvh;
        background-attachment: scroll !important;
      }
    }`,

  "ha-panel-todo": `
    @media (max-width: 870px) { .fab { bottom: ${SPACE}; } }`,
  /* Carte : le panneau se pose au-dessus de la barre */
  "ha-snap-bottom-sheet": `
    .sheet {
      left: 12px;
      width: calc(100% - 24px);
      bottom: ${SPACE};
      max-height: calc(100dvh - 140px);
      border-radius: var(--s-radius-panel);
    }`,
  "ha-bar-media-player": `
    :host([narrow]) { margin-bottom: 84px; border-top: 0; }`,

  "ha-control-switch": `
    .switch .background {
      background-color: var(--s-switch-track);
      opacity: var(--s-switch-track-opacity);
    }
    .switch[checked] .background { background-color: var(--s-switch-track); }
    .switch .button { background-color: var(--s-switch-off); }
    .switch[checked] .button {
      background-color: var(--s-switch-on);
      color: var(--s-switch-icon);
      box-shadow: var(--s-switch-shadow);
    }`,
};

/* Les feuilles de style sont vidées quand un autre thème est choisi */
const sheets = {};
for (const name of Object.keys(STYLES)) sheets[name] = new CSSStyleSheet();
const bodySheet = new CSSStyleSheet();
document.adoptedStyleSheets = [...document.adoptedStyleSheets, bodySheet];

/* Le thème arrive en direct, mais pas ce fichier : quand l'intégration a été
   mise à jour, on recharge la page, une seule fois par version. */
const mine = new URL(import.meta.url).searchParams.get("v");
const reloadIfOutdated = (current) => {
  if (!mine || !current || current === mine) return;
  try {
    if (sessionStorage.getItem("seance-reload") === current) return;
    sessionStorage.setItem("seance-reload", current);
  } catch {
    return;
  }
  location.reload();
};

let active;
const refresh = () => {
  reloadIfOutdated(document.documentElement.style.getPropertyValue("--s-version").trim());
  const now = document.documentElement.style.getPropertyValue("--card-mod-theme").includes("Séance");
  if (now === active) return;
  active = now;
  for (const name of Object.keys(STYLES)) sheets[name].replaceSync(now ? STYLES[name] : "");
  bodySheet.replaceSync(now ? "body { font-family: var(--s-font) !important; }" : "");
};
refresh();
new MutationObserver(refresh).observe(document.documentElement, { attributeFilter: ["style"] });

/* Éléments déjà affichés quand ce fichier se charge */
const adopt = (root, name) => {
  for (const el of root.querySelectorAll("*")) {
    if (!el.shadowRoot) continue;
    const list = el.shadowRoot.adoptedStyleSheets;
    if (el.localName === name && !list.includes(sheets[name])) {
      el.shadowRoot.adoptedStyleSheets = [...list, sheets[name]];
    }
    adopt(el.shadowRoot, name);
  }
};
for (const name of Object.keys(STYLES)) {
  customElements.whenDefined(name).then(() => {
    const styles = customElements.get(name).elementStyles;
    if (!styles) return;
    customElements.get(name).elementStyles = [...styles, sheets[name]];
    adopt(document, name);
  });
}

/* =====================================================================
   GESTES - sur téléphone, glisser vers la droite depuis n'importe où
     - page principale : le volet s'ouvre en suivant le pouce
     - sous-page ou fenêtre d'un appareil : retour
   Glisser vers la gauche referme le volet.
   ===================================================================== */
const SLIDERS = new Set([
  "ha-control-slider", "ha-slider", "ha-control-switch", "ha-control-circular-slider",
  "ha-state-control-cover", "ha-hs-color-picker", "ha-map", "ha-code-editor", "ha-textarea",
  "ha-bar-media-player", "ha-image-cropper-dialog", "input", "textarea", "wa-slider",
]);
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const wait = (test, frames = 60) =>
  new Promise((done) => {
    const step = () => (test() || frames-- <= 0 ? done(test()) : requestAnimationFrame(step));
    step();
  });

/* Ce qui utilise déjà le glissement horizontal garde la priorité */
const isBusy = (path, toRight) =>
  path.some((el) => {
    if (!(el instanceof Element)) return false;
    if (SLIDERS.has(el.localName) || el.isContentEditable) return true;
    if (el.localName === "ha-chart-base") return Boolean(el._isZoomed);
    if (el.scrollWidth <= el.clientWidth + 4) return false;
    if (!/auto|scroll/.test(getComputedStyle(el).overflowX)) return false;
    return toRight ? el.scrollLeft > 2 : el.scrollLeft < el.scrollWidth - el.clientWidth - 2;
  });

const isVisible = (el) => {
  const box = el.getBoundingClientRect();
  return box.width > 0 && box.height > 0 && getComputedStyle(el).visibility !== "hidden";
};

const SKIP = new Set(["ha-card", "ha-sidebar", "hui-view", "hui-section", "ha-data-table", "ha-svg-icon", "ha-icon"]);

/* Bouton retour de la page affichée, sinon celui du volet */
const findNavigation = (root) => {
  let menu;
  const search = (node) => {
    for (const el of node.querySelectorAll("*")) {
      if (el.localName === "ha-icon-button-arrow-prev" && isVisible(el)) return el;
      if (el.localName === "ha-menu-button" && isVisible(el)) menu = el;
      if (!el.shadowRoot || SKIP.has(el.localName)) continue;
      const found = search(el.shadowRoot);
      if (found) return found;
    }
    return undefined;
  };
  const back = search(root);
  return { back, menu };
};

const press = (el) => {
  let target = el;
  while (target.shadowRoot) {
    const inner = target.shadowRoot.querySelector("a[href], button, ha-icon-button, ha-button");
    if (!inner) break;
    target = inner;
  }
  target.click();
};

const vibrate = (type) => window.dispatchEvent(new CustomEvent("haptic", { detail: type }));

/* --- Volet --- */
const getMain = () => document.querySelector("home-assistant")?.shadowRoot?.querySelector("home-assistant-main");
const getDrawer = () => getMain()?.shadowRoot?.querySelector("ha-drawer");

/* Pendant le geste, le volet glisse sans être vraiment ouvert : ouvrir sa
   fenêtre rend la page inactive, et l'iPhone cesse alors de suivre le doigt.
   L'ouverture réelle se fait une fois le doigt levé. */
class DrawerDrag {
  constructor(drawer, opening) {
    this.drawer = drawer;
    this.opening = opening;
    this.modal = drawer.shadowRoot.querySelector("wa-drawer");
    this.dialog = this.modal.shadowRoot.querySelector("dialog");
    this.start = opening ? 0 : 1;
    drawer._resetSwipeTracking?.();
    if (opening) {
      this.modal.style.display = "block";
      this.dialog.style.cssText = `
        position: fixed; inset: 0 auto 0 0; z-index: 60; display: flex; margin: 0;
        height: 100%; max-height: 100%; overflow: hidden; animation: none;`;
      this.shade = document.createElement("div");
      this.shade.style.cssText =
        "position: fixed; inset: 0; z-index: 59; background: rgba(0, 0, 0, .45); will-change: opacity;";
      this.modal.shadowRoot.append(this.shade);
    }
    this.dialog.style.willChange = "translate";
    this.width = this.dialog.offsetWidth || 256;
    this.draw(this.start);
  }

  draw(progress) {
    this.progress = clamp(progress);
    this.dialog.style.translate = `${(this.progress - 1) * this.width}px 0`;
    if (this.shade) this.shade.style.opacity = this.progress;
  }

  /* Une seule mise à jour par image affichée */
  move(dx) {
    this.next = this.start + dx / this.width;
    this.frame ??= requestAnimationFrame(() => {
      this.frame = undefined;
      this.draw(this.next);
    });
  }

  toggle(open) {
    this.drawer.dispatchEvent(
      new CustomEvent("hass-toggle-menu", { bubbles: true, composed: true, detail: { open } })
    );
  }

  async end(dx, speed, cancelled) {
    cancelAnimationFrame(this.frame);
    if (this.next !== undefined) this.draw(this.next);
    const flick = !cancelled && Math.abs(speed) > level.flick && Math.abs(dx) > level.min;
    const open = flick ? speed > 0 : this.progress > (this.start ? 1 - level.open : level.open);
    await this.settle(open ? 1 : 0, flick ? Math.abs(speed) : 0);
    /* Passage de relais invisible au vrai volet */
    if (open !== !this.opening) {
      this.modal.style.setProperty("--show-duration", "1ms");
      this.modal.style.setProperty("--hide-duration", "1ms");
      this.toggle(open);
      await wait(() => this.dialog.open === open);
    }
    this.dialog.style.cssText = "";
    this.modal.style.removeProperty("display");
    this.shade?.remove();
    setTimeout(() => {
      this.modal.style.removeProperty("--show-duration");
      this.modal.style.removeProperty("--hide-duration");
    }, 60);
  }

  settle(target, speed) {
    const from = this.progress;
    const distance = Math.abs(target - from) * this.width;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 0 : clamp((distance * 2.4) / Math.max(speed, 0.9), 160, 380);
    return new Promise((done) => {
      let begin;
      const step = (now) => {
        begin ??= now;
        const t = duration ? clamp((now - begin) / duration) : 1;
        this.draw(from + (target - from) * (1 - (1 - t) ** 3));
        if (t < 1) requestAnimationFrame(step);
        else done();
      };
      requestAnimationFrame(step);
    });
  }
}

/* --- Retour --- */
class BackDrag {
  constructor(button, y, above) {
    this.button = button;
    this.el = document.createElement("div");
    this.el.innerHTML =
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z"/></svg>';
    this.el.style.cssText = `
      position: fixed; inset: auto; left: 0; top: ${clamp(y - 26, 60, innerHeight - 120)}px;
      display: grid; place-items: center; box-sizing: border-box; width: 52px; height: 52px;
      margin: 0; padding: 0; border: 0; border-radius: 50%; overflow: hidden; pointer-events: none;
      color: var(--s-text); background: var(--s-glass-strong); z-index: 99;
      -webkit-backdrop-filter: var(--s-glass-filter); backdrop-filter: var(--s-glass-filter);
      box-shadow: inset 0 0 0 .5px var(--s-hairline), 0 8px 30px rgba(0, 0, 0, .4);
      transition: background .15s, color .15s;`;
    this.el.setAttribute("aria-hidden", "true");
    document.body.append(this.el);
    if (above && this.el.showPopover) {
      this.el.popover = "manual";
      this.el.showPopover();
    }
    this.move(0);
  }

  move(dx) {
    const progress = clamp(dx / level.back);
    const armed = progress >= 1;
    this.el.style.transform = `translateX(${-56 + 74 * progress + clamp(dx - level.back, 0, 200) * 0.08}px) scale(${0.7 + 0.3 * progress})`;
    this.el.style.opacity = progress;
    if (armed === this.armed) return;
    if (armed) vibrate("light");
    this.armed = armed;
    this.el.style.background = armed ? "var(--s-accent)" : "var(--s-glass-strong)";
    this.el.style.color = armed ? "var(--s-on-accent)" : "var(--s-text)";
  }

  end(dx, speed, cancelled) {
    if (!cancelled && speed > -0.1 && (this.armed || (speed > level.flick && dx > level.min))) press(this.button);
    this.el
      .animate([{}, { transform: "translateX(-60px) scale(.7)", opacity: 0 }], { duration: 180, easing: "ease" })
      .finished.finally(() => this.el.remove());
  }
}

/* --- Suivi du doigt --- */
const EDGE = 20;
/* start : distance avant de réagir (px) ; angle : combien le geste doit être
   horizontal ; open : part du volet à dépasser ; flick : vitesse d'un coup
   rapide (px/ms) et sa distance minimale ; back : distance du retour (px) */
const LEVELS = {
  low: { start: 24, angle: 2.2, open: 0.58, flick: 0.8, min: 80, back: 120 },
  normal: { start: 16, angle: 1.6, open: 0.42, flick: 0.5, min: 50, back: 90 },
  high: { start: 10, angle: 1.2, open: 0.35, flick: 0.35, min: 24, back: 72 },
};
let level = LEVELS.normal;
let gesture;

const onMove = (ev) => {
  if (!gesture) return;
  if (ev.touches.length > 1) {
    finish(true);
    return;
  }
  const { clientX, clientY } = ev.touches[0];
  const dx = clientX - gesture.x;
  const dy = clientY - gesture.y;
  if (!gesture.drag) {
    /* Dès que le doigt part surtout vers le haut ou le bas, c'est un défilement */
    const vertical = Math.abs(dy) > 9 && Math.abs(dx) < Math.abs(dy) * level.angle;
    if (!vertical && Math.abs(dx) < level.start) {
      /* Déjà horizontal : on le réserve, pour que la page ne défile pas dessous */
      if (Math.abs(dx) > 5 && Math.abs(dx) > Math.abs(dy) * level.angle) {
        gesture.busy ??= isBusy(gesture.path, dx > 0);
        if (!gesture.busy && ev.cancelable) ev.preventDefault();
      }
      return;
    }
    if (vertical || !(gesture.drag = startDrag(dx > 0))) {
      stop();
      return;
    }
    gesture.offset = dx;
  }
  if (ev.cancelable) ev.preventDefault();
  gesture.samples.push([ev.timeStamp, clientX]);
  if (gesture.samples.length > 6) gesture.samples.shift();
  gesture.dx = dx - gesture.offset;
  gesture.drag.move(gesture.dx);
};

const startDrag = (toRight) => {
  const { path, y } = gesture;
  if (isBusy(path, toRight)) return undefined;
  const drawer = getDrawer();
  if (!drawer || drawer.type !== "modal" || drawer.direction === "rtl") return undefined;
  if (drawer.open) return toRight ? undefined : new DrawerDrag(drawer, false);
  if (!toRight) return undefined;
  /* Fenêtre d'un appareil : sa flèche retour, ou sa croix */
  const info = path.find((el) => el.localName === "ha-more-info-dialog");
  if (info) {
    const button = [...info.shadowRoot.querySelectorAll('[slot="headerNavigationIcon"]')].find(isVisible);
    return button && new BackDrag(button, y, true);
  }
  if (path.some((el) => el.localName === "dialog" || el.popover)) return undefined;
  const { back, menu } = findNavigation(drawer);
  if (back) return new BackDrag(back, y);
  return menu && new DrawerDrag(drawer, true);
};

const stop = () => {
  gesture = undefined;
};

const finish = (cancelled) => {
  if (!gesture) return;
  const { drag, dx, samples } = gesture;
  stop();
  if (!drag) return;
  const [first, last] = [samples[0], samples[samples.length - 1]];
  const speed = last[0] > first[0] ? (last[1] - first[1]) / (last[0] - first[0]) : 0;
  drag.end(dx, speed, cancelled);
};

window.addEventListener(
  "touchstart",
  (ev) => {
    if (gesture) finish(true);
    if (!active || ev.touches.length !== 1 || !matchMedia("(max-width: 870px)").matches) return;
    const { clientX: x, clientY: y } = ev.touches[0];
    /* Le bord gauche appartient au geste de l'app iPhone */
    if (x < EDGE) return;
    level = LEVELS[document.documentElement.style.getPropertyValue("--s-gestures").trim()];
    if (!level) return;
    gesture = { x, y, dx: 0, offset: 0, samples: [], path: ev.composedPath() };
  },
  { capture: true, passive: true }
);
/* Branché en permanence : Safari sur iPhone ignore une écoute ajoutée une fois
   le doigt posé, et garde le mouvement pour lui. */
window.addEventListener("touchmove", onMove, { capture: true, passive: false });
window.addEventListener(
  "touchend",
  (ev) => {
    if (gesture?.drag && gesture.samples.length) gesture.samples.push([ev.timeStamp, gesture.samples.at(-1)[1]]);
    finish(false);
  },
  { capture: true, passive: true }
);
window.addEventListener("touchcancel", () => finish(true), { capture: true, passive: true });
