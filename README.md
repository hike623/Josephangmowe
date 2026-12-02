# St. Joseph Anglican Church, Mowe

Website for St. Joseph Anglican Church, Mowe, Ogun State (Egba-West Diocese).
A fast, fully responsive static site (plain HTML, CSS and JavaScript) that adapts to phones, tablets, laptops and large screens. No build step, no database.

## Project structure

```
index.html            all pages (Home, About, I'm New, Services, Ministries, Building Project, Media, Give, Contact)
css/styles.css        design and layout
js/config.js          EDIT THIS: service times, venue, phone, email, bank details, building progress
js/main.js            page navigation, prayer form, photo lightbox
assets/img/           logos, Vicar photo, proposed church design
assets/gallery/       building site photos
assets/video/         site update video and poster
render.yaml           Render deployment settings
```

## 1. Add the church's real details

Open `js/config.js` and fill in the values (inside the quotes). Anything left as `""` shows "To be announced".

```js
serviceTime: "Sundays, 8:00 AM",
venue: "Temporary venue address",
phone: "+234 ...",
whatsapp: "234...",     // digits only, used by the prayer request form
email: "church@example.com",
accountName: "...", bank: "...", accountNumber: "...",
buildPercent: 40        // shows a progress bar on the Building Project page
```

## 2. Run it on your computer

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## 3. Put it on GitHub

1. Create a new empty repository on GitHub, for example `st-joseph-anglican-mowe`.
2. In this project folder run:

```bash
git init
git add .
git commit -m "St. Joseph Anglican Church website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/st-joseph-anglican-mowe.git
git push -u origin main
```

## 4. Deploy on Render (free static site)

1. Sign in at https://render.com and click **New +**, then **Static Site**.
2. Connect your GitHub account and choose the repository.
3. Use these settings:
   - **Build Command:** leave empty, or `echo "no build"`
   - **Publish Directory:** `.`
4. Click **Create Static Site**. Render gives you a link like `https://st-joseph-anglican-mowe.onrender.com`.
5. Every `git push` to `main` updates the live site automatically.

Alternatively choose **New +, Blueprint** and Render will read `render.yaml` for you.

A custom domain (for example `stjosephmowe.org`) can be added later under **Settings, Custom Domains**.

## Adding new building photos

1. Copy the photo into `assets/gallery/` (about 1280px wide, JPEG).
2. In `index.html`, find the `<div class="gallery">` on the Building Project page and add a line like this:

```html
<a class="g" href="assets/gallery/site-09.jpg" data-cap="Roofing, January 2027"><img src="assets/gallery/site-09.jpg" alt="Roofing, January 2027" loading="lazy"><span>Roofing, January 2027</span></a>
```

3. Commit and push.

## Notes

- Pages use hash links (`#about`, `#building`), so no server rules are needed.
- Fonts load from Google Fonts. Everything else is in this repository.
- The video (`assets/video/site-update.mp4`) is about 14 MB. GitHub accepts files under 100 MB.
