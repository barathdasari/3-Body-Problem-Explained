(() => {
  "use strict";
  const KEY="tbp-bgm-enabled", VOL="tbp-bgm-volume";
  const root="/assets/audio/";
  const tracks={
    home:{label:"Main Title",file:"main-title.mp3"},
    characters:{label:"Character archive",file:"characters.mp3"},
    orbit:{label:"Orbit map",file:"orbit-map.mp3"},
    episodes:{label:"Episode guide",file:"episodes.mp3"},
    physics:{label:"Physics & concepts",file:"physics.mp3"},
    relationships:{label:"Relationships",file:"relationships.mp3"},
    gallery:{label:"Visual archive",file:"gallery.mp3"}
  };
  const path=location.pathname.toLowerCase();
  let section="home";
  if(path.includes("/characters/"))section="characters";
  if(path.includes("orbit-map"))section="orbit";
  if(path.includes("/episodes/")||path.includes("season-1"))section="episodes";
  if(path.includes("/guides/concepts"))section="physics";
  if(path.includes("/relationships/")&&!path.includes("orbit-map"))section="relationships";
  if(path.includes("/gallery/"))section="gallery";
  const track=tracks[section];
  const audio=new Audio(root+track.file);
  audio.loop=true; audio.preload="none";
  audio.volume=Math.max(0,Math.min(1,Number(localStorage.getItem(VOL)??"0.28")));
  const panel=document.createElement("aside");
  panel.className="tbp-audio";
  panel.innerHTML='<button class="tbp-audio-toggle" type="button" aria-pressed="false"><span class="tbp-audio-icon">♪</span><span class="tbp-audio-label">Sound off</span></button><span class="tbp-audio-track"></span><label class="tbp-audio-volume" title="Music volume"><span>VOL</span><input type="range" min="0" max="1" step=".01" aria-label="Music volume"></label>';
  document.body.appendChild(panel);
  const toggle=panel.querySelector("button"), label=panel.querySelector(".tbp-audio-label"), info=panel.querySelector(".tbp-audio-track"), volume=panel.querySelector("input");
  volume.value=audio.volume;
  info.textContent=track.label;
  let enabled=localStorage.getItem(KEY)==="true";
  function paint(){toggle.setAttribute("aria-pressed",String(enabled));label.textContent=enabled?"Sound on":"Sound off";panel.classList.toggle("is-playing",!audio.paused);}
  async function start(){
    enabled=true;localStorage.setItem(KEY,"true");paint();
    try{await audio.play();info.textContent=track.label;}
    catch(e){info.textContent="Add authorized track: "+track.file;enabled=false;localStorage.setItem(KEY,"false");paint();}
  }
  function stop(){enabled=false;localStorage.setItem(KEY,"false");audio.pause();audio.currentTime=0;info.textContent=track.label;paint();}
  toggle.addEventListener("click",()=>enabled?stop():start());
  volume.addEventListener("input",()=>{audio.volume=Number(volume.value);localStorage.setItem(VOL,String(audio.volume));});
  audio.addEventListener("error",()=>{if(enabled){enabled=false;localStorage.setItem(KEY,"false");info.textContent="Track file not installed";paint();}});
  paint();
  if(enabled){audio.play().then(()=>paint()).catch(()=>{info.textContent="Tap sound to resume";paint();});}
  window.addEventListener("pagehide",()=>audio.pause());
})();