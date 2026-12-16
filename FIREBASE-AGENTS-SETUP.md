# Haven Realty — Firebase and Admin Portal setup

## Connected Firebase project
- Project ID: `havean-74940`
- Realtime Database: `https://havean-74940-default-rtdb.firebaseio.com`
- Public web app configuration is stored in the browser code. Firebase web config is not an admin secret; security comes from Authentication, custom claims and rules.

## Public agent directory
The public website reads `agents` from Realtime Database. Each record supports:
`name`, `role`, `specialty`, `experience`, `phone`, `email`, `photo`, `photoPath`, `active`.
Records with `active: false` are hidden. The admin portal uploads JPG, PNG or WebP portraits (up to 5 MB) to Firebase Storage and saves the download URL in the agent record.

## Admin portal
Open `/admin.html`. Sign-in uses Firebase Authentication Email/Password. The portal checks the verified ID token for the custom claim `admin: true`. It does not contain a hard-coded password, and it does not allow visitors to create admin accounts.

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
- The current portal manages agent profiles and portraits. It does not yet provide property CRUD, enquiry inbox, agent applications or site-wide content controls.
- Existing demo agents remain fallback content only when the database has no usable agent records. Replace illustrative names and photos with real staff data and images approved for publication.
- This setup does not make property enquiries or account sign-in live; those require separate backend work and security review.
