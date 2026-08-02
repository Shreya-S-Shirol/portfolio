# Shreya S. Shirol — Portfolio (Renaissance Manuscript Edition)

A single-page portfolio — education, achievements, leadership, projects, skills, contact —
styled as an illuminated Renaissance manuscript: parchment ground, gilded ornaments,
Cinzel/EB Garamond type, 3D tilting cards, and an opening "book" ceremony that plays
Indila's "Love Story" as the pages part. Plain HTML/CSS/JS — no build step, no dependencies.

## Files

- `index.html` — all content. Real content is already filled in from the résumé; a few
  placeholder links remain (see below) — search for `yourusername` to find them.
- `style.css` — all styling and the parchment/burgundy/gold tokens (`:root` block).
- `script.js` — scroll-reveal, the 3D tilt effect on cards, and the entrance-gate / music logic.
- `resume.pdf` — **add your own résumé PDF with this exact filename** so the "Download résumé"
  button works. If you don't have one yet, either remove that button in `index.html` or point
  it elsewhere.

## The opening ceremony & the music

The page loads behind a two-page "book" (`.entrance-gate` in `index.html`). Clicking
**"Enter & Begin the Music"** swings the covers open in 3D and starts an embedded YouTube
player (hidden inside the small parchment card that appears bottom-left) playing Indila's
*Love Story* — the official audio, embedded through YouTube's own player rather than a
downloaded copy, so the rights holder's licensing terms are respected.

A few notes:

- Browsers block audio with sound from autoplaying without a click — that's why the music
  only starts once the visitor presses the button. This is expected, not a bug.
- There's a quiet **"or enter without sound"** link for anyone who'd rather skip the track.
- To swap the track, change the `videoId` in the `buildPlayer()` call in `script.js` to any
  YouTube video ID, and update the caption in the `.music-caption` element in `index.html`.
- The music card uses YouTube's own visible controls, so visitors can pause or adjust volume
  directly from it.

## The 3D tilt

Every card in Education, Achievements, Leadership, and Projects tilts gently toward the
cursor on desktop (`script.js`, the "3D tilt on hover" block). It's automatically disabled
for touch devices and for anyone with "reduce motion" set in their OS — see the
`prefers-reduced-motion` checks near the top of `script.js` and `style.css`.

## The "figures" (ornaments)

Each Act's heading has its own hand-drawn line-art emblem — quill, laurel wreath, a crest,
compass rose, lyre, wax seal — defined once as inline SVG `<symbol>` elements near the top of
`index.html` and reused with `<use>`. Add your own by dropping a new
`<symbol id="orn-yourthing">` into that block.

## Still to fill in

1. **GitHub links** — every project's "Code →" link and the hero's GitHub link currently
   point to `https://github.com/yourusername/...`. Replace with your real repos (or remove
   the links for projects that aren't public).
2. **Email** — no email address was in the source material, so none is listed yet. Add an
   `<li><a href="mailto:you@example.com">you@example.com</a></li>` to the `.hero-links` and
   the contact section's list once you have one you want public.
3. **`resume.pdf`** — drop your résumé in this folder with that exact filename.
4. Optionally adjust the palette — `--parchment`, `--burgundy`, `--gold` in `style.css` — for
   a different hue of "old book."

## Deploy to Vercel

**Option A — via GitHub (recommended, gives you auto-deploys on every push):**

1. Push this folder to a new GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new), sign in, and import that repository.
3. Framework preset: choose **"Other"** (it's a static site — no build command needed).
4. Click **Deploy**. Vercel will give you a live URL in under a minute.
5. Every future push to the repo's main branch redeploys automatically.

**Option B — via Vercel CLI (fastest for a one-off deploy):**

```bash
npm install -g vercel     # if you don't already have it
cd portfolio              # this folder
vercel                    # follow the prompts, confirm defaults
vercel --prod             # promote to your production URL
```

No configuration file is required — Vercel auto-detects a static site with an `index.html`
at the root and serves it as-is.

## Custom domain (optional)

In the Vercel dashboard: your project → **Settings → Domains** → add your domain and follow
the DNS instructions shown there.
