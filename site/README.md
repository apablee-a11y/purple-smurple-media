# Purple Smurple Media

The publishing website for Bob Johnson / Purple Smurple Media, featuring
*The Girl in the Yellow Sweater*.

This is a plain HTML/CSS/JS site — no build step, no framework, no server
required. That means it deploys to Vercel in about two minutes and costs
nothing to host.

## What's included

- Cinematic dark hero with an ambient particle field
- 3D-styled book showcase, synopsis, "Buy on Amazon" and **Read Sample** (downloads a real PDF excerpt of Chapter 1)
- Reader reviews carousel (placeholder quotes — swap in real ones as they arrive)
- Author section with timeline
- Company overview (Publishing, Future Media, Bookaholic, Growing Library)
- Future Library shelf (1 live title + 3 "Coming Soon" placeholders)
- **Pre-order Next Book** email capture
- Reader Community section + newsletter signup
- Contact form
- GA4 / Meta Pixel / Microsoft Clarity hooks — off until you add your IDs

## 1. Add your analytics IDs (optional, 2 minutes)

Open `js/analytics-config.js`. That is the **only file you need to touch**
to turn on tracking. Paste in:

- `GA4_MEASUREMENT_ID` — from [analytics.google.com](https://analytics.google.com) → Admin → Data Streams → your web stream (starts with `G-`)
- `META_PIXEL_ID` — from [business.facebook.com/events_manager](https://business.facebook.com/events_manager) (a numeric ID)
- `CLARITY_PROJECT_ID` — from [clarity.microsoft.com](https://clarity.microsoft.com) → your project → Settings

Leave any of them blank and that script simply won't load — nothing breaks.

## 2. Connect the forms (Newsletter, Pre-order, Contact)

The site has no backend/database, so form submissions go through
[Formspree](https://formspree.io) (free for up to 50 submissions/month,
no account needed for the visitor). Steps:

1. Create a free Formspree account.
2. Create a form (you can reuse one form for all three, or make three).
3. Copy the endpoint URL it gives you, e.g. `https://formspree.io/f/abcdwxyz`.
4. Paste it into `js/analytics-config.js` under `FORM_ENDPOINTS`.

Until you do this, the forms show a friendly message pointing people to
`beachside11@cox.net` instead of failing silently.

## 3. Swap in real content as it becomes available

- **Reader reviews**: open `index.html`, find `<!-- READER REVIEWS CAROUSEL -->`,
  and replace the three placeholder `.review-card` blocks with real reader quotes.
- **Sample chapter PDF**: `assets/sample-chapter.pdf` is generated from the real
  opening of Chapter 1 (through the Angela-in-the-lab cliffhanger). Regenerate it
  any time from `make_pdf.py` if the manuscript changes (requires `pip install reportlab`).
- **Book cover / author photo**: the book cover is currently a CSS-styled 3D
  panel (no image needed) and the author section uses a styled placeholder frame.
  Add real images by dropping files into `assets/` and swapping the relevant
  `background` rule in `css/style.css` (`.book-cover`, `.photo-frame`) for a
  `background-image` instead.
- **Amazon link**: currently points to `amazon.com` as a placeholder — replace
  with the book's actual product page in `index.html` (search for `Buy on Amazon`).

## 4. Deploy — GitHub + Vercel (free)

**Push to GitHub:**
```bash
cd purple-smurple-media
git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/purple-smurple-media.git
git push -u origin main
```
(Create the empty repo on GitHub first at github.com/new — don't initialize it with a README.)

**Deploy on Vercel:**
1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **Add New → Project**, and import the `purple-smurple-media` repo.
3. Framework preset: choose **Other** (it's static — no build command, no output directory needed).
4. Click **Deploy**. Vercel gives you a live URL (e.g. `purple-smurple-media.vercel.app`) in under a minute.
5. Optional: add a custom domain under **Project → Settings → Domains**.

Every future `git push` to `main` automatically redeploys.

## Local preview

No build tools needed — just open `index.html` in a browser, or serve it
locally so relative paths behave exactly like production:
```bash
cd purple-smurple-media
python3 -m http.server 8000
# then open http://localhost:8000
```

## File structure

```
purple-smurple-media/
├── index.html
├── css/style.css
├── js/
│   ├── main.js                 # site behavior — don't need to touch
│   ├── analytics-config.js     # <- put your IDs and form endpoints here
│   └── analytics-loader.js     # loads GA4/Pixel/Clarity — don't need to touch
├── assets/
│   ├── logo.png
│   └── sample-chapter.pdf
├── make_pdf.py                 # regenerates the sample chapter PDF
└── README.md
```
