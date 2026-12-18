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
  "menu-toggle", "mobile-menu", "haven-intelligence",
  "roi-price", "run-roi", "live-property-count",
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
assert(firebaseScript.includes('onValue(ref(db,"properties")'), "Live property updates are missing");
assert(firebaseScript.includes('onValue(ref(db,"agents")'), "Live agent updates are missing");
assert(html.includes('href="/assistant.html"'), "Homepage AI assistant link is missing");
assert(!html.includes("run-match") && !html.includes("run-smart-search"), "Old rules-based property matcher remains");
assert(!html.includes("Haven Match"), "Old rules-based matching feature remains");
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

const assistant = readFileSync(new URL("../assistant.html", import.meta.url), "utf8");
assert(assistant.includes("Haven AI Property Assistant"), "Dedicated AI assistant page is missing");
assert(assistant.includes('fetch("/api/assistant"'), "Assistant page does not call the AI endpoint");
const assistantScriptStart = assistant.indexOf("<script>");
const assistantScriptEnd = assistant.indexOf("</script>", assistantScriptStart);
assert(assistantScriptStart >= 0 && assistantScriptEnd > assistantScriptStart, "Assistant page interaction script is missing");
new Function(assistant.slice(assistantScriptStart + 8, assistantScriptEnd));
const api = readFileSync(new URL("../api/assistant.js", import.meta.url), "utf8");
assert(api.includes("process.env.GEMINI_API_KEY"), "Server-side Gemini secret is missing");
assert(api.includes("LISTINGS_URL"), "Server-side listing retrieval is missing");
assert(api.includes("generativelanguage.googleapis.com/v1beta/models/"), "Gemini generateContent API call is missing");
assert(api.includes('thinkingLevel: "LOW"'), "Gemini low-latency thinking setting is missing");
assert(!api.includes("temperature:"), "Unsupported Gemini temperature setting remains");
assert(!html.includes("sk-proj-") && !assistant.includes("sk-proj-"), "A private OpenAI key must never be shipped to the browser");
const apiSyntax = api.replace("export default async function handler", "async function handler");
new Function("process", apiSyntax);

const serviceWorker = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
assert(html.includes('register("/sw.js")'), "Homepage shell caching is not registered");
assert(assistant.includes('register("/sw.js")'), "Assistant shell caching is not registered");
assert(serviceWorker.includes('caches.open(CACHE_NAME)'), "Service worker cache setup is missing");

const rules = JSON.parse(readFileSync(new URL("../database.rules.json", import.meta.url), "utf8"));
assert(rules.rules.users, "Customer profile rules are missing");
assert(rules.rules.enquiries, "Enquiry rules are missing");
assert(rules.rules.agentApplications, "Agent application rules are missing");

const admin = readFileSync(new URL("../admin.html", import.meta.url), "utf8");
assert(admin.includes("seed-demo-agents"), "Admin demo agent seeder is missing");
assert(admin.includes("seed-demo-properties"), "Admin demo property seeder is missing");
assert(!html.includes("var demoAgents=["), "Fake agent records must not be hardcoded into the public website");
assert(html.includes("site-loading") && html.includes("skeleton-card"), "Homepage loading skeletons are missing");
assert(html.includes("window.havenSetProperties=function(items,failed)"), "Firebase listings are not assigned into the homepage property state");
assert(html.includes("window.havenSetProperties(items,false)"), "Firebase property data is not passed to the public listing renderer");
assert(!html.includes('onValue(ref(db,"enquiries")'), "Public homepage must not read the private enquiries collection");
assert((admin.match(/title:"/g) || []).length >= 10, "Ten sample properties are not defined");
assert((admin.match(/name:"(?:Avery|Jordan|Taylor|Morgan)/g) || []).length >= 4, "Four sample agents are not defined");

console.log("Haven PropTech smoke checks passed.");
