# Haven Realty — Production backend requirements

The public website is currently a front-end showcase. Do not enable real accounts or collect real client enquiries until these items are configured and tested.

## 1. Authentication
Recommended: Firebase Authentication with Email/Password (or another managed identity provider).
- Create or select the owner's Firebase project.
- Enable the chosen sign-in providers.
- Supply the web app configuration to the implementation.
- Configure authorized domains for the final production domain and Vercel preview domain.
- Add password reset and email verification flows.
- Never store passwords in localStorage or in Firestore.

## 2. Data storage
Recommended: Cloud Firestore.
Suggested collections:
- `users/{uid}`: display name, email, role, createdAt. The authenticated user may edit only safe profile fields.
- `enquiries/{id}`: propertyId, name, email, message, createdAt, status.
- `agentApplications/{id}`: name, email, experience, createdAt, status.
- `savedHomes/{uid}/items/{propertyId}`: saved property IDs.
- `properties/{propertyId}`: verified listing details, images, price, status, agent reference.

Do not put admin permissions or trusted roles in client-editable profile fields. Assign privileged roles using a trusted server/Admin SDK process.

## 3. Security
- Firestore rules must deny access by default.
- Users can read/update only their own profile and saved homes.
- Public visitors may create validated enquiry/application records only through a rate-limited server endpoint or carefully constrained rules.
- Public visitors must never read all enquiries or agent applications.
- Admin-only reads and status updates must be enforced by server-verified custom claims or another trusted authorization layer.
- Add App Check, rate limiting, spam protection and server-side validation.
- Keep service-account credentials and private API keys out of the repository and browser code.

## 4. Notifications and delivery
Choose one:
- A serverless Vercel function connected to a transactional email provider, or
- Firebase Cloud Functions connected to a transactional email provider.

The function should validate and sanitize input, apply rate limits, save the record, then send an acknowledgement/notification. Do not rely on a browser-only mailto link for production lead handling.

## 5. Real listing content
Replace illustrative properties, prices, neighbourhoods, agent names, credentials, testimonials and statistics with information the owner has permission to publish. Add image licensing/credits where required. Verify every listing's availability and currency.

## 6. Deployment and domain
- Confirm the final canonical domain. Current metadata uses https://havean-ten.vercel.app/.
- Add the final domain to hosting and authentication authorized domains.
- Update canonical, Open Graph, sitemap and robots URLs if the domain changes.
- Verify HTTPS, redirects, 404 handling and preview deployments.
- Submit the sitemap in Google Search Console after confirming domain ownership.

## Information needed to finish the live integration
1. Firebase project web app configuration (apiKey, authDomain, projectId, appId and storageBucket if used). Firebase web config is designed to be public, but security must come from Authentication, Firestore rules and App Check.
2. Confirmation that Email/Password sign-in should be enabled.
3. The final production domain, if different from the current Vercel URL.
4. The email provider/service to receive new enquiries and agent applications.

Until these are supplied and tested, the site must keep its explicit showcase-only behaviour. This avoids pretending that leads are delivered or that accounts are secure when no backend is connected.
