# Three-Body Explained

A cinematic, responsive fan encyclopedia for the screen adaptations of Liu Cixin's *The Three-Body Problem*. Built as a lightweight static site for GitHub Pages.

## Live site

After enabling GitHub Pages with **GitHub Actions** as the build and deployment source, the site will be published at:

https://barathdasari.github.io/3-Body-Problem-Explained/

## Included in this first release

- Cinematic landing page and responsive navigation
- Adaptation gallery for Netflix (2024), Tencent (2023) and Chinese animation
- Adaptation-labelled character dossiers for key Netflix and Tencent characters
- Archive search covering lore, adaptations and character entries
- Lore explainers: Dark Forest, Sophons, three-body problem and Wallfacer Project
- High-level timeline and adaptation-specific field guides
- Client-side archive search
- GitHub Actions deployment workflow

## Deploy

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` deploys the site on every push to `main`.
4. Check **Actions** for the deployment result.

No build step or package installation is required; this is a static HTML/CSS/JavaScript site.

## Image credits and rights

Promotional images are embedded from their source hosts for editorial identification. Rights remain with their respective copyright holders and distributors. This independent fan project is not affiliated with Netflix, Tencent, Cixin Liu, or any production company. If you own rights to an image and want it removed, please open an issue.

Current image sources:
- Netflix key art: [GQ Taiwan](https://www.gq.com.tw/article/三體-3體-netflix-原著作者-劉慈欣)
- Tencent *Three-Body* promotional artwork: [AlphaCode / PR Times](https://prtimes.jp/main/html/rd/p/000000086.000033753.html)
- Animation poster: [TMDB](https://www.themoviedb.org/tv/97113/images/posters)
- Additional Netflix character artwork: [KinoNews](https://www.kinonews.ru/poster233946/)

External image hosts may change their URLs or access policies. Replace these with locally hosted, licensed assets for a more robust public release.

Character references are based on official adaptation materials, including [Netflix Tudum’s cast guide](https://www.netflix.com/tudum/articles/3-body-problem-cast-guide) and [Tencent Video’s official series synopsis](https://www.youtube.com/watch?v=EmXwuRkJ5DI). The dossiers are concise editorial summaries, not reproductions of dialogue or scripts.

## Editorial note

This project distinguishes screen adaptations instead of merging their casts, timelines or story details. Explanations are original summaries, not reproductions of scripts or books. Spoiler-sensitive deep dives should be labelled by adaptation and episode.


## Character and episode archive

The expanded archive adds permanent character pages and adaptation-specific episode guides:

- Character dossiers: [Ye Wenjie](pages/characters/ye-wenjie.html), [Wang Miao](pages/characters/wang-miao.html), [Shi Qiang](pages/characters/shi-qiang.html), [Jin Cheng](pages/characters/jin-cheng.html), [Auggie Salazar](pages/characters/auggie-salazar.html), and [Da Shi](pages/characters/da-shi.html).
- Episode guide hub: [Browse episode guides](pages/episodes/index.html), with anchored Netflix episode entries and cross-links to character dossiers.
- Character dossiers include selected Netflix episode connections; Tencent profiles link to the verified series index without inventing per-episode appearances.
- [Visual archive / source-credited stills gallery](pages/gallery/index.html) with adaptation labels and publisher/source links. The initial gallery includes only stills whose subject/adaptation could be identified from the publishing source.
- [Relationship maps](pages/relationships/index.html) covering key Netflix and Tencent connections in separate continuity sections; episode-specific changes are reserved for later verified cross-linking.
- [Netflix Season 1](pages/episodes/netflix-season-1.html) includes all eight official episode titles, paraphrased spoiler-light summaries and expandable spoiler notes.
- [Tencent Three-Body (2023)](pages/episodes/tencent-season-1.html) includes a numbered 30-episode index. The guide does not invent individual episode titles or summaries where they have not been verified.

Reference sources:
- [Netflix Tudum — 3 Body Problem Season 1 episode recap guide](https://www.netflix.com/tudum/articles/3-body-problem-season-1-episode-recap-guide)
- [Netflix — 3 Body Problem official series page](https://www.netflix.com/in/title/81024821)
- [WeTV — Three-Body (2023), episode listing](https://wetv.vip/en/play/h31rop8wfso9jnh-Three-Body/c0045zkzkqr-EP30%3A%20Three-Body)

The site keeps the Netflix, Tencent and animated adaptations as separate continuities. Character entries are editorial summaries, not reproductions of scripts or dialogue.


## Expanded viewer guides
- [Complete Netflix Season 1 explanation](pages/guides/netflix-season-1-explained.html): all eight episodes explained with plot logic, character motivations, science, strategy, consequences and unresolved questions.
- [Concept glossary](pages/guides/concepts.html): plain-language definitions for the three-body problem, San-Ti, Sophons, Red Coast, Fermi paradox, ETO, Dark Forest, Wallfacers, Staircase Project, nanofibres, accelerators and related terms.
- Character dossiers now include source-credited adaptation stills, with separate Netflix and Tencent images for Ye Wenjie.
- Tencent's 30 numbered episode links open the official WeTV series listing. Individual episode summaries are not fabricated where reliable public synopses are unavailable.


## Viewer-first experience
- [Story primer](pages/guides/story-primer.html): a narrative introduction to the first-contact decision, the Trisolaran survival crisis, the threat to Earth and the different story arcs covered by each adaptation.
- The homepage character archive has Netflix, Tencent and Bilibili Animation filters. Character portraits are adaptation-specific; animation artwork links back to its publishing sources. Characters without a verified portrait are not represented with a still from another continuity.
- [Concept glossary](pages/guides/concepts.html) now includes a deeper physics chapter: Newtonian gravity, coupled equations, two-body versus three-body motion, numerical integration, deterministic chaos, Lyapunov sensitivity and orbital stability.
- Concept links open contextual overlay explanations rather than navigating away or jumping down the page. Popups distinguish established science, fictional extrapolation and why the concept matters to the story.
- Shared popup explanations cover the three-body problem, gravity, chaos, orbital stability, Alpha Centauri, Sophons, quantum entanglement, the speed of light, particle accelerators, nanofibres, radio astronomy, the Fermi paradox, Dark Forest theory, Wallfacers, Red Coast, ETO, the Staircase Project and related concepts.


- [Bilibili animation character archive](pages/characters/animation.html): separate featured profiles for Luo Ji, Shi Qiang, Zhuang Yan and Ye Wenjie, with adaptation-specific artwork and publisher credits.

- [Tencent 2023 full episode guide](pages/guides/tencent-season-1-explained.html): all 30 episodes with original paraphrased plot recaps and explanatory notes.
- [Bilibili 2022 animation guide](pages/guides/animation-season-1.html): all 15 official episode titles with story recaps and explanations of the Wallfacer arc and science-fiction concepts.


## Complete adaptation guides
- **Netflix 2024:** [Season 1 explained](pages/guides/netflix-season-1-explained.html) — eight episodes, character motivations, science and finale.
- **Tencent 2023:** [All 30 episodes explained](pages/guides/tencent-season-1-explained.html) — investigation, Red Coast history, ETO factions, Sophons and finale. The finale is consolidated into episode 30 to match the official episode count.
- **Bilibili animation 2022:** [All 15 episodes explained](pages/guides/animation-season-1.html) — the Wallfacer era, Breakers, strategic deception and Dark Forest ideas.
- [Tencent episode index](pages/episodes/tencent-season-1.html) links directly to each chapter in the complete walkthrough.
- Episode concept links open contextual popups; glossary links also open overlays without moving the reader down the page.
- The concept glossary distinguishes established physics from fictional extrapolations and includes a deeper chapter on gravity, three-body dynamics, numerical prediction, chaos and orbital stability.

