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
  "menu-toggle", "mobile-menu", "haven-intelligence", "match-budget",
  "run-match", "roi-price", "run-roi", "live-property-count", "smart-search", "run-smart-search", "smart-search-results",
  "login-form", "signup-form"
]) {
  assert(ids.includes(id), `Missing required element: #${id}`);
}

const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)];
const appScript = scripts.find((m) => !m[0].includes("application/ld+json") && !m[0].includes('type="module"'))?.[1];
assert(appScript, "Inline application script was not found");
new Function(appScript);

const firebaseScript = scripts.find((m) => m[0].includes('type="module"'))?.[1];
assert(firebaseScript, "Firebase module script is missing");
new Function(firebaseScript.replace(/^\s*import\s+[\s\S]*?;\s*$/gm, ""));
assert(firebaseScript.includes("createUserWithEmailAndPassword"), "Firebase account creation is missing");
assert(firebaseScript.includes("signInWithEmailAndPassword"), "Firebase sign-in is missing");
assert(firebaseScript.includes('ref(db,"enquiries")'), "Firebase enquiry persistence is missing");
assert(firebaseScript.includes("liveStats"), "Live Firebase statistics are missing");
assert(html.includes("schoolDistanceKm"), "Assistant school-distance data is missing");
assert(html.includes("rentalYield"), "Assistant rental-yield data is missing");
assert(!html.includes("Replace these statements with verified company policies before launch"), "Outdated company-policy placeholder remains");

for (const phrase of [
  "Showcase demo", "Illustrative showcase figures",
  "Replace them with verified client listings", "Contact details to be configured by the buyer",
  "Sign in is coming soon", "Sample homes closed", "Illustrative proposition"
]) {
  assert(!html.toLowerCase().includes(phrase.toLowerCase()), `Outdated placeholder text remains: ${phrase}`);
}

assert(html.includes('name="description"'), "SEO description is missing");
assert(html.includes('rel="canonical"'), "Canonical URL is missing");
assert(html.includes('type="application/ld+json"'), "Structured metadata is missing");
assert(html.includes('rel="icon"'), "Favicon link is missing");

const rules = JSON.parse(readFileSync(new URL("../database.rules.json", import.meta.url), "utf8"));
assert(rules.rules.users, "Customer profile rules are missing");
assert(rules.rules.enquiries, "Enquiry rules are missing");
assert(rules.rules.agentApplications, "Agent application rules are missing");

const admin = readFileSync(new URL("../admin.html", import.meta.url), "utf8");
assert(admin.includes("seed-demo-data"), "Admin demo seeder is missing");
assert((admin.match(/title:"/g) || []).length >= 10, "Ten sample properties are not defined");
assert((admin.match(/name:"(?:Avery|Jordan|Taylor|Morgan)/g) || []).length >= 4, "Four sample agents are not defined");

console.log("Haven PropTech smoke checks passed.");
