import { createApp } from "./app";

// Vercel Function entry: the whole Express app handles every request that is
// not a static file (see scripts/build-vercel-output.mjs for routing).
const app = createApp();
export default app;
