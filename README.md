# Ivan Zakharov Portfolio

[Open the live portfolio](https://ivanzakharov77.github.io/ivan-zakharov-portfolio/)

English and Albanian personal portfolio with web case studies, graphic design and advertising production. Built with HTML, CSS and JavaScript. Project assets and Inter are served locally.

## Local preview

Run `python3 -m http.server 8000` from this directory, then open http://localhost:8000/. The site also works when served below a repository path.

## GitHub Pages

Publish the repository's `main` branch from `/(root)` in **Settings → Pages**. Keep `.nojekyll` alongside `index.html`. The production URL and social preview metadata point to https://ivanzakharov77.github.io/ivan-zakharov-portfolio/. Update the canonical URL, `og:url` and `og:image` if the site moves.

## Content

Project text and image captions live in `assets/js/projects.js`. Interface translations are in `assets/js/translations.js`. The web project pages use `case.html?project=<id>` and draw their case-study content from `assets/js/case-studies.js`. Project galleries include artwork and photographs cropped from the supplied portfolio materials. Web card previews use screenshots from the corresponding Craftio Design case studies. The English CV is included for public download. Inter is distributed under the SIL Open Font License, included in `assets/fonts/OFL.txt`.
