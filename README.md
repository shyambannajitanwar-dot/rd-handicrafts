# RD Handicrafts — Next.js storefront starter

A responsive e-commerce storefront starter for an Indian hand-printed saree brand.

## Run locally
1. Install Node.js (LTS) from https://nodejs.org/
2. Open this folder in VS Code.
3. In the terminal run:
   ```bash
   npm install
   npm run dev
   ```
4. Visit http://localhost:3000

## Deploy to Vercel
1. Create a GitHub account and a new repository named `rd-handicrafts`.
2. Upload/push all files in this folder to that repository.
3. Sign in at https://vercel.com/ using GitHub.
4. Choose **Add New → Project**, import `rd-handicrafts`, and click **Deploy**.
5. Vercel will provide a live `.vercel.app` address.
6. To use `rdhandicrafts.com`, buy/register the domain if available, then add it under **Project → Settings → Domains** in Vercel and follow the DNS instructions shown there.

## Before accepting real orders
- Replace the sample product names, images, categories and prices in `app/page.tsx`.
- Add your real WhatsApp number to the checkout link (`https://wa.me/` currently has no number).
- Add a real contact email, shipping/returns/privacy policies and business details.
- This starter uses a WhatsApp enquiry flow, not a payment gateway or inventory backend. For online payments, integrate a provider such as Razorpay and a secure backend/database before launch.
- The saree photos are illustrative remote image URLs. Replace with product photos you own or are licensed to use.
