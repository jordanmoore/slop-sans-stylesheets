(() => {
  const api = globalThis.browser ?? globalThis.chrome;
  const root = document.documentElement;
  if (!root || !document.fonts) return;

  let face;

  function registerFont() {
    if (face) return;
    const url = api.runtime.getURL("fonts/SlopSans.woff2");
    face = new FontFace("Slop Sans", `url("${url}") format("woff2")`, { display: "swap" });
    document.fonts.add(face);

    // The browser only fetches the font once some text needs it. If a page's
    // Content-Security-Policy refuses the extension URL, hand over the bytes
    // instead, which no font-src rule applies to.
    face.loaded.catch(async () => {
      try {
        const bytes = await (await fetch(url)).arrayBuffer();
        const fromBytes = new FontFace("Slop Sans", bytes);
        document.fonts.delete(face);
        document.fonts.add(fromBytes);
        face = fromBytes;
      } catch (error) {
        console.warn("Slop Sans: the font could not be loaded on this page.", error);
      }
    });
  }

  function apply(enabled) {
    if (enabled) {
      registerFont();
      root.setAttribute("data-slop-sans", "on");
    } else {
      root.removeAttribute("data-slop-sans");
    }
  }

  api.storage.local.get("enabled").then(({ enabled = true }) => apply(enabled));
  api.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.enabled) apply(changes.enabled.newValue);
  });
})();
