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

## 4. Creating & Securing a Google Maps JavaScript API Key (For Live Reviews)

1. Go to [Google Cloud Console](https://console.cloud.google.com/), create/select a project, and enable **Maps JavaScript API** + **Places API (New)**.
2. Navigate to **APIs & Services → Credentials → Create Credentials → API key**.
3. **Restrict the API Key (Required for Security):**
   - Under **Application restrictions**, choose **Websites (HTTP referrers)** and add your live domain(s), e.g. `https://saiekvirachinese.netlify.app/*` and `http://127.0.0.1:5500/*` for local testing.
   - Under **API restrictions**, select **Restrict key** and allow only **Maps JavaScript API** (and **Places API (New)**).
4. **Set a Billing Budget Alert:**
   - Go to **Billing → Budgets & alerts → Create Budget** (e.g., ₹500/month with alerts at 50%, 90%, 100%) so unexpected traffic never creates surprise charges.
5. Paste the key into `google.apiKey` in `js/config.js`. Leave `apiKey: ""` anytime to display the clean fallback rating card.

---

## 5. Free Static Deployment (Netlify or GitHub Pages)

- **Netlify (Fastest):** Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag-and-drop the entire `sai-ekvira-chinese` folder.
- **GitHub Pages:** Push this folder to a GitHub repository, open **Settings → Pages**, select the `main` branch (`/ (root)`), and save.
