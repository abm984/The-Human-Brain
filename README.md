# Human Brain Atlas — an interactive companion to MIT 9.13 *The Human Brain*

A static website (no build step, no backend) that covers **all 25 lectures in course order** and links
them to a **real 3D brain** you can rotate, slice, inflate and click.

* **Course view** – each lecture has a plain-language explanation, key terms (hover-definitions + glossary),
  discussion questions, the original lecture video (loaded only on click), and **26 interactive demos**
  (fMRI/BOLD simulator, MVPA, grid & place cells, Weber's law, vowels, musical intervals, RSA, Sally–Anne,
  networks on the 3D brain, a Posner attention experiment you can run on yourself, …).
* **3D Brain Explorer** – 31 labelled regions (cortical areas, thalamus, basal ganglia, hippocampus,
  amygdala, brainstem, cerebellum). Opacity, inflate, hemisphere toggles, sagittal/coronal/axial cut planes.
* **Linked both ways** – every lecture highlights its regions in 3D; every region lists the lectures that discuss it.
* Progress ("mark as understood") is saved in your browser's `localStorage`.

Lectures with no slides/notes in the source material (3, 12, 14, 17, 19, 22, 23, 25) are included in order
as clearly-labelled **Study guides** written from general knowledge — not from course notes.

## Run locally

ES modules need a web server (opening `index.html` directly from disk will not work):

```bash
cd neuro-explorer
python -m http.server 8000      # or: npx serve .
# open http://localhost:8000
```

## Deploy to GitHub Pages

1. Create a GitHub repository and push this folder to the `main` branch
   (the folder contents must be at the repo root, with `index.html` at the top level).
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `main` — `.github/workflows/pages.yml` publishes the site at
   `https://<your-user>.github.io/<repo>/`.

(Alternative without Actions: Settings → Pages → *Deploy from a branch* → `main` / root. The `.nojekyll`
file is already included.)

All paths are relative, so the site works under a `/<repo>/` sub-path.

## Project layout

```
index.html              app shell
css/styles.css
js/main.js              hash router, sidebar, search
js/brain3d.js           Three.js brain viewer (picking, opacity, inflate, cut planes)
js/stage.js             picks a camera angle that shows a lecture's regions
js/views/               home, lecture, explorer, glossary, search
js/widgets/             the 26 interactive demos (registered in widgets/index.js)
data/lectures/*.js      lecture text (edit here!)      data/lectures.js   ordering + parts
data/regions.js         brain-region descriptions      data/brain.json    mesh data (2 MB)
vendor/                 three.js r160 + OrbitControls (MIT licensed, vendored so there is no CDN dependency)
tools/build_brain.py    regenerates data/brain.json from open atlases (see tools/requirements.txt)
```

### Editing content

* Lecture text lives in `data/lectures/part*.js`. Each lecture lists the `regions` it links to (ids from
  `data/regions.js`) and the `widgets` to show. Reverse links (region → lectures) are generated automatically.
* To add a demo: write `{ title, caption, build(bodyElement, ctx) }`, export it, and register it in `js/widgets/index.js`.

## Data sources & credits

* Course: [MIT OpenCourseWare 9.13 The Human Brain, Spring 2019](https://ocw.mit.edu/courses/9-13-the-human-brain-spring-2019/),
  Prof. Nancy Kanwisher — CC BY-NC-SA 4.0. This is an **unofficial** study aid; text is paraphrased and extended.
  Keep the non-commercial / share-alike terms if you redistribute. Slide images are not reproduced (some are
  excluded from the OCW licence).
* 3D brain: FreeSurfer `fsaverage` cortical surface + Destrieux parcellation, Harvard-Oxford subcortical atlas
  (FSL), AAL3 cerebellum — fetched via [nilearn](https://nilearn.github.io). Regions are *approximate groupings*
  of atlas labels for teaching; the MNI-space atlases line up to within a few millimetres.
* three.js — MIT licence.

For education only; not medical advice.
