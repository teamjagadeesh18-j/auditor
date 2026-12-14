# Ganesh — Audit Practice & LK Education Academy

Personal-brand and practice website for **Ganesh** (practising auditor since 2014 and founder of **LK Education Academy**), built with React, Vite, `react-router-dom`, and plain CSS.

## Local Development

```bash
npm run dev
npm run lint
npm run build
```

## Form Submission Setup (`VITE_FORM_ENDPOINT`)

Both the **Contact** form (`/contact`) and the **LK Education Academy** enquiry form (`/academy`) post JSON through `src/utils/submitForm.js`:

1. Create a `.env` file in the project root:
   ```env
   VITE_FORM_ENDPOINT=https://formspree.io/f/your-form-id
   ```
   *(Any JSON-accepting endpoint works: Formspree, Basin, Web3Forms, or your own serverless function.)*
2. Every submission includes a hidden honeypot field (`honeypot`) to drop automated bot traffic, plus loading, error, and confirmation states.
3. **Fallback**: If `VITE_FORM_ENDPOINT` is not set and `siteConfig.contact.email` is filled, submitting opens a pre-filled `mailto:` message addressed to `siteConfig.contact.email`.

## Configuring Verified Practice Details

Edit **`src/data/siteConfig.js`** to populate real contact details, credentials, verified statistics, batch dates, faculty, testimonials, clientele, and activities. Leave any unknown field as `''` or `[]` — components automatically omit unconfigured fields and redirect empty showcase pages cleanly.

## Adding Photographs (`src/assets/images/`)

Drop photographs into `src/assets/images/` using the exact stems below (`.jpg`, `.jpeg`, `.png`, `.webp`, or `.avif`). Vite discovers them automatically via `src/utils/assetImages.js` and switches typographic blocks to image layouts:

- `hero-portrait.jpg` — `4:5` (`1000 × 1250 px`), Home hero right column
- `about-portrait.jpg` — `4:5` (`1000 × 1250 px`), About intro right column
- `academy-classroom.jpg` — `3:2` (`1200 × 800 px`), Home Academy band
- `about-gallery-01.jpg`, `about-gallery-02.jpg`, `about-gallery-03.jpg` — `3:2` (`1200 × 800 px`), About gallery strip
- `academy-gallery-01.jpg`, `academy-gallery-02.jpg`, `academy-gallery-03.jpg` — `3:2` (`1200 × 800 px`), Academy gallery strip
- Also place `public/og-image.jpg` (`1200 × 630 px`) for social sharing cards, and paste the official WhatsApp glyph `<svg>` into `src/assets/icons/whatsapp.svg`.

## Adding Downloadable PDFs (`public/downloads/`)

Place verified PDF checklists or brochures inside `public/downloads/` and add matching entries to `resourcesPdfs` in `src/data/content.js`.
