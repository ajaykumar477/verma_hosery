# Verma Readymade Garments: 3D wholesale showroom

A scroll-led digital showroom for a wholesale clothing business. Visitors walk through a 3D shop, browse categories, build a list and send an enquiry on WhatsApp.

**Built with:** Next.js 16 (App Router, Cache Components), React, TypeScript, React Three Fiber, Three.js, GSAP ScrollTrigger and Tailwind CSS.

## Features

- **3D home page:** eight scroll chapters with an animated character, moving shutter, neon effects and particles.
- **Collections:** searchable categories with lot quantities, sent to WhatsApp or the enquiry form.
- **Lookbook and About:** 3D category ribbon, swipeable carousel and flip cards.
- **Enquiry:** prepares a WhatsApp message, including picked quantities. The visitor reviews and sends it.
- **Contact, FAQ and size guide:** map, phone links, searchable questions and a measurement helper.
- **English and Hindi** language toggle.

Lists and the language choice are saved in the visitor's browser. The site has no database and does not store enquiries.

## Requirements

- Node.js 20.9 or later
- npm
- Git

## Run locally

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
npm ci
npm run dev
```

Open http://localhost:3000.

If the project uses environment variables, create `.env.local` in the root folder before starting. Ask the project owner for the values.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | TypeScript check |
| `npm run build` | Production build |
| `npm start` | Serve the production build |

## Project structure

```
src/app/                  Pages, layout and global styles
src/components/layout/    Header, footer, page effects
src/components/showroom/  3D scene and page features
src/config/               Business details and catalogue
public/models/            3D models and animations
public/images/            Photos
assets/blender/           Blender source files and export script
```

- `src/config/site.ts`: business name, contacts and map links.
- `src/config/catalogue.ts`: categories and phone numbers.

## Push to GitHub

1. Create an empty repository on GitHub (no README). **Private is recommended.**
2. Check that `.gitignore` includes `node_modules`, `.next` and `.env*`.
3. In the project folder:

```bash
git add .
git commit -m "Showroom website"
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin master
```

If `origin` already exists, use `git remote set-url origin <repo-url>`. GitHub rejects files larger than 100 MB.

## Deploy on Render

1. In the Render dashboard, choose **New > Web Service** (not Static Site) and connect the repository.
2. Use these settings:

| Setting | Value |
|---|---|
| Language | Node |
| Branch | `master` |
| Build Command | `npm ci --include=dev && npm run build` |
| Start Command | `npm start` |

3. Under **Environment**, add `NODE_VERSION` with the major version you use locally (run `node -v`), for example `22`.
4. Add every variable from your `.env.local`. Variables starting with `NEXT_PUBLIC_` are visible to visitors and are fixed at build time, so redeploy after changing them.
5. Create the service and wait for the build to finish.

Free web services spin down after 15 minutes without traffic, so the next visit is slow. Use a paid instance for a client's live site.

## Before launch

- Replace illustrative categories and stock photos with confirmed products.
- Verify phone and WhatsApp numbers, the map pin and business details.
- Test the 3D home page on a mid-range phone, and compress large models if it is slow.
- Send one test enquiry from the live site.
- Confirm you have the right to use all photos, models and animations. Do not publish raw third-party character or animation files in a public repository unless their licence allows it.