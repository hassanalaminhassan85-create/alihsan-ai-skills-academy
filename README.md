# ALIHSAN AI Skills Academy

Premium bilingual (English/Hausa) AI skills academy landing page.

## Stack
- Static frontend: HTML, CSS, vanilla JavaScript
- Hosting target: Cloudflare Pages
- Planned backend: Cloudflare Worker + D1 + R2
- Payment: Paystack (server-side initialization and verification required)

## Local preview
Open `index.html` in a browser or run a static server.

## Deployment
Cloudflare Pages project: `alihsan-ai-academy`
Production branch: `main`
Build command: none
Build output directory: `/`

## Payment integration status
The enrolment form is currently a UI placeholder. Do not accept payment or mark a student enrolled until the backend securely initializes a Paystack transaction, verifies the transaction server-side and processes verified webhook events. Store Paystack secret keys only as encrypted Cloudflare Worker secrets. Never expose them in browser code.

## Planned resources
- D1: `alihsan_academy`
- R2: `alihsan-academy-assets`
