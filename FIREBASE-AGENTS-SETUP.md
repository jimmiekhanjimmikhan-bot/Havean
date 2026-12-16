# Haven Realty — Firebase and Admin Portal setup

## Connected Firebase project
- Project ID: `havean-74940`
- Realtime Database: `https://havean-74940-default-rtdb.firebaseio.com`
- Public web app configuration is stored in the browser code. Firebase web config is not an admin secret; security comes from Authentication, custom claims and rules.

## Public property and agent directory
The public website reads active `properties` and `agents` from Realtime Database. Property records support title, type, location, price, currency, status, beds, baths, size, agent, description, features, image, active, featured, monthlyRent, schoolDistanceKm and rentalYield. The public agent directory reads `agents`. Each record supports:
`name`, `role`, `specialty`, `experience`, `phone`, `email`, `photo`, `photoPath`, `active`.
Records with `active: false` are hidden. The admin portal uploads JPG, PNG or WebP portraits (up to 5 MB) to Firebase Storage and saves the download URL in the agent record.

## Admin portal
Open `/admin.html`. Sign-in uses Firebase Authentication Email/Password and is restricted in the portal to the configured admin email. It does not contain a hard-coded password, and it does not allow visitors to create admin accounts. The portal supports property CRUD, agent CRUD, enquiries, agent applications, testimonials and an idempotent demo-data seeder.

### Required Firebase Console steps
1. Authentication → Sign-in method → enable Email/Password.
2. Authentication → Users → add the owner's admin user with a unique email and a strong password. Do not reuse a password shared in chat.
3. Assign the custom claim `admin: true` to that user's UID using a trusted Admin SDK environment (never browser code). Example Node.js Admin SDK snippet, run only in a private trusted environment:

```js
await getAuth().setCustomUserClaims("FIREBASE_AUTH_UID", { admin: true });
```

4. Re-login to refresh the ID token after the claim is assigned.
5. Realtime Database → Rules: paste `database.rules.json`.
6. Storage → Rules: paste `storage.rules`.
7. Ensure Firebase Storage is enabled for this project and billing/plan requirements are satisfied if Firebase asks.

## Security notes
- Do not place service-account JSON, private keys or admin passwords in this repository.
- Do not grant public writes to `agents` or Storage.
- The portal can add, edit, publish, feature and delete property listings; manage agent profiles; review enquiries and agent applications; manage testimonials; and seed clearly marked demo listings.
- The one-click seed action creates 10 fictional demo properties and 4 fictional demo agents using stable IDs, skips records that already exist and never overwrites existing records. Demo data is not verified inventory or real staff.
- This setup does not make property enquiries or account sign-in live; those require separate backend work and security review.

## Demo data and smart search
- Sign in at `/admin.html` with the authorized admin account.
- On Overview, select **Load 10 properties + 4 demo agents** and confirm the action. This writes the records into the connected Firebase Realtime Database; simply committing the code does not seed Firebase by itself.
- The public property totals update from Firebase. Listings and agents are marked as fictional demo content and must be replaced before commercial launch.
- Haven Property Assistant parses natural-language requests and explains matches using recorded bedroom count, budget, school-distance and gross-yield fields. It is rules-based, not an LLM. No AI API key is configured.
