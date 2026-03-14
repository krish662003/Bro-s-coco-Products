# Bro Coco Products – Export Website

A frontend website for your coconut products export business, aimed at attracting foreign buyers.

## What’s included

- **Hero** – Clear value proposition for international buyers
- **Products** – Coco peat, coco coir, coconut chips/husk, and custom blends
- **About** – Your company and export focus
- **Why Us** – Quality, export experience, sustainability, flexible orders
- **Contact** – Inquiry form and email for quotes

## How to run

1. Open `index.html` in a browser, or  
2. Use a local server, e.g.:
   - **Node:** `npx serve .`
   - **Python:** `python -m http.server 8000` then visit `http://localhost:8000`

## Host on GitHub Pages + receive buyer inquiries

### 1. Get your Formspree form ID (so buyers can send you queries)

1. Go to [formspree.io](https://formspree.io) and sign up (free).
2. Click **“New form”** and give it a name (e.g. “Bro Coco contact”).
3. Copy your form endpoint. It looks like: `https://formspree.io/f/xyzabcde`.
4. In **`index.html`**, find this line:
   ```html
   action="https://formspree.io/f/YOUR_FORMSPREE_ID"
   ```
   Replace `YOUR_FORMSPREE_ID` with the ID from your Formspree URL (e.g. `xyzabcde`).
5. In Formspree dashboard, add the email where you want to receive inquiries. All form submissions will be sent there.

### 2. Publish the site on GitHub Pages

1. Create a new repository on GitHub (e.g. `brococoproducts` or `bro-coco-products`).
2. Upload this folder’s files to the repo (drag-and-drop or Git):
   - `index.html` (in the root of the repo)
   - `styles.css`
   - `script.js`
3. On GitHub: **Settings → Pages**.
4. Under **“Build and deployment”**, set **Source** to **“Deploy from a branch”**.
5. Choose branch **main** (or **master**) and folder **/ (root)**. Save.
6. After a minute, your site will be live at:  
   `https://<your-username>.github.io/<repo-name>/`

Buyers can then open your site and use the contact form; you’ll get each inquiry by email at the address you set in Formspree.

### Other optional steps

- **Contact email** – In `index.html`, replace `export@brococoproducts.com` with your real email (in the Contact section).
- **Images** – Replace the Unsplash image URLs with your own product/company photos.
