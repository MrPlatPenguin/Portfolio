# Andrew Tabb — Video Game Programmer Portfolio

Static portfolio website migrated from Wix Studio and built for GitHub Pages.

## Structure
- `index.html` — Single-page portfolio (About Me, Featured Projects, Other Projects)
- `styles.css` — Responsive dark-purple & black theme
- `script.js` — Mobile navigation, project image carousels, touch swipe, and lightbox preview
- `assets/` — Local project screenshots, GIFs, icons, and `Andrew_Tabb_Resume.pdf`
- `.nojekyll` — Disables Jekyll processing on GitHub Pages

## Hosting on GitHub Pages
1. Create a new public repository on GitHub named **`MrPlatPenguin.github.io`** (under your `MrPlatPenguin` account).
2. Push this folder to GitHub:
   ```powershell
   git remote add origin https://github.com/MrPlatPenguin/MrPlatPenguin.github.io.git
   git branch -M main
   git push -u origin main
   ```
3. In your GitHub repository, go to **Settings → Pages**:
   - **Source**: Deploy from a branch
   - **Branch**: `main` / `/ (root)`
4. Your site will be live at **`https://mrplatpenguin.github.io/`** within a minute or two.
