# Grom website

The landing page for [Grom](https://github.com/reivering/grom). Next.js, exported as plain static files.

```bash
bun install
bun run dev     # http://localhost:3000
bun run build   # static site in out/
```

Every push to `main` deploys to https://reivering.github.io via `.github/workflows/deploy.yml`. The `out/` folder also works on any other host.

