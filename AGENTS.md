# The Bros Method — site pitch — Workflow Map

CLASS: MAP · Last updated: 2026-11-27

Seven looks of one home page for thebrosmethod.com (online fitness coaching, the
brothers Dan and Erik). Plain HTML, CSS and JavaScript, no build step. The coach
opens one link, compares the seven and picks one. Router: `CONTEXT.md`.

## Folder Structure

```
thebrosmethod/
├── AGENTS.md · CLAUDE.md · CONTEXT.md   the trio: map · adapter · router
├── brief/      what the pages say and what each look is (words, links, the seven directions)
├── site/       what is published, as it is: the picker, shared/ (photos, one script), 1-…/ to 7-…/
├── .github/    the deploy: site/ goes to GitHub Pages on every push to main
└── .claude/    a local preview server setting; not in git
```

## Naming & Placement

- A look is one folder `site/<n>-<name>/` with `index.html` and `style.css`, nothing else
  (`site/3-studio/`, `site/7-stride/`).
- A photo or a script two or more looks use lives once in `site/shared/`
  (`site/shared/photos/hero-image.jpg`, `site/shared/site.js`).
- A word the coach says publicly has one home, `brief/content.md`; a look copies it from there.
- No file at the root beyond the trio. No markdown inside `site/`: all of it is published.

## Token Management

Do not load everything. Changing one look: its folder and `brief/designs.md`; skip the
other six. Changing words: `brief/content.md` only. The deploy: `.github/` only.
