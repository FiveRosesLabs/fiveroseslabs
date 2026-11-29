# Five Roses Labs

App directory site for **fiveroseslabs.com** — a static Astro site listing every app
in development, each linking to its GitHub repository.

## Structure

```
src/data/apps.ts        <- the ONLY file you edit to add an app
src/components/AppCard.astro
src/pages/index.astro
astro.config.mjs
wrangler.jsonc          <- Workers static assets config (serves ./dist)
```

## Add an app

Open `src/data/apps.ts` and append an entry:

```ts
{
  name: "IronLabs",
  tagline: "One-line pitch",
  description: "What it does and who it's for.",
  status: "In development", // "Planned" | "In development" | "Beta" | "Live"
  repo: "https://github.com/<you>/ironlabs",
  url: "https://ironlabs.example.com", // optional
  tags: ["TypeScript", "Workers"],     // optional
}
```

The homepage grid, the project count, and the status badge all update automatically.

## Site details already configured

- GitHub profile: `https://github.com/FiveRosesLabs` (`src/pages/index.astro`, 2 places)
- Contact address: `feedback@ironlabs.fiveroseslabs.com` (`src/pages/index.astro`)
- IronLabs repo: `https://github.com/FiveRosesLabs/IronLabs` (`src/data/apps.ts`)

Still to do: replace the IronLabs `description` in `src/data/apps.ts` with a real one-line
summary of what the app does.

## Local development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs static files to ./dist
npm run deploy   # build + wrangler deploy
```

## Deploy on Cloudflare

1. Push this repo to GitHub.
2. Cloudflare dashboard → **Workers & Pages** → **Create application** →
   **Import a repository** → pick this repo.
3. Build command `npm run build`, deploy command `npx wrangler deploy`
   (the `wrangler.jsonc` already points at `./dist`).
4. After the first build, open the Worker's **Domains** tab and add
   `fiveroseslabs.com` and `www.fiveroseslabs.com` as custom domains.
