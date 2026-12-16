# Haven Realty — Firebase Realtime Database setup

The public agent directory reads records from the `agents` path in the Firebase Realtime Database project supplied for Haven Realty. If the database is unavailable or has no agent records, the website displays clearly illustrative showcase profiles instead.

## Agent record format

Create records under `agents` using a unique key for each agent:

```json
{
  "agents": {
    "agent-001": {
      "name": "Agent Full Name",
      "role": "Senior Property Consultant",
      "specialty": "Residential sales",
      "experience": "8 years",
      "phone": "+1 555 010 1234",
      "email": "agent@example.com",
      "photo": "https://your-image-host.com/agent-portrait.jpg",
      "active": true
    }
  }
}
```

Supported photo fields: `photo`, `photoURL`, or `image`. Use a direct HTTPS image URL. The public website renders only records with a name and does not render records with `active: false`.

## Suggested Realtime Database rules

The agent directory is public information, so visitors may read agent profiles. Do not allow public writes. When the secure admin portal is implemented, grant writes only to authenticated administrators using a Firebase custom claim set by a trusted Admin SDK process.

```json
{
  "rules": {
    "agents": {
      ".read": true,
      ".write": "auth != null && auth.token.admin === true"
    }
  }
}
```

Do not set `.write: true`. Do not let users assign their own admin claim or role. These rules intentionally prevent website visitors and ordinary signed-in users from editing agent data.

## Agent photo uploads

The current directory accepts hosted image URLs. Actual file uploads require Firebase Storage to be enabled and Storage Security Rules to be configured. Storage uploads will be added with the secure admin portal; do not make the Storage bucket publicly writable. Until then, upload approved portraits to a trusted image host or Firebase Storage using an administrator workflow and paste the resulting HTTPS download URL into the agent record.

## Important

- Replace all demo agents and portraits with real staff details and photos the business has permission to publish.
- Configure the Realtime Database rules in Firebase Console before expecting live agent records to load.
- This update connects only the public agent-directory read. It does not yet implement admin login, agent editing, image upload, property management, or enquiry delivery.
