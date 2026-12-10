# Open Cover Letter — GitHub Pages

This folder is a complete static website. It has no React, package manager, build step, or external asset dependency.

## Site files

- `index.html` contains the page markup.
- `styles.css` contains all visual and responsive styles.
- `script.js` contains field resizing, completed states, dropdown behavior, signature drawing, and PDF printing.

## Publish as a new repository

1. Create an empty GitHub repository.
2. Upload the **contents** of this folder to the repository root. Keep the `.github` and `.nojekyll` files.
3. Use `main` as the default branch.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment → Source**, choose **GitHub Actions**.
6. Push to `main` or run **Deploy to GitHub Pages** from the Actions tab.

The deployment workflow publishes the complete static site automatically.

## Test locally

Open `index.html` directly in a browser. All fields, dropdowns, dynamic resizing, and signature drawing run entirely in the browser.
