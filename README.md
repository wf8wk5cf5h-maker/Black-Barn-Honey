# Black Barn Honey website

A static, mobile-friendly website for Black Barn Honey, ready for GitHub Pages.

## Included files

- `index.html` — page content
- `style.css` — layout and styling
- `script.js` — jar quantity and total calculation
- `assets/black-barn-honey-jar.jpg` — approved product photograph
- `assets/favicon.png` — small bee-style site icon

## Current product setup

- Product: 454g jar
- Price: £6.00 per jar
- Fulfilment: purchases at the stall
- Payment: cash paid directly to Danny at the stall

**Important:** Online card payments are not connected or enabled. Do not advertise online checkout until a payment provider has been selected and its checkout has been configured and tested.

## Upload to GitHub

1. Download and unzip `black-barn-honey-website.zip`.
2. Open the unzipped `black-barn-honey-website` folder.
3. Upload the *contents* of that folder to the top level (root) of the `Black-Barn-Honey` GitHub repository. Do not upload the outer folder itself.
4. Confirm that `index.html`, `style.css`, `script.js`, `README.md`, and the `assets` folder are visible at repository root.
5. Commit the changes to the `main` branch.
6. In GitHub, open **Settings → Pages**. Set **Deploy from a branch**, branch **main**, folder **/(root)**, then save.
7. Wait for GitHub Pages to publish, then open:
   https://wf8wk5cf5h-maker.github.io/Black-Barn-Honey/

Keep that URL as the destination for the QR code and NFC tag once the live page has been checked.

## Editing the price

The price is currently set to £6 in `script.js`. If the price changes, update `pricePerJar` there and the displayed price in `index.html`.
