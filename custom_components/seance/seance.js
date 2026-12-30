/* SÉANCE pour Home Assistant 1.3.3 - complément du thème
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
