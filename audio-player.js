(() => {
  "use strict";
  const KEY = "tbp-bgm-enabled";
  const VOL = "tbp-bgm-volume";
  const script = document.currentScript;
  const asset = (file) => new URL("./assets/audio/" + file, script.src).href;
  const tracks = {
    home: { label: "Main title", file: "main-title.mp3" },
    archive: { label: "Encyclopedia archive", file: "archive.mp3" },
    characters: { label: "Character archive", file: "characters.mp3" },
    orbit: { label: "Orbit map", file: "orbit-map.mp3" },
    episodes: { label: "Episode guide", file: "episodes.mp3" },
    physics: { label: "Physics & concepts", file: "physics.mp3" },
    relationships: { label: "Relationships", file: "relationships.mp3" },
    gallery: { label: "Visual archive", file: "gallery.mp3" }
  };
  const path = location.pathname.toLowerCase();
  let section = "home";
  if (path.includes("/archive/")) section = "archive";
  if (path.includes("/characters/")) section = "characters";
  if (path.includes("orbit-map")) section = "orbit";
  if (path.includes("/episodes/") || path.includes("season-1")) section = "episodes";
  if (path.includes("/guides/concepts")) section = "physics";
  if (path.includes("/relationships/") && !path.includes("orbit-map")) section = "relationships";
  if (path.includes("/gallery/")) section = "gallery";
  const track = tracks[section];
  const audio = new Audio(asset(track.file));
  audio.loop = true;
  audio.preload = "none";
  const savedVolume = Number(localStorage.getItem(VOL) ?? "0.28");
  audio.volume = Number.isFinite(savedVolume) ? Math.max(0, Math.min(1, savedVolume)) : 0.28;

  const panel = document.createElement("aside");
  panel.className = "tbp-audio";
  panel.innerHTML = '<button class="tbp-audio-toggle" type="button" aria-pressed="false"><span class="tbp-audio-icon" aria-hidden="true">♪</span><span class="tbp-audio-label">Sound off</span></button><span class="tbp-audio-track" role="status"></span><label class="tbp-audio-volume"><span>VOL</span><input type="range" min="0" max="1" step=".01" aria-label="Music volume"></label>';
  document.body.appendChild(panel);
  const toggle = panel.querySelector("button");
  const label = panel.querySelector(".tbp-audio-label");
  const info = panel.querySelector(".tbp-audio-track");
  const volume = panel.querySelector("input");
  volume.value = String(audio.volume);
  info.textContent = track.label;
  let enabled = localStorage.getItem(KEY) === "true";
  let missing = false;

  function paint() {
    toggle.setAttribute("aria-pressed", String(enabled));
    label.textContent = enabled ? "Sound on" : "Sound off";
    panel.classList.toggle("is-playing", !audio.paused);
  }
  async function start() {
    if (missing) { info.textContent = "Add authorized file: " + track.file; return; }
    try {
      await audio.play();
      enabled = true;
      localStorage.setItem(KEY, "true");
      info.textContent = track.label;
      paint();
    } catch (_) {
      enabled = false;
      localStorage.setItem(KEY, "false");
      info.textContent = "Track unavailable: " + track.file;
      paint();
    }
  }
  function stop() {
    enabled = false;
    localStorage.setItem(KEY, "false");
    audio.pause();
    audio.currentTime = 0;
    info.textContent = track.label;
    paint();
  }
  toggle.addEventListener("click", () => enabled ? stop() : start());
  volume.addEventListener("input", () => {
    audio.volume = Number(volume.value);
    localStorage.setItem(VOL, String(audio.volume));
  });
  audio.addEventListener("error", () => {
    missing = true;
    enabled = false;
    localStorage.setItem(KEY, "false");
    info.textContent = "Track not installed: " + track.file;
    paint();
  });
  paint();
  if (enabled) start();
  window.addEventListener("pagehide", () => audio.pause());
})();