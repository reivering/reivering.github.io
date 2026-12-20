# Grom website

The landing page for [Grom](https://github.com/reivering/grom). Next.js, exported as plain static files.

```bash
bun install
bun run dev     # http://localhost:3000
bun run build   # static site in out/
```

Host `out/` anywhere: Vercel, Netlify, Cloudflare Pages or any web server.

Before going live, set `siteUrl` in `app/layout.tsx` to your domain so link previews work.
