// Pre-compiles every page in dev so the first click on each one is instant.
// Runs automatically alongside `npm run dev`.
const ROUTES = [
  "/sign-in", "/dashboard", "/sign-in/help", "/sign-up",
  "/list-property", "/list-property/count", "/list-property/confirm", "/list-property/channels",
  "/list-property/location", "/list-property/channel-manager", "/list-property/photos",
  "/list-property/languages", "/list-property/review",
];
const BASE = `http://localhost:${process.env.PORT || 3000}`;

async function waitForServer() {
  for (let i = 0; i < 120; i++) {
    try { await fetch(BASE + "/sign-in"); return; } catch { await new Promise((r) => setTimeout(r, 500)); }
  }
  throw new Error("dev server did not start");
}

await waitForServer();
const t = Date.now();
for (const r of ROUTES) {
  try { await fetch(BASE + r); } catch { /* ignore */ }
}
console.log(`✓ Warmed up ${ROUTES.length} pages in ${((Date.now() - t) / 1000).toFixed(1)}s — navigation is now instant.`);
