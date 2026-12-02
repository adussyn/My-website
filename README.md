# Yassyn Nizeyimana: photography website

A Next.js site for Yassyn Nizeyimana's photography. Galleries are managed in a
Sanity studio that lives inside the site, so photos can be added without
touching code.

- Live site: https://beta.yassyn-photo.com
- Photo admin (the studio): https://beta.yassyn-photo.com/studio

## Adding and editing photos

1. Open `/studio` and sign in with Google.
2. Open **Gallery**, then pick a gallery (or **Create new**).
3. In **Photos**, drag many pictures in at once. Drag to reorder. The first
   photo is the big header picture and the gallery's cover on `/portfolios`.
4. Add a short description to each photo if you can (helps accessibility and search).
5. Click **Publish**. The live pages refresh by themselves within about a minute.

A gallery's **Where does it appear?** setting decides what happens:

- **Portfolios page**: shows as a tile on `/portfolios`, with its own page at
  `/<web address>`. The category (Fashion, Weddings, Real Estate) sets the filter.
- **Events page**: shows on `/events`, with its own page at `/events/<web address>`.

The **Order** number sets the position: smaller numbers come first. To change
what part of the header photo is shown, click the photo in the studio and move
its focus point (the hotspot).

Some web addresses are taken by other pages (`about`, `contact`, `events`,
`portfolios`, `studio`, `wedding`, `api`). The studio blocks them.

## What lives where

| Part | Where it comes from |
| --- | --- |
| Portfolio galleries, Events and their photos | Sanity (edit in `/studio`, **Galleries**) |
| Wedding page photos and couple names | Sanity (edit in `/studio`, **Wedding page**) |
| Wedding page text, Home page collage | Files in `public/` and the code |
| About and Contact text | The code (`src/app/about`, `src/app/contact`) |
| Social links | `src/components/socials.ts` |

## Contact forms

The forms on `/wedding` and `/contact` send email through
[Resend](https://resend.com) via `src/app/api/contact/route.ts`. They need
these environment variables in Vercel (Settings, then Environment Variables):

- `RESEND_API_KEY` (required): without it, forms show an error.
- `CONTACT_TO_EMAIL` (optional): where messages go. Defaults to `Adussyn@gmail.com`.
- `CONTACT_FROM_EMAIL` (optional): the sender. Defaults to Resend's test sender,
  which only delivers to the Resend account owner. Verify your own domain in
  Resend to use your own address.

Set a variable, then redeploy (or push any commit) so the site picks it up.

## Deploying

Vercel deploys every push to `main` to production. The Production Branch is set
to `main` in Vercel (Settings, Environments, Production).

## Sanity details

- Project: "Yassyn Photo", ID `pi2tumox`, dataset `production` (public read).
  These are public identifiers, not secrets (`src/sanity/env.ts`).
- Schema: `src/sanity/schemaTypes/gallery.ts`. Studio config: `sanity.config.ts`.
- Photos are resized by Sanity's image service (`src/sanity/image.ts`).
- The Sanity project allows the site and `localhost` as CORS origins. If the
  site moves to another domain, add it with
  `npx sanity cors add https://your-domain --credentials`.
- Plan: the Free plan includes 100 GB of storage and 100 GB of bandwidth per
  month. Check the Usage page in the Sanity dashboard now and then.

## Development

```bash
npm install
npm run dev     # http://localhost:3000, studio at /studio
npm run lint
npm run build
```

This project uses a recent Next.js with breaking changes from older versions.
Read the guides in `node_modules/next/dist/docs/` before changing framework code.
