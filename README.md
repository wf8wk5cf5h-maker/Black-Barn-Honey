# Black Barn Honey website

A static, mobile-friendly website for Black Barn Honey, ready for GitHub Pages.

## Included files

- `index.html` — page content
- `style.css` — layout and styling
- `script.js` — jar quantity, total calculation and SumUp payment-link redirects
- `assets/black-barn-honey-jar.jpg` — product photograph
- `assets/favicon.png` — site icon

## Product and payment setup

- Product: 454g jar
- Price: £6.00 per jar
- Quantity selector: 1 to 5 jars
- Payment: SumUp hosted payment links
- Collection: at the stall

The current SumUp links are linked to Amy's account for testing:

| Jars | Amount | Payment link |
|---:|---:|---|
| 1 | £6 | https://pay.sumup.com/r/s/QW853FX8 |
| 2 | £12 | https://pay.sumup.com/r/s/QZ607JPH |
| 3 | £18 | https://pay.sumup.com/r/s/QP8EPR4U |
| 4 | £24 | https://pay.sumup.com/r/s/Q94VISP2 |
| 5 | £30 | https://pay.sumup.com/r/s/QW03UVOJ |

**Important:** These links send payments to Amy's SumUp account. Before using the site for Black Barn Honey sales, create equivalent links in Danny's SumUp account and replace the URLs in `script.js`. Confirm the amount and description on each SumUp checkout page before publishing.

Apple Pay availability depends on SumUp's merchant, device, browser and checkout eligibility. The website redirects to SumUp; it does not itself process or store card details.

## Upload to GitHub

1. Download and unzip `black-barn-honey-simple-payment.zip`.
2. Open the extracted `black-barn-honey-website` folder.
3. Upload the *contents* of that folder to the top level (root) of the `Black-Barn-Honey` repository. Do not upload the outer folder itself.
4. Confirm `index.html`, `style.css`, `script.js`, `README.md`, and the `assets` folder are visible at repository root.
5. Commit the changes to the `main` branch.
6. GitHub Pages should redeploy automatically.

Live site:
https://wf8wk5cf5h-maker.github.io/Black-Barn-Honey/

Keep this URL as the destination for the QR code and NFC tag.
