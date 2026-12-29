# DOOARS 2027 Conference Website

A responsive React + Vite sample website for the DOOARS 2027 conference at Jalpaiguri Government Engineering College.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Deploy
The project can be deployed to Vercel or Netlify:
1. Upload this folder to a Git repository.
2. Import the repository into Vercel/Netlify.
3. Build command: `npm run build`
4. Output directory: `dist`

## Before public launch
This is a demonstration website. Confirm all conference information with the organising committee. In particular:
- Confirm the final paper submission, acceptance notification and camera-ready dates.
- Confirm the review model (single-anonymous or double-anonymous).
- Confirm registration fees, registration/payment provider and submission platform.
- Add approved conference, JGEC and IEEE logos.
- Add confirmed committee members, keynote speakers and official contact details.
- IEEE Xplore publication must not be represented as approved unless formal approval is received.

The paper submission and registration actions are intentionally marked as forthcoming / to be announced. No payments or manuscript uploads are collected by this prototype.

## Main files
- `src/data/content.js`: conference content and tracks
- `src/App.jsx`: page routing and page content
- `src/components/`: shared site components
- `src/styles.css`: design system and responsive styling
