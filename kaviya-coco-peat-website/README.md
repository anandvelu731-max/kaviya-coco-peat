# Kaviya Coco Peat website

Next.js 16 (App Router) · Tailwind v4 · Nodemailer/Resend. Classic, still design: no scroll or parallax animation. **Zero audio**: no `<audio>`/`<video>`, no sound APIs, no media files; enforced by `scripts/check-no-audio.mjs` (runs inside `lint`).

## Local commands (Windows PowerShell or any shell)
```
pnpm install            # regenerates pnpm-lock.yaml (needed: new deps were added)
pnpm lint               # eslint + zero-audio check
pnpm typecheck          # tsc --noEmit
pnpm build
pnpm dev                # http://localhost:3000
```
Test the API (with `pnpm dev` running; wait >2 s after page load is not needed for API calls without `startedAt`):
```
# PowerShell
Invoke-RestMethod -Uri http://localhost:3000/api/inquiry -Method Post -ContentType 'application/json' -Body '{"name":"Test Buyer","company":"Test Nursery","phone":"+91 9876543210","email":"buyer@example.com","product":"5 kg coco peat block","grade":"High EC","tonnage":"20 tons","message":"test"}'
# curl
curl -i -X POST http://localhost:3000/api/inquiry -H "Content-Type: application/json" -d '{"name":"Test Buyer","company":"Test Nursery","phone":"+91 9876543210","email":"buyer@example.com","product":"5 kg coco peat block","grade":"High EC","tonnage":"20 tons"}'
```
Expected: `{"ok":true}` when SMTP/Resend is configured; `503` with a `mailto` fallback when it is not; `422` with `errors` for bad input; `429` after 5 requests / 10 min / IP. A non-empty `website` field (honeypot) returns `{"ok":true}` without sending.

## Image to section map (`lib/images.ts` is the single source)
| Section | Image(s) |
|---|---|
| Header / footer logo | `logo-mark.png`, `logo.jpeg` |
| Hero | `truck-load.jpg` (arch), `block-extrusion.jpeg` |
| About (arch) | `grove.jpg` |
| Process I Grove & Harvest | `harvest.jpg` |
| Process II De-fibering & Pith | `husks.jpg` |
| Process III Sieving & Conveyor | `conveyors.jpeg` |
| Process IV Hydraulic Compression | `block-extrusion.jpeg` |
| Process V Shrink-wrap & Bundling | `truck-load.jpg` |
| Process VI Loading & Dispatch | `lorry.jpeg` |
| Products | `block-5kg`, `block-1kg`, `husk-chips`, `pith-hands`, `fibre-bale`, `coir-rope` |
| Material gallery | `g-pith`, `g-shovel`, `g-tray`, `g-husks`, `g-chipblock`, `g-twoblocks`, `g-chipblock2`, `g-rope` |
| Dispatch | `block-wall.jpg`, `lorry.jpeg`, `shed.jpg` |

No illustrations remain. Check the licence of every non-Pexels photo before launch.

## Deploy free (Vercel)
1. `pnpm install` locally, commit the updated `pnpm-lock.yaml` (delete `package-lock.json` to avoid two lockfiles).
2. `git init && git add . && git commit -m "Kaviya site" && git branch -M main && git remote add origin <repo-url> && git push -u origin main`
3. vercel.com → Add New Project → import the repo (framework auto-detected as Next.js).
4. Settings → Environment Variables: `TO_EMAIL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` (or `RESEND_API_KEY`), optional `FROM_EMAIL`, `NEXT_PUBLIC_SITE_URL`. Deploy.
5. Verify: page loads with no console errors; all six process stages show; WhatsApp button opens `wa.me/919345634806` with the form's text; the curl above returns `{"ok":true}` and an email arrives at `anandvelu731@gmail.com`; no audio plays anywhere; phone layout (≈375 px) has no horizontal scroll.

Cloudflare Pages needs the OpenNext/`@cloudflare/next-on-pages` adapter for the API route and image optimisation; Vercel is the simpler free route.
