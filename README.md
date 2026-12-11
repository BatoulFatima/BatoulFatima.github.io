# Batool Fatima portfolio

Static site, no build step needed to host. Everything (images, PDFs, video) is in this folder.

## Publish on GitHub Pages

1. Create a new repository on GitHub, for example `portfolio` (or `<username>.github.io` to get the root URL).
2. Upload the contents of this folder to the repository root (drag and drop works on github.com, or use git):
   ```
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
3. In the repository, open **Settings → Pages**, set **Source** to "Deploy from a branch", branch `main`, folder `/ (root)`, and save.
4. The site goes live at `https://<username>.github.io/<repo>/` within a minute or two.

All links are relative, so it works under a repository subpath or a custom domain without changes.

## Structure

- `index.html`: home page (projects arranged as four "lines")
- `work/*.html`: one page per case study
- `assets/<project>/`: images, PDFs and video for each project
- `css/style.css`, `js/site.js`: styles and the image lightbox

Cover photos on some case studies and two GIFs are loaded from Unsplash and Giphy. Embedded videos, Figma prototypes, the Miro board, Canva and Google Slides load from their own services.
