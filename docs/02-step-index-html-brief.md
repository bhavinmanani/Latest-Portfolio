# Milestone: project setup + `index.html` (English homepage, HTML only)

This brief is for the AI agent in **Antigravity**. It tells it what to build, how, and what not to touch.
Bhavin reviews the result against **Part D** before we move on to CSS.

---

## Part A — Rules for the agent (read first)

1. **This milestone is HTML structure only.**
   - No styling: no `<style>` blocks, no `style="…"` attributes, no CSS beyond the empty files listed below.
   - No behaviour: no JavaScript beyond the empty file listed below.
   - It is expected that the page looks like a plain, unstyled document.
2. **No frameworks or libraries.** No React, Tailwind, Bootstrap, jQuery, icon fonts or animation libraries. Vite is the only dev dependency.
3. **No Google Fonts link.** The fonts (IBM Plex Sans and IBM Plex Mono) will be self-hosted in the CSS milestone. This avoids sending visitors' IP addresses to Google, which German courts have treated as a GDPR problem.
4. **Use the copy in Part C word for word.**
   - Don't invent skills, numbers, dates, employers or links.
   - Never add a graduation date.
   - Keep "learning" labels on Cypress and on the learning projects.
5. **For a URL you don't know:**
   - Use `href="#"` and put `<!-- TODO: real URL -->` right after the element.
   - Never guess an email address, LinkedIn URL or GitHub URL.
6. **Indentation:** 2 spaces. Write one short HTML comment at the start of each section (e.g. `<!-- Hero -->`).
7. **Show a plan before creating files.** Ask before running any terminal command other than the ones in Part B.

---

## Part B — Project setup

Run these in the project root (`Portfolio2/`):

```bash
node -v
```
(If this fails, stop and tell Bhavin to install Node.js LTS first.)

```bash
npm init -y
```

```bash
npm install --save-dev vite
```

In `package.json`, set `"private": true` and replace `"scripts"` with:

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview"
}
```

Create this structure. Existing folders and files stay as they are. Do **not** move or delete anything in `assets/img/`, `branding/` or `docs/`.

```
Portfolio2/
├── index.html            ← English homepage (this milestone)
├── css/
│   └── main.css          ← empty for now, with one comment line
├── js/
│   └── main.js           ← empty for now, with one comment line
├── assets/
│   ├── img/              ← already exists (profile-headshot.jpg)
│   ├── cv/               ← empty for now (CV PDFs come later)
│   └── fonts/            ← empty for now
├── public/               ← empty for now (favicon later)
├── .gitignore            ← node_modules/, dist/, .DS_Store
└── package.json
```

Then:

```bash
git init
```

**URL decision:**
- The English page lives at the site root (`/`).
- The German page will live at `/de/` in a later milestone.
- Old v1 links that point to `/en/` get a small redirect page at deployment time.

---

## Part C — What `index.html` must contain

### C1. `<head>`

- `<html lang="en">`
- `<meta charset="utf-8">`, plus the viewport meta with `width=device-width, initial-scale=1`
- `<title>`: **Bhavin Manani — Frontend, Software Testing & Data Analytics**
- `<meta name="description">`: **M.Sc. Web and Data Science student at Universität Koblenz. Frontend development, software testing and data analytics. Open to working student roles, internships, a Master's thesis and junior positions worldwide.**
- `<meta name="theme-color" content="#05070d">`
- **Canonical and language links:**
  - `<link rel="canonical" href="https://bhavinmanani.github.io/">`
  - `<link rel="alternate" hreflang="en" href="https://bhavinmanani.github.io/">`
  - `<link rel="alternate" hreflang="de" href="https://bhavinmanani.github.io/de/">`
  - `<link rel="alternate" hreflang="x-default" href="https://bhavinmanani.github.io/">`
- **Open Graph:**
  - `og:type` = website
  - `og:title` and `og:description` = the same text as the title and description above
  - `og:url` = `https://bhavinmanani.github.io/`
  - `og:locale` = en_US, with alternate de_DE
  - `og:image`: leave it as a TODO comment
- `<link rel="stylesheet" href="/css/main.css">`
- `<script type="module" src="/js/main.js"></script>` in the head (module scripts are deferred automatically)

### C2. Page skeleton (in this order)

```
body
├── a.skip-link  → "Skip to main content" (href="#main")
├── header.site-header
│   └── nav (aria-label="Main")
├── main#main
│   ├── section#top        Hero
│   ├── section            Quick facts (aria-label="Quick facts")
│   ├── section#about
│   ├── section#skills
│   ├── section#projects
│   ├── section#research
│   ├── section#experience
│   └── section#contact
└── footer.site-footer
```

**Headings:**
- There is exactly one `<h1>`, in the hero.
- Every section except Quick facts has an `<h2>`.
- Cards inside sections use `<h3>`.
- Never skip a level.
- Each `<section>` with an `<h2>` gets `aria-labelledby` pointing to that heading's id.

**Class names:** use a simple BEM-style scheme, for example `hero`, `hero__title`, `card`, `card--featured`, `chip`, `chip--learning`. That's all the CSS milestone needs.

### C3. Header / nav

- **Brand link** to `#top`: a decorative "BM" monogram (`aria-hidden="true"`) followed by the visible text **Bhavin Manani**.
- **Menu button** for mobile: `<button class="nav__toggle" type="button" aria-expanded="false" aria-controls="site-menu">Menu</button>`
- **`<ul id="site-menu">`** with links: About (`#about`) · Skills (`#skills`) · Projects (`#projects`) · Research (`#research`) · Experience (`#experience`) · Contact (`#contact`).
- **Language switch:** a small list labelled "Language" (these are links, because EN and DE will be separate pages):
  - `<a href="/" lang="en" hreflang="en" aria-current="page">EN</a>`, with a visually-hidden full name "English"
  - `<a href="/de/" lang="de" hreflang="de">DE</a>`, with a visually-hidden full name "Deutsch"
- **CV link:** **Download CV**, `href="/assets/cv/Bhavin-Manani-CV-EN.pdf"` with the `download` attribute. Add `<!-- TODO: add the PDF -->`.

### C4. Hero (`section#top`)

1. `<canvas class="hero__field" aria-hidden="true"></canvas>`. This is the contour background; it gets drawn in the JS milestone.
2. **Identity row:**
   - An `<img>` with `src="/assets/img/profile-headshot.jpg"`, `alt="Bhavin Manani"`, `width="64" height="64"`, `decoding="async"`. (It will be cropped and converted to WebP/AVIF later.)
   - Name: **Bhavin Manani**
   - Line under it: **M.Sc. Web and Data Science · Universität Koblenz**
3. **`<h1>`:** I build web interfaces, test that they <mark>work</mark>, and read the <mark>data</mark> they produce.
   - Use `<mark class="hero__mark">` on "work" and "data". This becomes the lime underline.
4. **Paragraph:** M.Sc. student in Web and Data Science at Universität Koblenz, working across frontend development, software testing and data analytics. Open to working student roles, internships, a Master's thesis and junior positions — anywhere in the world.
5. **Two links styled as buttons later:**
   - **View projects** → `#projects`. Include an inline arrow SVG with `aria-hidden="true"`.
   - **Download CV** → the same PDF as in the nav.
6. **Availability paragraph:** a decorative dot `<span aria-hidden="true">`, then **Available now · open to roles worldwide — on-site, hybrid or remote**.
7. **Lens card:** `<div class="lens">`, using the ARIA tabs pattern.
   - **Tab list:** `role="tablist"`, `aria-label="Work lens"`. Three `<button role="tab">`: **Build**, **Test**, **Analyze**.
     - Give each tab an `id` and `aria-controls`.
     - The first tab has `aria-selected="true"` and the other two `aria-selected="false" tabindex="-1"`.
   - **A file-name label** next to the tabs: `ProjectCard.jsx`. The JS milestone will change it per tab.
   - **Three `role="tabpanel"` divs,** each with `aria-labelledby` pointing at its tab and `tabindex="0"`. Panels 2 and 3 get the `hidden` attribute.
     - **Build panel:**
       - A `<pre><code>` with:
         ```
         export function ProjectCard({ title, stack }) {
           return (
             <article className="card">
               <h3>{title}</h3>
               <ul>{stack.map(s => <li>{s}</li>)}</ul>
             </article>
           );
         }
         ```
         Escape `<` and `>` as `&lt;` and `&gt;`. No syntax-highlight spans yet.
       - Three empty `<div>`s, `aria-hidden="true"`, class `lens__device` (the 1280 / 768 / 360 mock screens).
       - Caption: **The same component at 1280, 768 and 360 px — responsive by default.**
     - **Test panel:**
       - The command line `$ dotnet test --filter ContactFormTests`.
       - An `<ol>` of 5 passed tests, each with a ✓ (`aria-hidden`), a name and a duration:
         - Submits_form_with_valid_email · 312 ms
         - Shows_error_when_name_is_empty · 188 ms
         - Rejects_invalid_email_format · 201 ms
         - Nav_links_scroll_to_sections · 156 ms
         - Language_switch_keeps_section · 240 ms
       - Summary: **5 passed · 0 failed**, and **Selenium · C# · NUnit**.
     - **Analyze panel:**
       - The query in `<pre><code>`:
         ```
         SELECT channel, COUNT(*) AS orders
         FROM sales GROUP BY channel ORDER BY orders DESC;
         ```
       - Chart title (a `<p>`, not a heading): **Online orders lead every other channel**.
       - The chart is a `<table class="bar-chart">` with a visually-hidden caption "Orders by channel" and columns Channel and Orders. Rows: Online 1,284 · Retail 842 · Partner 517 · Phone 203. (CSS will turn the rows into bars; screen readers still get a real table.)
       - Note: **Sample dataset · SQL → Power BI**.

### C5. Quick facts

A `<dl class="facts">` with four `<div>` groups (`<dt>` + `<dd>`):

| dt | dd |
|---|---|
| Studying | M.Sc. Web and Data Science |
| University | Universität Koblenz |
| Looking for | Working student · Internship · Thesis · Junior |
| Where | Worldwide · on-site, hybrid or remote |

### C6. About (`#about`)

- Small label above the heading: **About** (a `<p class="eyebrow">`, not a heading)
- **h2:** Curious about how the web is built, how it breaks, and what its data says.
- **First paragraph:** I study Web and Data Science at Universität Koblenz. My work sits where three things meet: building web applications, checking that software does what it should, and using data to answer concrete questions.
- **Second paragraph:** In my research practical and my seminar I focused on software quality — from how quality and security requirements show up in real GitHub pull requests to how machine learning is used to automate software testing. I'm now deepening my skills in test automation and modern frontend development.
- **Three cards** (`<ul>` of `<li class="card">`, each with an `<h3>`):
  - **Build:** Responsive interfaces with HTML, CSS, JavaScript and React
  - **Test:** Automated UI tests with Selenium (C#), Cypress next
  - **Analyze:** SQL, Python and Power BI dashboards with clear KPIs
  - Add `data-lens="build"`, `"test"` and `"data"` so CSS can colour them.

### C7. Skills (`#skills`)

- Eyebrow **Skills** · **h2:** Three toolkits, honestly labelled
- **A legend:** **Used in projects** and **Currently learning**.
- **Three cards** (`data-lens` as above). Each has an h3, a one-line description, and a `<ul>` of chips.
- A learning chip gets `class="chip chip--learning"`, plus visually-hidden text " (currently learning)" so it isn't marked by colour alone.

| h3 | line | chips (used) | learning |
|---|---|---|---|
| Build — frontend | Semantic, accessible, responsive interfaces. | HTML, CSS, JavaScript, Bootstrap, React, Responsive design, Git and GitHub | — |
| Test — quality assurance | Checking that software does what it promises. | Testing fundamentals, Selenium (C#), NUnit, Test automation basics | Cypress |
| Analyze — data | Turning raw data into KPIs and clear charts. | SQL, Python, Excel, Power BI, Data visualisation, KPI analysis | — |

### C8. Projects (`#projects`)

- Eyebrow **Projects** · **h2:** Selected work
- **Filter:** a `<div role="group" aria-label="Filter projects">` with 4 buttons (**All**, **Build**, **Test**, **Analyze**).
  - Use `aria-pressed`; All is `"true"`.
  - Add `data-filter="all|build|test|data"`.
  - The buttons won't work until the JS milestone.
- **Featured projects:** a `<ul>` of 3 `<li><article class="card card--project" data-lens="…">`. Each article has:
  - a "kind" label
  - an `<h3>`
  - a description
  - a "Role:" line, with the word "Role:" in `<strong>`
  - a stack `<ul>` of chips
  - links (TODO URLs)

| data-lens | kind | h3 | description | role | stack | links |
|---|---|---|---|---|---|---|
| data | Workshop project | Power BI KPI dashboard | An interactive reporting dashboard that consolidates several data sources with SQL and turns raw data into clear KPI visuals. | Data preparation in SQL, dashboard and visuals in Power BI | Power BI, SQL | Screenshots |
| build data | Bachelor's project | Food ordering website with recommendations | A PHP and MySQL web app for browsing restaurants, ordering and admin management, later extended with an SQL-based recommendation engine. | Web app, MySQL schema and SQL queries over order history | PHP, MySQL, JavaScript, jQuery, Bootstrap | Repository |
| build test | Personal project | Bilingual portfolio website (v1) | A static, accessible EN/DE portfolio with automated end-to-end and accessibility tests and CI deployment. | Requirements, design, content and review; built with an AI coding assistant | Astro, TypeScript, Playwright, GitHub Actions | Case study, Repository |

(`data-lens` can hold two values separated by a space, e.g. `data-lens="build data"`.)

- **h3 "More projects",** then a `<ul>` of 4 smaller cards (h4 title, description, stack chips):

| data-lens | title | description | stack |
|---|---|---|---|
| build | Smart irrigation IoT system | Internship prototype: Python device script, Node-RED dashboard with weather data and a mobile app. | Python, Node-RED, IBM Cloud |
| data | Café billing & invoice system | Database-backed billing; transaction records checked for consistency with SQL validation queries. | SQL |
| test | Selenium C# automation · learning | WebDriver setup, UI interactions and first NUnit tests. | C#, Selenium, NUnit |
| test | Cypress practice · learning | First end-to-end tests with Cypress, practising locators and test structure. | Cypress, JavaScript |

### C9. Research (`#research`)

- Eyebrow **Research and academic work** · **h2:** Software quality, studied in depth
- **Two `<article class="card">`s.** Each has:
  - a kicker line
  - an h3
  - a `<dl>` with **Question** and **Outcome**

1. **Kicker:** TraceSEC research practical · Universität Koblenz · Winter 2025/26
   - **h3:** Software quality and regulatory compliance in AI-driven software development
   - **Question:** How do quality and security requirements show up in real development artifacts, and how well do they match ISO/IEC 25010, EU cybersecurity law and OWASP ASVS?
   - **Outcome:** Research report (10 ECTS), grade 1.7 (German scale, 1.0 = best)
2. **Kicker:** Seminar · AI in Software Engineering · Summer 2026
   - **h3:** Machine learning techniques for automated software testing
   - **Question:** How has machine learning been applied to automate software testing, especially test generation and prioritisation, and what does it improve in fault detection and efficiency?
   - **Outcome:** Seminar paper and presentation, grade 1.3 (German scale, 1.0 = best)

### C10. Experience and education (`#experience`)

- Eyebrow **Experience and education** · **h2:** The path so far
- An `<ol class="timeline">`. Each `<li>` has:
  - a `<p class="timeline__when">`
  - a type label
  - an h3
  - a "where" line
  - a description
- **Do not use `<time datetime>` for "In progress".** Use it only for real dates (e.g. `<time datetime="2021-01">Jan 2021</time>`).

| when | type | h3 | where | description |
|---|---|---|---|---|
| In progress | Education | M.Sc. Web and Data Science | Universität Koblenz, Germany | Focus: web development, data analysis and Power BI, data science, software testing and quality assurance, AI in software engineering. |
| Jan 2021 – Apr 2021 | Work | Frontend Developer Intern | SmartBridge (IoT on IBM Cloud) · Remote | Built responsive interfaces with HTML, CSS, JavaScript and Bootstrap; dashboard views for IoT data from IBM Cloud; checked API and sensor data in an agile team. |
| 2017 – 2021 | Education | B.Tech. Computer Engineering | P P Savani University, Surat, India | Bachelor's project: food ordering website with an SQL-based recommendation engine. |
| Courses | Training | Data Analytics Workshop · JavaScript Essentials · Web Development Bootcamp | Short courses alongside my studies | Power BI and SQL; JavaScript fundamentals; Flexbox and Grid layouts. |

### C11. Contact (`#contact`)

- **h2:** Looking for a working student, intern, thesis candidate or junior? Let's talk.
- **Paragraph:** I'm open to roles anywhere in the world — on-site, hybrid or remote — in data analytics, frontend development or QA, and to Master's thesis topics in these areas.
- **Links:**
  - **Email me** → `mailto:` (TODO, Bhavin adds his address)
  - **LinkedIn** (TODO URL)
  - **GitHub** (TODO URL)
  - **Download CV** (same PDF)
  - External links get `rel="noopener"` and **no** `target="_blank"`.
- **Small paragraph:** English (C1) · German (basic, actively learning)

### C12. Footer

Two `<p>`s:
- © 2026 Bhavin Manani · Based in Koblenz, Germany
- Open to work worldwide · English | Deutsch

### C13. Two empty starter files

- `css/main.css` contains only: `/* Styles come in the CSS milestone. */`
- `js/main.js` contains only: `// Behaviour comes in the JS milestone.`

The visually-hidden helper class (`.visually-hidden`) is used in the HTML now and gets defined in the CSS milestone.

---

## Part D — Review checklist (Bhavin + Claude check this before the CSS milestone)

**Runs:**
- [ ] `npm run dev` starts and the page opens at the local URL Vite prints.
- [ ] There are no errors in the browser console.

**Scope respected:**
- [ ] There are no `style` attributes or `<style>` blocks.
- [ ] There are no extra libraries or font links.
- [ ] `css/main.css` and `js/main.js` are only the one-line comments.
- [ ] Nothing in `assets/img/`, `branding/` or `docs/` was moved or deleted.

**Structure:**
- [ ] There is one `<h1>`.
- [ ] The heading order is h1 → h2 → h3 (→ h4) with no gaps. Check with a headings outline (e.g. the HeadingsMap browser extension, or ask Claude).
- [ ] Every section with an h2 has `aria-labelledby`, and every id it points to exists.
- [ ] `section#top`, `#about`, `#skills`, `#projects`, `#research`, `#experience` and `#contact` all exist, and every nav link jumps to its section.
- [ ] The skip link is the first focusable element, and it jumps to `<main>`.

**Content (honesty rules):**
- [ ] All copy matches Part C.
- [ ] There is no graduation date anywhere.
- [ ] "Worldwide" and "thesis" both appear in the hero, the facts and the contact section.
- [ ] Cypress and the two learning projects are labelled as learning, with words as well as the class.
- [ ] The v1 portfolio card says "built with an AI coding assistant".

**Accessibility basics:**
- [ ] The image has `alt`, `width` and `height`.
- [ ] Decorative things (canvas, dots, arrow, monogram, device mocks) have `aria-hidden="true"`.
- [ ] Every button has `type="button"`.
- [ ] The lens tabs have matching `id` / `aria-controls` / `aria-labelledby`.
- [ ] The bar chart is a real `<table>`.

**Validation:**
- [ ] Paste the page source into https://validator.w3.org/nu/#textarea. There should be **0 errors**. Warnings are fine, but bring them to the review.

**TODOs:**
- [ ] List every `TODO` comment. Expected: CV PDF, og:image, email, LinkedIn, GitHub and the project links.
