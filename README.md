# 🇯🇵 Japan 2026 Trip Dashboard (Static)

This is a 100% static web application designed to help compare Spring vs. Autumn trip options for Japan 2026. It uses no backend server, making it perfect for free hosting on GitHub Pages.

## 🚀 Deployment Guide (GitHub Pages)

Follow these exact steps to get this online for free:

### 1. Initialize Git
Open your terminal in this project folder:
```bash
git init
git add .
git commit -m "Initial commit of static dashboard"
```

### 2. Create a GitHub Repo
1. Go to [GitHub.com](https://github.com) and create a new **Public** repository (e.g., `japan-trip-2026`).
2. Copy the "remote add" command provided by GitHub. It will look like:
   `git remote add origin https://github.com/YOUR_USERNAME/japan-trip-2026.git`

### 3. Push Code
Run these commands in your terminal (paste the remote command you copied):
```bash
git remote add origin <PASTE_YOUR_GITHUB_URL_HERE>
git branch -M main
git push -u origin main
```

### 4. Enable GitHub Pages
1. Go to your repository **Settings** tab.
2. Click **Pages** in the left sidebar.
3. Under **Branch**, select `main` and `/ (root)`.
4. Click **Save**.

Wait about 1-2 minutes. GitHub will provide a link (e.g., `https://yourname.github.io/japan-trip-2026/`). That is your live site!

## 📂 Project Structure
*   `index.html`: Dashboard & Countdown.
*   `itinerary.html`: Daily schedule (rendered from JS).
*   `costs.html`: Itemized budget table.
*   `js/data.js`: **EDIT THIS FILE** to change itineraries or prices.
*   `js/scripts.js`: Logic for theme toggling and rendering.
