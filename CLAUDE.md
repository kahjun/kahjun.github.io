# CLAUDE.md

Personal website for Kah Jun Lim, hosted on GitHub Pages at `kahjun.github.io` (repo is public, deploys from `main`).

## Status

As of 2026-12-05:

- Phase 1 (hero, about, overview chart, work, education, contact) was pushed to `main` in one commit (`e9e48a8`). Later work (typographic hero, Newsreader/Source Sans fonts, palette, copy edits, photo avatar, favicon, link preview, LinkedIn, grouped AIA roles) is finished and was reviewed on 2026-12-05; it is committed after that review.
- **Not deployed.** Deploys are manual on purpose. GitHub Pages is still set to the old "deploy from a branch" source, so GitHub ran its default Jekyll build on the first push, and that build failed. The Astro workflow has never run. To go live: Settings > Pages > Source = "GitHub Actions", then run "Deploy to GitHub Pages" from the Actions tab.
- `resume/` and `education/` have been deleted from the working folder. Their entries in `.gitignore` are harmless and can stay.

## About the owner (content source of truth)

- **Name:** Kah Jun Lim, FSA, CERA, FRM. Based in Singapore (Malaysian).
- **Positioning:** actuary + programmer moving toward quantitative / systems / data work. Resume tagline: "Actuary, programmer, and versatile team player seeking opportunities in quantitative space."
- **Current:** Investment Specialist, Performance and Risk Analysis (secondment), AIA Singapore, Aug 2026-present. Previously Actuarial Specialist, Insights and Analytics at AIA (Jul 2024-Aug 2026).
- **Earlier roles:** Income Insurance (Actuarial Reporting AM, 2022-24); Central Bank of Malaysia (Associate Actuarial Analyst, 2019-22); Goldman Sachs Securities Strategist summer analyst (2018); UMich tutor/grader (2016-19).
- **Education:**
  - M.S. Computer Science (Computing Systems), Georgia Tech OMSCS, Aug 2025 to expected Aug 2027, GPA 4.00. Done so far: Intro to OS, Intro Quantum Computing, Advanced OS, Network Science, Computer Networks. Fall 2026: Info Sec Lab (Binary Exploitation), High-Dimensional Data Analytics.
  - B.S. Actuarial Mathematics, CS, Data Science, Statistics (minor Complex Systems), University of Michigan 2015-2019, GPA 3.87.
- **Credentials:** FRM (Jun 2025), FSA, Quant Finance & Investment track (Dec 2021), CERA (Jul 2021).
- **Awards:** Otto C. Ritcher Memorial Prize (2019), D.W. Simpson Award (2017), Kijang Scholarship (2014-19).
- **Projects (team, one-off, keep modest):** The Language of Spending Pattern (RHB hackathon 2022, top performer in one challenge), InsureQuest (Asia Young Actuaries board game contest 2021, 2nd place, ReactJS).
- **Skills:** Python (Pandas/Polars), R, C++, C, SQL, Tableau, Power BI, Power Query M, Alteryx, VBA, Prophet, web dev.

The source resume (`resume/resume_KJ.tex`) has been deleted locally. The facts above and the files in `src/data/` are now the source of truth. Ask the owner before adding anything not found there.

## Privacy rules (public repo)

- Never put phone number, birth date, home address, or transcripts/diplomas/certificate files in the repo or on the site. Email (`kahjun008@gmail.com`) is OK as the contact address.
- Never commit `resume/` or `education/` if they reappear (both are in `.gitignore`).
- Employer-internal details (AIA / Income systems, data, model specifics) must stay generic. Keep descriptions at resume level.

## Site concept (decided)

**Audience:** recruiters in actuarial, tech and finance (owner is keeping options open), plus non-technical visitors. Content must work for laypeople and for experts in a different field.

**Positioning:** a quantitative professional who builds (maths, finance and code on an actuarial core). Actuarial is the deep, proven core (7+ yrs, FSA, CERA). **Maths & Finance** (not "quant": the owner has heavy coursework and professional exams in maths, statistics and finance, e.g. UMich four-major undergrad, FSA-QFI, FRM, plus yield-curve/risk calibration and AIA investment performance & risk, but only ONE quant internship at Goldman, so never claim quant experience) and Tech (OMSCS 4.00, Polars refactor, binary parser, automation) are real but secondary. The pitch is the *intersection*, which is rare. Do NOT present the three fields as equals, and never claim titles or experience the owner does not have.

**Core ideas:**
1. **Hero:** typographic only: name, one-line tagline, one factual line, avatar. No animation or background effects (the Monte Carlo background was removed as cliche). Tagline (chosen by the owner, in `site.ts`): "I analyse risk and money for a living, and I like building the tools that do it." Avoid "pricing risk", and avoid framing the work as only automation.
2. **No audience-facing controls.** A "how technical are you?" depth dial and a two-lane study/work chart were both tried and dropped (owner chose to drop them). Do not re-propose asking visitors about themselves.
3. **Work and Education are separate sections** (a mixed timeline confused the reading order: recruiters mainly read work). Work experience comes first, newest first. Education is its own section with the two degrees only. The owner removed the separate "Professional qualifications" section (FRM/FSA/CERA now appear only in the hero label and as unlinked dots on the overview chart). Each entry shows a plain-English line with the technical bullets always visible underneath (owner prefers no collapsible dropdowns). Avoid repeating the same facts in several places: the owner prefers no repeated information.
4. **Jargon tooltips:** hover/tap on terms like "longevity reinsurance" or "yield curve" gives a plain-English line.
5. **Projects as interactive explainers** (owner likes teaching). No blog. Later ideas: mortality curve, yield curve, OS scheduler visualiser, network-science demo, a small maths/finance project with public code.
6. **Tone:** plain, first person and credible. Not cute (the mock actuarial table and similar jokes were removed). No buzzwords like "insight", "busywork" or "pricing risk".

**Ideas tried and dropped (do not re-propose):** Monte Carlo hero (cliche), Venn diagram and emphasis toggle, "how technical are you?" depth dial, two-lane study/work chart, route-on-a-map hero (owner only has 3 locations: Malaysia, Singapore, US). Owner's bottom line: the site must not look like a generic LLM-generated site, so prefer specific, personal content (own voice, own artwork) over layout tricks, and ask for the owner's references and stories.

**Design direction (from looking at real sites, Dec 2026):** karpathy.ai, huyenchip.com, maggieappleton.com and joshwcomeau.com feel human, not templated, because of: (1) a specific opening line in the owner's own voice, (2) a real or illustrated face, (3) restraint (few sections, no buzzwords, little decoration), (4) at most one distinctive design choice, usually the typeface. Do not add decoration or new gimmicks. The most generic-looking sites (e.g. brittanychiang.com-style templates) are the thing to avoid.

**Visual system (chosen Dec 2026 after a side-by-side comparison):** Newsreader serif (self-hosted, `@fontsource-variable/newsreader`) for the name, headings and tagline (`h1`-`h3` and `class="display"`), Source Sans 3 (`@fontsource-variable/source-sans-3`) for body text. Near-white page with near-black ink in light mode, near-black page in dark mode. Accent colours: vermilion (`--accent`, also `bg-work`) for work, teal (`--study`) for education. Colour tokens are in `global.css`. Rejected palettes: warm cream/ochre/brown (read as sepia), indigo/violet (common generated look), navy (too mainstream), plain blue-link-on-white (too plain). Hero buttons are pills (primary filled, secondary outlined). No heavy cards. The owner does not want to share personal anecdotes, so specificity must come from professional facts. The avatar is the owner's own photo: `public/avatar.jpg` (square, 640px, backdrop extended so the face is not too tight, EXIF stripped). The owner chose the photo over a cartoon. The source photo lives outside the repo (Google Drive) and must never be committed at full size.

**Honesty guardrails:**
- The RHB hackathon (2022) and InsureQuest (2021) were **team, one-off** efforts. Describe them modestly as such ("with a team", "a one-off contest"). Do not present them as signature solo work or imply seniority.
- Do not inflate Tech or Maths & Finance experience (no "quant" claims). Let public code and explainers build that credibility over time.

**Identity and sharing (done):** favicon is a vermilion tile with white serif "KJ" (`public/favicon.svg`, `.ico`, `apple-touch-icon.png`). Link previews use `public/og.png` (1200x630, name + tagline + photo in the site's fonts and colours) plus Open Graph and Twitter tags in `Layout.astro`; the page title is "Kah Jun’s profile" (`profile.pageTitle` in `site.ts`; the owner rejected "Kah Jun Lim, actuary"). Contact links: email, LinkedIn (`linkedin.com/in/kahjunlim`), GitHub. If the tagline, blurb or photo change, regenerate `og.png` too.

## Stack and conventions

**Chosen: Astro + Tailwind CSS**, static output deployed to GitHub Pages via GitHub Actions. Interactive pieces use small islands (Svelte or React, TBD) and D3 only where needed. Owner is new to web dev and wants to learn: explain new concepts briefly as they are introduced, prefer simple solutions, and add dependencies sparingly.

- Node.js LTS is installed (v26). Windows: open a new terminal if `node` is not found.
- Keep it fast, accessible, responsive, light/dark aware, with no trackers.
- Keep content (jobs, courses, projects, jargon definitions) in data/markdown files separate from layout so updates don't touch templates.
- A downloadable resume PDF (the `.tex` source is no longer in the folder, so ask the owner for it; strip the phone number before publishing). Lens-specific variants are a later idea.
- Use `main` as the deploy branch. Small, focused commits.

## Build phases

1. **Phase 1:** single-page site: hero, about, work, education, contact (built; deploy pending).
2. **Phase 2:** to be decided (the dial/chart idea was dropped). Candidates: a more distinctive hero or visual identity, then the first project explainer.
3. **Phase 3:** first explainer/project page (a maths/finance project likely highest value).
4. **Phase 4:** polish: resume PDF (deprioritised by the owner), proper cartoon avatar if wanted, more education detail.

## Copy rules

- **No meta copy.** Never write text that describes the site's own layout or ordering to the reader, such as "Newest first", "Each role starts with a plain-English line", "Tap for details" or "Degrees and qualifications, newest first". The layout should explain itself.
- **No filler or stock phrases**: "number-crunching", "dug into", "under the hood", "side by side", "curious about what's underneath it all". If a sentence could appear on any personal site, cut it.
- **No repetition.** Do not say the same fact twice in a summary line and its bullets, or in the role line and the summary (e.g. majors listed twice). The owner prefers no repeated information.
- Section and label wording should be plain nouns ("Work experience", "Education", "Contact"), consistent between the nav, hero links and headings.
- **Contact section is final as the owner likes it:** heading "Say hi", text "Happy to chat about actuarial work, finance, software, or how to get started on any of them.", footer "Built with Astro." Do not rewrite it. Wording the owner has explicitly approved overrides these copy rules.
- Before showing any copy to the owner, re-read the whole page as a visitor would and remove anything that reads like generated text.

## Writing style for site copy

First person, concise, factual, no buzzwords or inflated claims. Use only facts from the resume. Ask before adding achievements or metrics that are not in the source material.

## Commands

- `npm install`: install dependencies (once, or after `package.json` changes)
- `npm run dev`: dev server with live reload at http://localhost:4321
- `npm run build`: production build into `dist/` (run this before pushing to catch errors)
- `npm run preview`: serve the built `dist/` locally
- Deploy: currently MANUAL ONLY (the push trigger in `.github/workflows/deploy.yml` is commented out on purpose; owner wants to review before going live). Run it from the repo Actions tab, or re-enable the push trigger. The workflow builds and publishes to GitHub Pages. One-time setup: Pages Source must be "GitHub Actions" (it can be set with `gh api -X PUT repos/kahjun/kahjun.github.io/pages -f build_type=workflow`). No periodic rebuild is needed: the "Now" marker, ongoing bars and the future part of the Georgia Tech bar on the overview chart are positioned in the visitor's browser from today's date (script in `Overview.astro`; build-date values are only the no-JavaScript fallback).

## Visual checks (no browser tool in the session)

- Headless Edge can screenshot pages: `msedge.exe --headless=new --disable-gpu --hide-scrollbars --force-prefers-reduced-motion --window-size=W,H --virtual-time-budget=4000 --screenshot=out.png URL`, then Read the PNG. Phone width needs at least 500px (headless minimum).
- The dev server can serve stale Tailwind classes for brand-new files. If styling looks wrong, restart with `npx astro dev --force`, or screenshot `npm run build` + `npx astro preview`.
- Headless Edge follows the OS colour scheme (dark here). To check light mode, copy `dist/`, replace `prefers-color-scheme: dark` with `prefers-color-scheme: none` in the CSS, and serve that copy.
- Dark and light modes were both checked on 2026-11-09.
- Never run one huge multi-heredoc shell command: it failed to parse twice. Use separate Write/Edit calls.

## Layout

- **Content lives in `src/data/`, never in components.** `site.ts` holds hero/about/section/contact wording, links and email. `work.ts` and `education.ts` hold the entries (shape in `types.ts`: org, role, place, period, plain line, technical details). New sections should follow this pattern: wording in a data file, markup in a component.
- **Colours live in `src/styles/global.css` as tokens** (`text-muted`, `border-line`, `text-accent`, `bg-work`, `bg-study`). They switch for dark mode automatically. Do not hardcode Tailwind palette colours or inline `style="color: ..."` in components.
- `src/components/`: `Hero` (name, tagline, photo, two buttons), `Nav` (slim sticky bar under the hero), `About` (two paragraphs), `Overview` (two to-scale vertical timelines, Work left and Education right, names + years only, labels link to the entries below; deliberately minimal to avoid repetition; data in `site.ts`), `Work`, `Education`, `EntryList` (shared list used by both; an entry can group several roles under one organisation via `roles`, used for AIA), `Contact`.
- `src/layouts/Layout.astro`: page shell. `src/styles/global.css`: colour tokens (light/dark) and Tailwind theme.
- `src/pages/index.astro`: the single page, composed from components.
