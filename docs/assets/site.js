{
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Muted autoplay clips: under reduced motion they wait for the viewer to press play.
  for (const v of document.querySelectorAll("video[data-auto]")) {
    if (reduce) { v.removeAttribute("autoplay"); v.controls = true; v.pause(); }
  }

  // Sound on / off for the film.
  const film = document.getElementById("film");
  const sound = document.getElementById("sound");
  if (film && sound) {
    const label = sound.querySelector("span");
    const show = () => {
      label.textContent = film.muted ? sound.dataset.on : sound.dataset.off;
      sound.setAttribute("aria-pressed", String(!film.muted));
    };
    sound.addEventListener("click", () => {
      film.muted = !film.muted;
      if (!film.muted) { film.currentTime = 0; film.play().catch(() => {}); }
      show();
    });
    show();
  }

  // Background behind the real cut-out (VP9 with alpha). WebKit (Safari, every iPhone browser) shows
  // VP9 alpha as black, so it gets the version with the checkerboard baked in and no switcher.
  const stage = document.getElementById("stage");
  const webkit = /AppleWebKit/.test(navigator.userAgent) && !/Chrome|Chromium|Edg|Firefox|FxiOS|CriOS|EdgiOS/.test(navigator.userAgent)
    || /iPhone|iPad|iPod/.test(navigator.userAgent);
  if (stage) {
    const ev = stage.querySelector("video");
    const chips = document.querySelectorAll(".chip");
    if (webkit) {
      ev.src = ev.dataset.fallback;
      ev.load();
      const row = document.getElementById("chips");
      if (row) row.hidden = true;
    }
    for (const c of chips) {
      c.addEventListener("click", () => {
        stage.dataset.bg = c.dataset.bg;
        for (const o of chips) o.setAttribute("aria-pressed", String(o === c));
      });
    }
  }

  // The latest release from GitHub: its version, and the installer itself, so Download starts the file
  // instead of opening the releases page. Without an answer the buttons keep the releases page.
  const ver = document.getElementById("ver");
  const dialog = document.getElementById("dl");
  fetch("https://api.github.com/repos/laithmh/rotolom-app/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => {
      if (!j) return;
      const tag = typeof j.tag_name === "string" ? j.tag_name.replace(/^v/, "") : "";
      if (ver && /^[0-9][0-9A-Za-z.\-]*$/.test(tag)) { ver.textContent = ver.dataset.label.replace("{v}", tag); ver.hidden = false; }
      const exe = (Array.isArray(j.assets) ? j.assets : []).find((a) =>
        a && /^rotoLOM-Setup-[0-9]+\.[0-9]+\.[0-9]+\.exe$/.test(a.name) &&
        typeof a.browser_download_url === "string" &&
        a.browser_download_url.startsWith("https://github.com/laithmh/rotolom-app/releases/download/"));
      if (!exe) return;
      for (const a of document.querySelectorAll("a[data-dl]")) a.href = exe.browser_download_url;
      const name = document.getElementById("dl-name");
      if (name) name.textContent = exe.name;
      const file = document.getElementById("dl-file");
      if (file && Number.isFinite(exe.size)) {
        file.textContent = file.dataset.label.replace("{name}", exe.name).replace("{size}", String(Math.round(exe.size / 1048576)));
      }
      // After the click the browser downloads the file and the page stays: show what to do next.
      if (dialog && typeof dialog.showModal === "function") {
        for (const a of document.querySelectorAll("a[data-dl]")) {
          a.addEventListener("click", () => { setTimeout(() => { if (!dialog.open) dialog.showModal(); }, 300); });
        }
      }
    })
    .catch(() => {});
}
