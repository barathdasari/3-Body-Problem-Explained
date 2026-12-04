const netflixSource = "https://www.netflix.com/tudum/articles/3-body-problem-cast-guide";
const tencentSource = "https://www.youtube.com/watch?v=EmXwuRkJ5DI";

const profiles = {
  "Ye Wenjie": {
    meta: "NETFLIX 2024 + TENCENT 2023 · ASTROPHYSICIST",
    copy: "A gifted astrophysicist whose experiences during China’s Cultural Revolution shape a decision at the Red Coast installation. The consequences of that choice reach far beyond her own lifetime. Both live-action adaptations tell this part of the story, but they cast and frame the character differently.",
    source: netflixSource
  },
  "Wang Miao": {
    meta: "TENCENT 2023 · NANOMATERIALS SCIENTIST",
    copy: "A nanomaterials researcher drawn into the investigation after scientists begin dying and the foundations of physics appear to behave impossibly. His work brings him into contact with the Science Frontiers organisation and the mysterious Three-Body game.",
    source: tencentSource
  },
  "Shi Qiang": {
    meta: "TENCENT 2023 · POLICE OFFICER",
    copy: "A blunt, resourceful police officer who brings Wang Miao into the investigation. Shi Qiang relies on practical judgement and human behaviour where the scientists are tempted to see only abstract puzzles. Netflix’s Da Shi is the counterpart of this source character in a separate adaptation.",
    source: tencentSource
  },
  "Jin Cheng": {
    meta: "NETFLIX 2024 · THEORETICAL PHYSICIST · OXFORD FIVE",
    copy: "A brilliant theoretical physicist and one of the Oxford Five. Jin is driven by curiosity about fundamental questions, and her search for answers draws her into the unfolding crisis. She is a Netflix-created adaptation character rather than a one-to-one screen version of a single novel character.",
    source: netflixSource
  },
  "Auggie Salazar": {
    meta: "NETFLIX 2024 · NANOTECHNOLOGY PIONEER · OXFORD FIVE",
    copy: "A leading nanotechnology researcher and member of the Oxford Five. Auggie is focused on the consequences of scientific work in the real world, and she struggles with the moral cost of what her expertise makes possible.",
    source: netflixSource
  },
  "Da Shi": {
    meta: "NETFLIX 2024 · FORMER INTELLIGENCE OFFICER",
    copy: "Clarence 'Da' Shi is an unconventional former intelligence officer investigating a pattern of deaths in the scientific community. His street-level instincts and scepticism complement the scientists’ technical expertise. He is the Netflix adaptation’s counterpart to Shi Qiang.",
    source: netflixSource
  },
  "Saul Durand": {
    meta: "NETFLIX 2024 · PHYSICS RESEARCH ASSISTANT · OXFORD FIVE",
    copy: "A gifted but unfocused physics researcher and member of the Oxford Five. Saul initially appears to be on the edge of the group’s ambitions, but the crisis places him in a position that demands more of him than he expects.",
    source: netflixSource
  },
  "Will Downing": {
    meta: "NETFLIX 2024 · PHYSICS TEACHER · OXFORD FIVE",
    copy: "A former member of the Oxford Five who now teaches physics. Will’s personal circumstances and enduring connections to his friends give the cosmic crisis an intimate, human dimension.",
    source: netflixSource
  },
  "Jack Rooney": {
    meta: "NETFLIX 2024 · ENTREPRENEUR · OXFORD FIVE",
    copy: "A blunt, outspoken member of the Oxford Five who turned his physics education into a successful snack business. His humour and appetite for life make him an unexpectedly grounding presence in the group.",
    source: netflixSource
  },
  "Raj Varma": {
    meta: "NETFLIX 2024 · NAVAL OFFICER",
    copy: "A disciplined naval officer from a military family. Raj’s professional responsibilities place him inside humanity’s response to the threat, while his relationship with Jin creates a personal connection to the Oxford Five.",
    source: netflixSource
  },
  "Thomas Wade": {
    meta: "NETFLIX 2024 · INTELLIGENCE LEADER",
    copy: "The forceful head of an elite intelligence operation. Wade thinks in terms of strategic outcomes and is willing to make severe choices in pursuit of humanity’s survival.",
    source: netflixSource
  },
  "Mike Evans": {
    meta: "NETFLIX 2024 · ENVIRONMENTALIST AND INDUSTRIALIST",
    copy: "A wealthy environmentalist whose organisation becomes central to the story’s human response to the signal. The series presents both younger and older versions of Evans across its timelines.",
    source: netflixSource
  },
  "Tatiana": {
    meta: "NETFLIX 2024 · MEMBER OF EVANS’ ORGANISATION",
    copy: "Raised within Mike Evans’ organisation, Tatiana is deeply committed to its mission and acts as one of its most direct agents in the outside world.",
    source: netflixSource
  },
  "Sophon": {
    meta: "NETFLIX 2024 · VIRTUAL-REALITY AVATAR",
    copy: "A mysterious figure encountered inside the Three-Body virtual-reality experience. The name also has a distinct meaning in the wider science-fiction setting, so this entry refers specifically to the Netflix series’ on-screen presentation.",
    source: netflixSource
  }
};

const characterPageRoutes = {"Ye Wenjie":"ye-wenjie","Wang Miao":"wang-miao","Shi Qiang":"shi-qiang","Jin Cheng":"jin-cheng","Auggie Salazar":"auggie-salazar","Da Shi":"da-shi"};

const searchIndex = [
  ["The Dark Forest","A fictional theory of cosmic sociology and strategic silence.","./pages/guides/concepts.html#dark-forest"],
  ["Sophons","Advanced fictional particles used for surveillance and interference.","./pages/guides/concepts.html#sophons"],
  ["The Three-Body Problem","The classical mechanics problem of three mutually gravitating bodies.","./pages/guides/concepts.html#three-body-problem"],
  ["Wallfacer Project","A strategy built around private plans and opaque intentions.","./pages/guides/concepts.html#wallfacer-project"],
  ["Netflix adaptation","The 2024 international live-action series.","#adaptation-netflix"],
  ["Tencent adaptation","The 2023 Chinese live-action series.","#adaptation-tencent"],
  ["Animation","The Chinese animated adaptation.","#adaptation-animation"],
  ["Netflix episode guide","All eight Season 1 episodes.","./pages/episodes/netflix-season-1.html"],
  ["Netflix Season 1 explained","Full plot, science, concepts and character motivations for all eight episodes.","./pages/guides/netflix-season-1-explained.html"],
  ["Concept glossary","Plain-language explanations of the science, technology and strategy.","./pages/guides/concepts.html"],
  ["Tencent episode guide","Thirty numbered episodes.","./pages/episodes/tencent-season-1.html"],
  ["Tencent Three-Body explained","All 30 episodes with plot logic, character motivations and science context.","./pages/guides/tencent-season-1-explained.html"],
  ["Bilibili animation explained","All 15 episodes covering the Wallfacer era and The Dark Forest.","./pages/guides/animation-season-1.html"],
  ["Bilibili animation characters","Adaptation-specific profiles for Luo Ji, Shi Qiang and other animated characters.","./pages/characters/animation.html"],
  ["Episode guides","Browse adaptation-specific episode guides.","./pages/episodes/index.html"],
  ["Timeline","A high-level chronology of the story.","#timeline"],
  ...Object.entries(profiles).map(([name, profile]) => [name, profile.meta + " " + profile.copy, characterPageRoutes[name] ? "./pages/characters/" + characterPageRoutes[name] + ".html" : "#characters"])
];

const searchDialog = document.querySelector("#search-dialog");
const searchInput = document.querySelector("#site-search");
const results = document.querySelector("#search-results");
const topicDialog = document.querySelector("#topic-dialog");

document.querySelector("#search-open")?.addEventListener("click", () => {
  searchDialog.showModal();
  searchInput.focus();
});

document.querySelector("#menu-toggle")?.addEventListener("click", () => {
  document.querySelector(".main-nav")?.classList.toggle("open");
});

document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => document.querySelector(".main-nav")?.classList.remove("open"));
});

function renderResults(query = "") {
  const q = query.trim().toLowerCase();
  const matches = searchIndex.filter(item => !q || (item[0] + " " + item[1]).toLowerCase().includes(q));
  results.replaceChildren();

  if (!matches.length) {
    const empty = document.createElement("p");
    empty.className = "micro-note";
    empty.textContent = "No entries found. Try another term.";
    results.append(empty);
    return;
  }

  matches.forEach(item => {
    const link = document.createElement("a");
    link.href = item[2];
    const title = document.createElement("strong");
    title.textContent = item[0];
    const description = document.createElement("small");
    description.textContent = item[1];
    link.append(title, document.createElement("br"), description);
    link.addEventListener("click", () => searchDialog.close());
    results.append(link);
  });
}

if (results) renderResults();
searchInput?.addEventListener("input", event => renderResults(event.target.value));



document.addEventListener("click", event => {
  const link = event.target.closest("a");
  if (!link) return;
  const nav = document.querySelector(".main-nav");
  if (nav?.classList.contains("open")) nav.classList.remove("open");
});

document.querySelectorAll("img").forEach(img => {
  img.addEventListener("error", () => {
    if (img.classList.contains("dossier-photo")) {
      const fallback = document.createElement("span");
      fallback.className = "image-fallback dossier-photo-fallback";
      fallback.textContent = "PORTRAIT TEMPORARILY UNAVAILABLE";
      fallback.setAttribute("role", "img");
      fallback.setAttribute("aria-label", img.alt + " — portrait temporarily unavailable");
      img.replaceWith(fallback);
      return;
    }
    img.classList.add("image-unavailable");
    img.alt = img.alt + " — image could not load; see the credited source link where provided.";
  });
});


// Adaptation selector: only show characters from the selected screen continuity.
const sourceDescriptions = {
  netflix: ["NETFLIX · 2024", "An eight-episode international live-action adaptation centred on the Oxford Five. Character functions from the novels are redistributed across a contemporary ensemble."],
  tencent: ["TENCENT · 2023", "A 30-episode Chinese-language live-action adaptation that follows Wang Miao, Shi Qiang and Ye Wenjie through a slower investigative structure."],
  animation: ["BILIBILI · 2022", "A 15-episode animated adaptation based on The Dark Forest, moving the focus to Luo Ji and the Wallfacer era. Its character gallery is being built from animation-specific artwork."]
};
const sourceButtons = document.querySelectorAll(".source-choice");
const characterCards = document.querySelectorAll("#character-grid [data-source]");
const sourceIntro = document.querySelector("#source-intro");
function selectSource(source) {
  sourceButtons.forEach(button => {
    const active = button.dataset.source === source;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  characterCards.forEach(card => {
    const show = card.dataset.source === source;
    card.hidden = !show;
    card.classList.toggle("is-visible", show && card.classList.contains("source-empty"));
  });
  if (sourceIntro && sourceDescriptions[source]) {
    sourceIntro.replaceChildren();
    const heading = document.createElement("strong");
    heading.textContent = sourceDescriptions[source][0];
    const copy = document.createElement("p");
    copy.textContent = sourceDescriptions[source][1];
    sourceIntro.append(heading, copy);
  }
}
sourceButtons.forEach(button => button.addEventListener("click", () => selectSource(button.dataset.source)));
if (sourceButtons.length) selectSource("netflix");
