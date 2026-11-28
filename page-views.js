(() => {
  const counter = document.getElementById("page-views");
  const site = counter?.dataset.goatcounterSite;
  const canonical = new URL(document.querySelector('link[rel="canonical"]').href);

  // Only the published LensBridge page reports visits to the configured account.
  if (!site || !/^https:\/\/[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.goatcounter\.com\/?$/.test(site) ||
      location.origin !== canonical.origin || ![canonical.pathname, `${canonical.pathname}index.html`].includes(location.pathname)) return;

  const endpoint = new URL(site);
  window.goatcounter = { path: canonical.pathname };
  const script = document.createElement("script");
  script.src = "https://gc.zgo.at/count.js";
  script.async = true;
  script.dataset.goatcounter = new URL("/count", endpoint).href;
  script.addEventListener("load", async () => {
    try {
      const path = encodeURIComponent(canonical.pathname);
      const response = await fetch(new URL(`/counter/${path}.json`, endpoint), { credentials: "omit" });
      if (!response.ok) return;
      const count = String((await response.json()).count ?? "");
      if (!/^\d[\d,.\s]*$/.test(count)) return;
      counter.querySelector("strong").textContent = count;
      counter.hidden = false;
    } catch {
      // The page remains usable when analytics is blocked or unavailable.
    }
  }, { once: true });
  document.head.append(script);
})();
