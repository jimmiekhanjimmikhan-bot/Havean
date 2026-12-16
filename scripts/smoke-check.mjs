import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((m) => m[1]);
const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
assert.deepEqual([...new Set(duplicates)], [], "HTML contains duplicate IDs");

for (const id of [
  "v-home", "v-neighborhoods", "v-agents", "v-services", "v-join",
  "v-login", "v-signup", "v-profile", "property-grid", "property-modal",
  "property-search", "property-type", "property-sort", "join-form",
  "menu-toggle", "mobile-menu"
]) {
  assert(ids.includes(id), `Missing required element: #${id}`);
}

const script = html.match(/<script>([\s\S]*?)<\/script>/i)?.[1];
assert(script, "Inline application script was not found");
new Function(script);
assert(html.includes('name="description"'), "SEO description is missing");
assert(html.includes('rel="canonical"'), "Canonical URL is missing");
assert(html.includes('type="application/ld+json"'), "Structured metadata is missing");
assert(html.includes('rel="icon"'), "Favicon link is missing");
assert(html.includes("not verified company performance"), "Sample statistics need a clear disclaimer");
assert(html.includes("No application was sent"), "Join form must disclose demo-only behaviour");

console.log("Haven smoke checks passed.");
