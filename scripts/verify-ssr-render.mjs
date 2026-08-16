import { render } from "../dist/server-ssr/entry-server.js";

const checks = [
  { path: "/", needle: "Your Trusted Source" },
  { path: "/parents", needle: "Parents" },
  { path: "/education", needle: "Education" },
  { path: "/housing", needle: "Housing" },
];

for (const check of checks) {
  const html = render(check.path);
  if (!html.includes(check.needle)) throw new Error(`SSR body for ${check.path} is missing ${check.needle}`);
  console.log(`PASS ${check.path}`);
}
