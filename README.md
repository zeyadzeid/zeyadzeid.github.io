# Zeyad Zeid, CDE ePortfolio (version 2, local build, not yet published)

Plain static website: HTML + CSS + a little JavaScript. No build step, no
frameworks, no external dependencies. Open `index.html` in a browser to
preview it locally, every link is relative, so it works from local files
and from GitHub Pages under any path.

## Pages

- `index.html`: hero, about, occupational profile, selected projects,
  Semester 1 preview, journey timeline, photo gallery, skills, recognition, contact
- `projects/ecoplastic.html`, `projects/smart-aqua.html`,
  `projects/jordan-hydroponics.html`, `projects/kfupm.html`: project
  dossiers (problem → my role → approach → result → reflection → references)
- `semester-1.html`: CDE Semester 1, featured group work plus one module
  card per course (topics, my work, tools, reflection; no grades)
- `semester-2.html`, `semester-3.html`, `thesis.html`: honest planned pages
  for the rest of the CDE journey, filled in as the work happens
- `certificates.html`: awards, programmes, trainings and representation
  roles, with category filter buttons and a search box (vanilla JS)
- `skills.html`: grouped skills and languages, tied to evidence
- `reflection.html`: dated reflection journal
- `assets/css/style.css`: all styling (colours are variables at the top)
- `assets/js/main.js`: mobile menu, active nav, scroll reveal,
  certificates filter and search (optional;
  the site works without JavaScript)
- `assets/img/`: real photos (WebP) plus a README listing placed and
  still-missing photos

## Publish on GitHub Pages (when Zeyad approves)

1. Create / sign in to the GitHub account. The username becomes part of the
   URL, suggested: `zeyadzeid`, giving `https://zeyadzeid.github.io/`.
2. Create a **public** repository named exactly `zeyadzeid.github.io`
   (username + `.github.io`). For a project-style URL instead, name the repo
   e.g. `CDE_ePortfolio` → `https://USERNAME.github.io/CDE_ePortfolio/`.
3. Upload the **contents of this `site/` folder** to the repository root
   (so `index.html` sits at the top level, not inside a subfolder).
4. In the repository: **Settings → Pages → Build and deployment →
   Source: Deploy from a branch → Branch: `main`, folder `/ (root)` → Save.**
5. Wait a minute, then open the URL in a private/incognito window and on a
   phone. Check every page, link and photo before submitting the link
   anywhere, the Blackboard task allows one attempt.
6. Optional later: a custom domain (~€10-15/year) can be attached in
   Settings → Pages without rebuilding anything.

Everything in a free GitHub Pages repo is public. Never commit a home
address, phone number, unredacted CV or credentials.

## Replace the placeholder photos

See `assets/img/README.md`: each placeholder panel is labelled with the
photo it needs and the exact filename to use. Compress photos to WebP,
ideally **≤ 400 KB each**, then swap the placeholder `<div>` for an
`<img>` tag as shown in the HTML comment above each placeholder. Always
write meaningful `alt` text and keep the caption (what, where, when).

## Edit the text yourself

- Open any `.html` file in a text editor; the text between tags is the
  visible copy. Edit words, save, refresh the browser.
- Colours: change the variables at the top of `assets/css/style.css`
  (`--navy`, `--teal`, `--terra`, `--sand`, `--bg`).
- The header and footer are repeated in each page (plain HTML, no
  templating), if you change a nav link, change it in every page.
- Keep claims honest: numbers need a source or must be labelled estimates;
  team work stays credited as team work.
- After publishing, update “Last updated” in the footer of every page.

## Still waiting on Zeyad

- Remaining photos: Semester 1 coursework screenshots and reflection
  images only (see `assets/img/README.md`). Zeyad confirmed his photos
  are in his PDFs, and Smart Aqua, EcoPlastic and Jordan images are now
  placed from the Projects PDF. The Hebron StoryMap is linked directly
  (https://arcg.is/DHm5C4) with a designed link panel, no screenshot.
- GitHub account / username confirmation
- Confirmation of flagged dates and claims (TIS Labs and iSchool dates,
  EcoPlastic figures, exact role in each project team, public contact
  details beyond LinkedIn)
- Official EU / Erasmus Mundus and CDE logo files for the footer
- A redacted CV PDF (no address/phone) if a download button is wanted
