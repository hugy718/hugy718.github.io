# Guide for agents

This is Guoyu Hu's personal website, published at https://hugy718.github.io.
These rules apply to every agent and person who changes it.

## Workflow

`main` is the live site: GitHub Pages publishes whatever is on it.

1. Never commit or push to `main` directly. Every change goes through a pull request.
2. Start a branch from the latest `main`, named `type/short-description`, for example `feat/map-zoom`.
3. Keep one topic per pull request.
4. Test the change locally, on a desktop and a phone width.
5. Open the pull request using the format below and give the owner its link.
6. The owner decides when to merge. Merge only when they have asked for it.
7. Always use **Squash and merge**, so each pull request becomes one commit on `main`. Delete the branch afterwards.

## Titles and commit messages

Use the same line for the pull request title and the squash commit:

```
type: short summary in the imperative, no full stop
```

GitHub adds the pull request number at the end. Aim for 72 characters or fewer.

| Type | Use it for |
|---|---|
| `feat` | something new for visitors, such as a page, a feature or more maps |
| `fix` | something that was broken or wrong, including a wrong fact or link |
| `content` | edits to the text, such as a new paper or job |
| `style` | a change to the look only |
| `refactor` | code changes that visitors do not notice |
| `perf` | faster loading |
| `docs` | documentation in this repository, including this file |
| `chore` | upkeep, settings and tooling |
| `revert` | undoing an earlier change |

Examples:

```
feat: add town plans of Italy to the map room
fix: make Ctrl + scroll zoom the open map
content: add the CORAL paper
```

The body of the squash commit says briefly what changed and why. Keep any
`Co-Authored-By` lines.

## Pull request description

Always include these two sections. The template in
`.github/pull_request_template.md` has them ready.

```
## Goal
Why this change is needed, in one or two sentences.

## Changes
- What changed, one point per line
- How it was tested, and anything that was not tested
```

## The site

Plain HTML, CSS and JavaScript, with no build step.

| File | What it holds |
|---|---|
| `index.html` | home page |
| `maps.html` | map room: flip-through, grid and "On the map" views, filters and zoomable viewer |
| `data/maps.js` | the list of maps; the comment at the top explains each field |
| `assets/style.css` | all styles |
| `assets/atlas.js` | the "On the map" view: old maps laid over the modern one |
| `tools/edit.ps1` | opens the site on the owner's computer with the tool for adjusting overlays |
| `tools/adjust.js` | that tool; visitors never load it |

- To preview, serve the folder with any static web server.
- When `assets/style.css` changes, raise the number in `style.css?v=` in both
  pages, or returning visitors may see the old styles for a while. The same goes
  for `atlas.js?v=` in `maps.html`.
- The modern map uses MapLibre GL (from unpkg, with a checksum to update along
  with the version) and OpenFreeMap. Keep the OpenStreetMap credit visible.
- To shift, turn or resize an overlay, run
  `powershell -ExecutionPolicy Bypass -File tools\edit.ps1` and press **Adjust**.
  **Save** writes the corners into `data/maps.js` in this folder; publish them with
  a pull request. Positions the owner has saved are theirs: do not recalculate them.
- Maps load from Wikimedia Commons. Use only public domain or freely licensed
  scans, link each one to its source page, and check dates against the sheet
  where possible.
- The repository is public. Never commit passwords, keys, private contact
  details or anything else the owner has not agreed to publish.
