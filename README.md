# Scale with Prabh — Agency Website

## Included
- Premium forest-green, cream and gold agency website
- Responsive mobile navigation
- Animated hero and section reveals (Framer Motion)
- Services, About, Process, Projects, Blog, FAQs, Contact and footer
- Enquiry form opens WhatsApp with the visitor's details pre-filled
- Instagram, Facebook, email and WhatsApp links

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open http://localhost:3000

## Deploy to Vercel
1. Upload/push this project to a new GitHub repository.
2. In Vercel choose Add New → Project.
3. Import the new repository.
4. Framework preset: Next.js. Build command: `next build`.
5. Deploy.

## Before publishing
- Replace illustrative project photos with actual screenshots of your own work.
- Confirm the LinkedIn profile URL in `app/page.tsx` (constant `LINKEDIN`).
- Update the Vercel metadataBase in `app/layout.tsx` after you choose your final domain.
- Add real testimonials only after receiving permission from actual clients.
- The contact form opens WhatsApp with a pre-filled message. The visitor must press Send in WhatsApp; a website cannot silently send a DM on their behalf.
- Replace the sample blog cards with original articles before relying on them for SEO.
