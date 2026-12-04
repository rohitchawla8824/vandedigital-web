# Vande Digital — website redesign

A responsive React + TypeScript frontend and Express + MongoDB backend. The homepage is rebuilt from scratch, using the supplied WordPress HTML as content reference. Dark charcoal and gold art direction, an animated SVG hero, industry gallery, service cards, packages, academy with online/classroom selector, enquiry form and FAQ.

## Run in VS Code (Node.js 22 recommended)
1. Extract this ZIP and open the `vande-digital` folder in VS Code.
2. Open a terminal and run `npm install`.
3. Run `npm run dev`.
4. Open http://localhost:5173 (Vite may print a different port if occupied).

The API runs on port 5000. In local development without MongoDB, the form saves enquiries to `server/data/enquiries.jsonl` (not publicly served). The file is excluded from Git. No credentials are needed to try the site.

## MongoDB Atlas
Copy `.env.example` to `.env`, replace every placeholder in `MONGODB_URI` with your own Atlas database username, password, cluster hostname and database name, then restart. A placeholder URI is rejected at startup. Use a restricted database user, allow only required server IPs, and never commit `.env`. Enquiries are stored in the `enquiries` collection of the database in the URI. No admin/read endpoint is exposed. The backend does not send email notifications.

## Production build
Run `npm run build`, then `npm start` to serve the frontend and API together. Set NODE_ENV=production and MONGODB_URI in the hosting environment before deploying. Use HTTPS, appropriate proxy configuration/rate-limiting, access controls for the database, monitoring and a privacy/retention policy for enquiry data. A public production deployment has not been performed or tested here.

## Content to verify before launch
- Existing site source supplied the services, sector images, client logos, testimonial excerpts, starting package prices, included deliverables and public contact details. Confirm these with the company. Original media and legal/portfolio links point to the existing site's URLs; remote image availability and usage rights need checking. The design has image fallbacks.
- The Academy course names and example topics are proposed learning tracks, not confirmed course catalogue entries. Confirm actual titles, online/in-person delivery, schedule, fees, syllabus and any credentials; update `src/main.tsx`. No LMS, student login, payments, video hosting or admin panel are included.
- `public/mark.svg` is a proposed brand symbol, not the company's verified official logo. Replace it with an approved brand asset.
- Edit styles in `src/style.css`; company content in `src/main.tsx` and `src/data.json`.
- Before replacing the original WordPress domain, migrate portfolio, blog and legal pages, update links, and review SEO redirects. This project is a single-page redesign, not a migration of all WordPress pages or plugins.
