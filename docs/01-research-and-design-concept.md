# Portfolio v2: research and design concept

Status: **direction approved (13 Dec 2026), with revision 2 and the v1 colour palette.** There is no website code yet.
Visual mockups are on the design canvas: https://claude.ai/artifact/3bDUVK1a2qAKoDvy4ZZKzH

---

## Phase 1: research

I opened every site below in a browser on 13 Dec 2026 to check that it is live and to take a screenshot. The screenshots are on the canvas, on the "Phase 1 — research references" board.

| # | Site | Type | What makes it interesting | Take (as an idea) | Avoid copying |
|---|------|------|---------------------------|-------------------|---------------|
| 1 | [Brittany Chiang](https://brittanychiang.com) | Frontend | A fixed left column holds the intro and in-page nav while the content scrolls on the right. A cursor spotlight sits on a navy ground. | Navigation that shows the active section. Hovering a list item dims the others. Restraint. | The navy/teal split layout. It is one of the most cloned portfolios, and recruiters recognise it. |
| 2 | [Adham Dannaway](https://www.adhamdannaway.com) | Design + dev | The hero face is split into a "designer" half and a "coder" half, so his two identities read in one second. | Showing several identities in one hero visual. This is where our three-lens card comes from. | The literal split-face art and the dated grey layout. |
| 3 | [Dennis Snellenberg](https://dennissnellenberg.com) | Awwwards SOTD | Magnetic buttons, page transitions, huge type, and his local time in the footer. | CTAs that lift when hovered. Location and local time in the footer. | The preloader, scroll-hijacking, and vagueness about what he actually does. |
| 4 | [Bruno Simon](https://bruno-simon.com) | 3D / WebGL | The whole portfolio is a Three.js world you drive through. | One memorable idea beats ten small effects. | 3D as navigation. It is heavy, and a recruiter skimming for 30 seconds can't find the facts. |
| 5 | [Josh W. Comeau](https://www.joshwcomeau.com) | Frontend | Whimsical micro-interactions, a sound toggle and polished chips. | Hover details that reward curiosity. A good tag/chip system. | His illustrated personal brand. |
| 6 | [Rauno Freiberg](https://rauno.me) | Interaction | Calm typography with one moving shape and precise interactions. | Polish over quantity. | Abstract minimalism that hides what you do. |
| 7 | [Harrison Jansma](https://harrisonjansma.com) | Data / ML | The headline sits next to a technical diagram card, with a stat row and a clear Résumé button. | A technical "artifact" card in the hero. This is the closest precedent for our lens card. | Big numbers. We only state true facts. |
| 8 | [Kerry Kolosko](https://kerrykolosko.com) | Power BI | The report visuals are the portfolio. | Real dashboard screenshots, titled with the insight. | Weak hierarchy and a generic light theme. |
| 9 | [Angie Jones](https://angiejones.tech) | Test automation | A typewriter headline cycles through her roles, with a strong photo. | Several roles in one headline, which we turn into an interactive lens. | The typewriter effect. It is a cliché and screen readers handle it badly. |
| 10 | [Olaolu Olawuyi](https://olaolu.dev) | Software eng. | A prose-first, readable intro with one accent colour. | Plain language and generous line height. | Long paragraphs above the fold. The coloured-phrase headline. |
| 11 | [Jhey Tompkins](https://jhey.dev) | Design eng. | A grid-paper background, animated underlines and scrambled text. | A subtle dot grid and small text micro-interactions. | Scrambled text and monospace everywhere. |
| 12 | [Linear](https://linear.app) | Dark UI benchmark | Not a portfolio. It is the reference for premium dark UI: layered surfaces, 1 px borders, restrained light. | Layered surfaces and glow used sparingly. | Its gradients and the purple "SaaS glow" look. |

Galleries I scanned: [Awwwards › Portfolio](https://www.awwwards.com/websites/portfolio/), [Dribbble](https://dribbble.com/search/developer-portfolio-dark), [Land-book › Portfolio](https://land-book.com/?category=portfolio), [Godly](https://godly.website) (it now redirects to recent.design), and [Behance](https://www.behance.net/search/projects/developer%20portfolio).

**What the research shows:** the portfolios that win awards are built for other designers, and the ones that get people hired are built for a recruiter skimming for 30 seconds. For a student, the best design is **clear within 5 seconds, then rewards curiosity**. QA and data portfolios in particular are visually weak (mostly plain GitHub Pages templates), which is an opportunity for you.

---

## Phase 2: design concept, "Build · Test · Analyze"

### 1. Overall direction
You have one profile with three lenses. The site's signature element is a **lens card** in the hero with three tabs:

- **Build** shows a React component and its responsive preview.
- **Test** shows a Selenium/NUnit test run, with lines that pass one by one.
- **Analyze** shows a SQL query and the bar chart it produces.

Switching a lens recolours the page accent. One interaction tells a recruiter that you work across frontend, testing and data, and **it shows the skills instead of listing them**. That colour code then runs through the whole site: skill groups, project cards and the timeline.

### 2. Colour palette (final: your v1 colours, chosen 13 Dec 2026)
| Role | Name | HEX | Contrast on Ink |
|------|------|-----|-----------------|
| Page ground | Ink | `#05070d` | — |
| Alternate band | Band | `#090c14` | — |
| Cards | Surface | `#0d111b` | — |
| Chips, tabs | Raised | `#151a27` | — |
| Borders | Line | `#1e2433` | — |
| Hover border | Line strong | `#2c3346` | — |
| Headings | Text | `#e8ebf4` | 16.7:1 |
| Body | Body | `#b9bfce` | 10.9:1 |
| Labels | Muted | `#a2a9bc` | 8.6:1 |
| Frontend accent | Build blue (v1 accent) | `#6f9bf2` | 7.4:1 |
| Testing accent | Signal lime (v1 pop) | `#d4ff24` | 17.4:1 |
| Data accent | Insight coral (new in v2) | `#FF8F6B` | 9.0:1 |

**Why it works:**
- The near-black ground, blue and lime carry over from v1, so the new site stays recognisably *yours*.
- v1 had only two accents. Coral is added as the third lens colour, because the three career areas each need their own colour.
- **Lime is used sparingly:** on the Test lens, as the headline underline ("work", "data"), and on the availability dot. It is never used to fill a large area, because at 17:1 contrast it overpowers everything around it.
- The contour lines run blue → lime, like v1, and follow the active lens.
- Every text colour passes WCAG AA.
- The earlier graphite palette (`#0D1017`, `#79A8FF`, `#5FD3A0`) is still in the canvas's version history if you ever want to compare again.

### 3. Typography (final: your v1 fonts)
- **IBM Plex Sans 600** for headings and **400/500** for body text. It has the full German character set.
- **IBM Plex Mono** only inside code, test logs and SQL.
- Type scale: H1 58 · H2 44 · H3 24/21 · lead 18 · body 16–17 · small 14.

### 4. Site structure (single page plus case-study pages later)
1. Sticky nav: logo, About, Skills, Projects, Research, Experience, Contact, an EN | DE switch and a Download CV button
2. Hero: photo, headline, the three areas, CTAs, availability badge, lens card
3. Quick-facts strip: degree · university · what you are looking for · where (worldwide)
4. About: a short story, plus three cards (Build / Test / Analyze)
5. Skills: three toolkit cards with "used" and "learning" chips
6. Projects: a filter (All/Build/Test/Analyze) and case-study cards
7. Research and academic work: software quality research and the AI in SE seminar
8. Experience and education: a timeline colour-coded by lens
9. Contact: a closing CTA band and footer

### 5–6. Desktop and mobile
- **Desktop:** the hero is two columns (text and lens card), the skills and projects grids are three columns, and the max content width is 1240 px.
- **Mobile:**
  - Everything stacks into one column.
  - The lens card moves under the intro, with full-width 44 px tabs and no auto-cycle.
  - Skills show one lens at a time.
  - The project filter becomes a horizontal chip row.
  - The menu opens as a full-screen sheet.

### 7. Hero
- **Headline:** "I build web interfaces, test that they work, and read the data they produce."
- **Subline:** the three areas, plus what you're looking for: working student roles, internships, a Master's thesis and junior positions, anywhere in the world.
- **Buttons:** View projects (primary) and Download CV (secondary).
- **Availability badge:** "Available now · open to roles worldwide — on-site, hybrid or remote". There is no graduation date.
- **Background:** the topographic contour field from your v1 site (see Revision 2).

### 8. Skills
The skills section is honest by design:
- **Solid chip** means "used in projects".
- **Dashed chip with a coral dot** means "currently learning". Right now that is only Cypress.
- **No percentage bars.** "React 80%" means nothing to a recruiter and invites awkward interview questions.

### 9. Projects
Each card has:
- a lens-coloured preview area (the real screenshot goes here)
- the lens and project type: *Personal* / *Academic* / *In progress · learning*
- a title, a one-line problem → result description, stack pills, and GitHub and demo links

The type label keeps academic work and personal practice clearly separate. Later, each card can open a case-study page with Context → What I did → What I learned.

### 10. Animation and interaction spec
See the table on the canvas's "Visual system" board. In short:
- the lens switch cross-fades in 240 ms
- the test log prints line by line
- bars grow when scrolled into view
- sections fade and rise once
- cards lift on hover
- buttons lift and glow
- the contour field from v1 sits behind the hero (it flows for 5 s, then moves only with the pointer)
- the EN | DE switch swaps all text in place
- the nav hides when you scroll down

Everything respects `prefers-reduced-motion`, and no content waits for an animation before it becomes readable.

### 11. Component breakdown
| Component | Used in |
|-----------|---------|
| `SiteNav` (desktop bar, mobile sheet) | everywhere |
| `Button` (primary, secondary) | hero, contact, cards |
| `LensSwitcher` and `LensPanel` ×3 (code, test log, chart) | hero |
| `FactStrip` | under the hero |
| `SectionHeader` (label and H2) | every section |
| `SkillCard` and `Chip` (used, learning) | skills |
| `FilterTabs` and `ProjectCard` | projects |
| `ResearchCard` (definition list) | research |
| `Timeline` and `TimelineItem` | experience |
| `ContactBand` and `Footer` | end of page |

### 12. Recommended stack
**Plain HTML, CSS and JavaScript with no framework, built with Vite and deployed on GitHub Pages.**
- The site is mostly content plus a handful of interactions (tabs, a filter, scroll reveals). React would add a build step and a runtime without solving a real problem.
- Writing it by hand demonstrates the HTML/CSS/JS fundamentals that recruiters check first.
- Animations use CSS transitions and `IntersectionObserver`. That means no GSAP, AOS, Three.js or smooth-scroll library.
- PHP isn't needed. The contact section uses `mailto:` and links. If you later want a form, a free service like Formspree is enough.
- A Cypress smoke-test suite for the site itself is a natural testing project for your portfolio.

---

---

## Revision 2 (13 Dec 2026, after your feedback)

**1. Background animation from v1, ported into the hero.** Your old site's hero canvas draws a *topographic contour field*:
- Five soft "blobs" drift slowly across the hero. Their combined height forms a landscape.
- The field is sampled on a 14 px grid. *Marching squares* turns that grid into 8 contour lines (iso-lines). Each line is a little more opaque than the one before it.
- The lines are stroked with a gradient. It now uses the active lens colour (blue / mint / coral) instead of v1's blue→lime.
- With a mouse, the pointer adds a moving bump that pushes the lines aside.
- It flows for 5 s after load, then animates only while the pointer moves. It is throttled to ~30 fps and pauses when off-screen or in a hidden tab. Under `prefers-reduced-motion` it is drawn once and stays still.
- A radial CSS mask fades it out towards the edges.

**2. English and German.**
- There's an EN | DE switch in the nav.
- In the build there will be separate `/en/` and `/de/` pages (good for SEO and for sharing the right link), with `hreflang` tags.
- The German text reuses your v1 translations and uses formal "Sie".

**3. Real content from v1:**
- **Projects:** the Power BI KPI dashboard, the food ordering website (Bachelor's project), the bilingual portfolio v1, and under "More projects": smart irrigation IoT, café billing, Selenium C# and Cypress (marked as learning).
- **Research:** TraceSEC research practical (WiSe 2025/26, grade 1.7) and the AI in SE seminar (SoSe 2026, grade 1.3).
- **Timeline:** M.Sc. (in progress, no end date), SmartBridge frontend internship (Jan–Apr 2021), B.Tech. Computer Engineering (P P Savani University, 2017–2021) and courses.
- **Languages:** English C1, German basic (actively learning).

**4. Wording.**
- All graduation dates are removed.
- The contact section now reads: "Looking for a working student, intern, thesis candidate or junior? Let's talk." The subline says you are open to roles anywhere in the world (on-site, hybrid or remote) and to Master's thesis topics.

## Still open
1. A photo for the hero (optional; the design works without one).
2. Screenshots for the Power BI dashboard card. It has no public repo, so the card links to screenshots / a case study.
3. Whether "Bilingual portfolio website (v1)" stays as a project once v2 replaces it.

