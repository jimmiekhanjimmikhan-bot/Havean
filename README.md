# Haven Realty

A responsive PropTech experience for property discovery, explainable property matching and rental-investment estimates.

## Live preview
https://havean-ten.vercel.app/

## Core experience
- Responsive property discovery with search, filters and detail views.
- Firebase Realtime Database-powered published listings and agent directory, with an admin-only demo-data seeder for 10 fictional properties and 4 fictional agents.
- Firebase Authentication email/password customer accounts and profile records.
- Authenticated property enquiries and agent applications stored in Firebase.
- Dedicated Haven AI Property Assistant page: Google Gemini-powered natural-language property discovery and comparisons with pros and cons, using the latest published listings through a server-side endpoint.
- Rental return calculator for gross yield, net yield, monthly cash flow and estimated return on down payment.
- Live property and agent statistics for published properties, active agents, enquiries and represented areas.
- Separate Firebase-authenticated management portal at `admin.html` for property, agent, enquiry, application and testimonial management.

## Important technical notes
Haven AI runs through the Vercel serverless endpoint at `api/assistant.js`. Set `GEMINI_API_KEY` as a Vercel Environment Variable; never put the key in browser code or Git. The assistant retrieves current public property listings server-side and uses Google Gemini to understand requests and explain trade-offs. Visit `/api/assistant` to confirm whether the server sees the environment variable (the endpoint never reveals the key). If the key is missing, the assistant page still loads and displays a friendly setup message. The rental calculator is an estimate and does not include financing, tax, vacancy, maintenance surprises or market-price predictions. Example properties are explicitly marked and must not be represented as verified inventory. Live agent/property records and statistics depend on the connected Firebase project.

## Firebase launch checklist
1. In Firebase Authentication, enable the Email/Password provider.
2. Add the production domain and Vercel preview domain to Firebase Authentication authorized domains.
3. Publish the repository's `database.rules.json` in Firebase Realtime Database Rules. GitHub commits do not publish Firebase rules automatically.
4. Confirm the admin account `shoaibjanax@gmail.com` exists in Firebase Authentication.
5. Sign in to `admin.html` and use **Load 10 properties + 4 demo agents** if you want clearly labelled fictional sample data. This writes only missing demo IDs and does not overwrite existing records. Remove demo records and publish verified properties and real agent profiles before commercial launch.
6. Test customer registration, sign-in, profile updates, enquiries and agent applications with a non-admin account.
7. Test admin sign-in and management actions with the admin account.

## Security
Database rules allow customers to access their own profile and create enquiry/application records tied to their authenticated UID. The admin account retains management access. Review and test the rules in Firebase before accepting real customer data. Firebase web configuration is public by design; never place service-account credentials or private API keys in the browser.

## Run locally
Serve the repository with a static web server (for example, VS Code Live Server). Firebase Authentication authorized domains must include the local development hostname.

## Source
https://github.com/jimmiekhanjimmikhan-bot/Havean
