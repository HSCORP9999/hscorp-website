# HS Corp — Next.js + Tailwind demo (with Netlify CMS config)

## What is included
- Next.js (pages router) demo site (static-exportable)
- Tailwind CSS
- Netlify CMS admin skeleton (admin/index.html + admin/config.yml)
- Sample data in `data/products/*.json` (6 demo products)
- Simple components: Header, Footer, ProductCard

## Quick local setup
1. Install dependencies:
   ```
   npm install
   ```
2. Run dev:
   ```
   npm run dev
   ```
   Open http://localhost:3000

## Build & static export
The demo is configured to be statically exported:
```
npm run build
npm run export
```
The `next export` command writes static files into the `out/` folder.

## Deploy to Netlify (recommended lightweight workflow)
1. Create a GitHub repository and push this project.
2. In Netlify dashboard, choose "New site from Git" and connect your repo.
3. Build command: `npm run build && npm run export`
   Publish directory: `out`
4. After the site is deployed, enable **Identity** (in Site settings > Identity) and then enable **Git Gateway** (Site settings > Identity > Services > Git Gateway).
5. In Netlify CMS config (`admin/config.yml`) update `repo` if you used a different branch/repo name.
6. Invite an Identity user (your email) so you can log into `/admin/` and use the CMS. Netlify will send an invite.

For detailed Netlify CMS + Git Gateway instructions see Netlify docs:
- Git Gateway / Identity: https://docs.netlify.com/manage/security/secure-access-to-sites/git-gateway/ 
- Domains / DNS: https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/

## If you prefer Vercel
Vercel is very convenient for Next.js. You can deploy directly from GitHub, but Netlify CMS (git-gateway) is easiest on Netlify. Vercel + a headless CMS (e.g., Sanity, Strapi) is an alternative.

----

After you deploy, I can walk you through:
- Pointing `hscorp.com.vn` to Netlify
- Enabling Identity & Git Gateway
- Adjusting the CMS collections (pages, products, services)
