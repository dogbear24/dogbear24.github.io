# Jason Yang — Portfolio

A static personal portfolio designed for GitHub Pages.

## Preview locally

From this folder:

```powershell
python -m http.server 8080
```

Open:

```text
http://localhost:8080
```

## Recommended GitHub Pages repository

Create a repository named:

```text
dogbear24.github.io
```

Then copy these files into it and run:

```powershell
git init
git add .
git commit -m "Create portfolio website"
git branch -M main
git remote add origin https://github.com/dogbear24/dogbear24.github.io.git
git push -u origin main
```

On GitHub:

1. Open **Settings → Pages**
2. Under **Build and deployment**, choose **Deploy from a branch**
3. Select `main`
4. Select `/(root)`
5. Save

Your site will be available at:

```text
https://dogbear24.github.io/
```

## Updating

After editing:

```powershell
git add .
git commit -m "Update portfolio"
git push
```

## Main files

- `index.html` — portfolio content
- `styles.css` — layout and visual design
- `script.js` — active navigation behavior
- `assets/Jason_Yang_Resume.pdf` — downloadable resume
- `assets/favicon.svg` — browser icon
