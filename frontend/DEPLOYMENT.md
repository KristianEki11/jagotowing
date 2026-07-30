# Deployment Guide: Jago Towing Next.js 15 Website

This document provides instructions for deploying the Jago Towing website.

## Prerequisites
- Node.js 18.17+ or newer
- GitHub/GitLab account for source control
- A Vercel account (recommended) or any VPS/shared hosting that supports Node.js.

## Environment Variables
Before deploying, ensure you have the following environment variables configured in your deployment platform:

```env
RESEND_API_KEY=re_your_api_key_here
```
> **Note**: You can get the Resend API Key by signing up at [resend.com](https://resend.com).

## Option 1: Deploying to Vercel (Recommended & Free)
Because this project utilizes Next.js App Router and Serverless API Routes (for the Contact Form), Vercel is the most seamless hosting provider.

1. Push your code to a GitHub repository.
2. Go to [Vercel](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repository.
4. In the **Environment Variables** section, add your `RESEND_API_KEY`.
5. Click **Deploy**.
6. Once deployed, add your custom domain (`jagotowing.com`) in the Vercel project settings under **Domains**.

## Option 2: Deploying to a VPS / Node.js Server (e.g., Ubuntu + Nginx)
If you prefer traditional hosting:

1. Clone the repository to your server.
2. Run `npm install`.
3. Create a `.env.local` file with your `RESEND_API_KEY`.
4. Run `npm run build`.
5. Start the production server: `npm run start` (typically run this via PM2).
6. Configure Nginx as a reverse proxy pointing to `localhost:3000`.

## Option 3: Static HTML Export (cPanel / Shared Hosting)
> [!WARNING]
> If you choose this route, the `/api/contact` (Contact Form email sender) **will not work** because static exports cannot run server-side Node.js code.

If you still want to export to static HTML:
1. Open `next.config.ts`.
2. Add `output: 'export'` to the config object.
3. Remove the `/api` folder or disable the form.
4. Run `npm run build`.
5. Upload the contents of the `out/` folder to your `public_html` directory in cPanel.

---

## Verifying SEO
The project automatically generates SEO files at:
- `https://jagotowing.com/sitemap.xml`
- `https://jagotowing.com/robots.txt`
- `https://jagotowing.com/manifest.webmanifest`

You should submit the `sitemap.xml` to **Google Search Console** once the domain is live.
