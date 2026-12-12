# Sai Ekvira Chinese — Website Guide

A fast, static HTML5 / CSS3 / Vanilla JavaScript website for **Sai Ekvira Chinese** (Pen, Maharashtra), built with the **Neon Wok Night** visual theme and zero external JS/CSS frameworks.

---

## 1. Running the Site Locally

1. Open the `sai-ekvira-chinese` folder in **VS Code**.
2. Install the **Live Server** extension (`ritwickdey.LiveServer`) if not installed.
3. Right-click `index.html` → **Open with Live Server** (opens at `http://127.0.0.1:5500/`).
   - *Alternative via Python:* run `python -m http.server 8080` inside this folder and visit `http://localhost:8080/`.

---

## 2. Editing Details, Menu & Photos (Without Touching HTML)

- **Business Info, Hours, Owner, Phone & Google Settings (`js/config.js`):**
  Update `window.SITE_CONFIG` to change address, opening hours per day, phone number, hero image path, or footer credit.
- **Dishes, Prices, Top Picks & Photos (`js/menu-data.js`):**
  - Edit `window.MENU_ITEMS` to update prices (`half: null` hides the Half toggle), spice level (`0–3`), descriptions, or `img` paths.
  - Set `topPick: true` on 3–4 dishes to feature them in the Menu **Top Picks** section.
  - Set `popular: true` to display a dish in the Home **Popular Dishes** scroll row.
  - Edit `window.MENU_CATEGORIES` to change category order, subtitles, or side accent photos.
  - Edit `window.GALLERY_ITEMS` to add, reorder, or swap photos in `assets/img/gallery/`.
- **Image Tips for Budget Android Phones:**
  Keep dish photos around `720px` wide in `.webp` format (`50–90 KB` each) and gallery photos under `1000px` wide (`< 150 KB`).

---

## 3. Setting Up Google Maps Embed & Place ID

1. **Map Embed URL (`mapEmbedSrc` in `js/config.js`):**
   - Open [Google Maps](https://maps.google.com/) and search for **Sai Ekvira Chinese, Pen**.
   - Click **Share** → **Embed a map** → copy ONLY the `src="..."` URL inside the `<iframe>` tag (`https://www.google.com/maps/embed?pb=...`).
   - Paste it into `google.mapEmbedSrc` in `js/config.js`. *(No API key needed for the embedded map.)*
2. **Google Place ID (`placeId` in `js/config.js`):**
   - Open Google's official [Place ID Finder](https://developers.google.com/maps/documentation/places/web-service/place-id).
   - Search for the restaurant on the map and copy its Place ID (starts with `ChIJ...`).
   - Paste it into `google.placeId` in `js/config.js`.

---

## 4. Using `.env` Locally & GitHub Secrets for Live Reviews

Because this is a static HTML/CSS/JS repository, **never commit your Google Maps API key inside `js/config.js`**, or GitHub Push Protection will block your push. Instead:

1. **Local Development (VS Code Live Server):**
   - Copy `.env.example` to `.env` (already ignored by `.gitignore`) and put:
     ```env
     GOOGLE_MAPS_API_KEY=your_api_key_here
     ```
   - When opened on `localhost` or `127.0.0.1`, `js/main.js` automatically reads `GOOGLE_MAPS_API_KEY` from `.env` when the Reviews tab opens.
2. **GitHub Pages Deployment (`.github/workflows/static.yml`):**
   - In your GitHub repository, open **Settings → Secrets and variables → Actions → New repository secret**.
   - Name: `GOOGLE_MAPS_API_KEY`
   - Value: paste your Google Maps JavaScript API key.
   - The included GitHub Actions workflow injects that secret only into the temporary deploy artifact during deployment (never committed back to Git).
3. **Restrict the API Key in Google Cloud Console (Important):**
   - Go to **APIs & Services → Credentials** and select your key.
   - Under **Application restrictions**, choose **Websites (HTTP referrers)** and add:
     - `https://<your-github-username>.github.io/*`
     - `http://127.0.0.1:*/*`
     - `http://localhost:*/*`
   - Under **API restrictions**, restrict the key to **Maps JavaScript API** and **Places API (New)**.
   - Under **Billing → Budgets & alerts**, set a monthly budget alert (e.g. ₹500/month).

---

## 5. Pushing & Deploying Free on GitHub Pages or Netlify

- **GitHub Pages (Ready with `.github/workflows/static.yml`):**
  1. Run `git push` (`.env` is automatically ignored by `.gitignore`).
  2. In GitHub **Settings → Pages**, set **Source** to **GitHub Actions**.
- **Netlify:** Drag-and-drop the folder (excluding `.env`) onto [app.netlify.com/drop](https://app.netlify.com/drop), or inject the key at deploy time.
