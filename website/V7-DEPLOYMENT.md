# Grimoire V7
Replace the existing website source with this package (same root layout as V6), commit and push to main. Vercel builds the existing Astro project.

## Counter setup (one time)
In Vercel, open Storage / Marketplace, connect an Upstash Redis database to Grimoire, choose the free plan if available, and connect Production environment. Ensure UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN (or KV_REST_API_URL and KV_REST_API_TOKEN) exist in project settings. Redeploy. Never put these credentials in GitHub. The API adds a disclosed 1,000 baseline to the actual Redis increment count. Each browser tab session increments once; subsequent pages read the count. This is not unique people or bot-proof. Without storage the footer explicitly shows the starting baseline and pending live count. Test GET /api/visits for JSON, then open the site in a fresh tab and confirm increment. GitHub Pages alone cannot run this API.

## Analytics
Enable Web Analytics in Vercel's project Analytics tab and redeploy. The site includes the Vercel analytics script; actual analytics are separate from the seeded counter.

## Musings
35 articles imported from the supplied Wrritings Google Doc plain-text export, original titles, dates and paragraph text retained. Categories assigned for navigation. Historical statements not fact-checked or updated; formatting simplified to paragraphs. Add future posts to src/data/musings.json.

## Validation
Node syntax check and archive count checked. Local full Astro build unavailable: runtime Node 22.16 is below the existing project's requirement and npm dependency installation did not complete. Verify Vercel build and live routes after deployment. Redis connection not provisioned or tested against production.

## V7.1 hotfix
Replaces the unresolved astro/tsconfigs/strict preset with explicit compiler options. Preserve the repository website/ root directory. Full build still requires verification.
