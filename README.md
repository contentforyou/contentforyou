# Content For You: website

One page, no build step. Light "Morning" mode by default, dark "Night" mode with a button.

## What is in this folder

| File | What it is |
|------|-----------|
| `index.html` | The whole page: markup, styles and script. The SETTINGS block is near the bottom |
| `prices.js` | All prices, in USD, EUR and GBP |
| `assets/` | Logos, intro video, work clips, founder photo. All are samples. See `ASSETS.md` |
| `privacy.html`, `cookies.html`, `legal.html` | Privacy policy, cookie page and legal notice (Impressum). Drafts: fill in the highlighted items |
| `legal.css` | Style for those three pages |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Open it on your computer

Unzip, keep the folders as they are, and double-click `index.html`. Fonts load from Google, so you need internet for the right fonts.

## Things you edit

- **Prices:** `prices.js`. Each price is `[low, high]`. Use `null` for a currency with no price yet: the page shows the USD price instead. Set `draft: false` when the prices are final. The EUR and GBP amounts are placeholders.
- **Contact details, form, intro sound, sample notes:** the SETTINGS block at the bottom of `index.html`.
  - `contact`: email, WhatsApp, booking link, social links (empty links show as greyed chips).
  - `endpoint`: paste a Formspree or Tally form URL so the form sends. Without it, the form shows the brief to copy.
  - `privacyUrl`: link to the privacy policy page once it exists.
  - `draft`: `true` shows the dashed "sample" notes. Set it to `false` at launch.
- **Clips:** the `CLIPS` list in `index.html`.
- **Currency:** chosen from the visitor's time zone (London: GBP, euro countries and other European zones: EUR, America and everywhere else: USD). The visitor can change it with the switch.

## Put it on GitHub Pages with your domain

1. Make a new repository on GitHub. On the free plan it must be public, so put only these site files in it.
2. Upload everything in this folder to the root of the repository (including `.nojekyll`).
3. In the repository: Settings, Pages, Build and deployment, deploy from the `main` branch, root folder.
4. In Settings, Pages, enter your domain under Custom domain. GitHub adds a `CNAME` file to the repository. Keep it.
5. At the company that holds your domain, add DNS records:
   - Four `A` records for the bare domain: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - Optional `AAAA` records: 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153
   - One `CNAME` record for `www` pointing to `yourusername.github.io`
   - Remove other records for the same name, or the HTTPS certificate may not be issued.
6. When the check passes, tick Enforce HTTPS (it can take up to a day to become available).

Email at your domain (`hello@...`) needs a separate email service. Its records do not clash with the ones above.

## Before launch

- Replace every sample file in `assets/` (see `ASSETS.md`).
- Replace the sample email, WhatsApp number, booking link and social links, and `[Founder name]`.
- Set the final prices in `prices.js` and `draft: false`.
- Set `draft: false` in SETTINGS.
- Connect a form service (`endpoint`) that has an EU data processing agreement.
- Fill in the highlighted items in `privacy.html`, `cookies.html` and `legal.html` (company details, EU and UK representatives, form service, retention), have a lawyer review them, then delete the dashed "Draft" box at the top of each page.
- Self-host the fonts (Space Grotesk, Inter, JetBrains Mono). Google Fonts shares visitors' IP addresses with Google.
- Check that the claims on the page are true and documented: licensed tools only, private by default, commercial license, disclosure-ready.
- Test with a screen reader and in real browsers and phones. The contrast pairs were calculated, and the page was checked in a browser at desktop and phone width, but not with an audit tool.

This is not legal advice. Confirm the VAT treatment with an accountant.
