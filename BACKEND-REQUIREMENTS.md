# Haven Realty — Firebase launch and security checklist

Haven now includes Firebase Authentication and Realtime Database integration in the public website, plus a separate admin portal. The code is committed, but Firebase Console settings and deployed security rules still require owner-side verification.

## 1. Enable customer authentication
1. Open Firebase Console → Authentication → Sign-in method.
2. Enable Email/Password.
3. Add the final Vercel domain and any preview domain under Authorized domains.
4. Create the administrator account with the configured admin email.
5. Test a new customer account, sign-in and sign-out.

The website creates customer identities with Firebase Authentication and stores non-secret profile details at `users/{uid}`. Passwords are handled by Firebase Authentication and are never written to Realtime Database or localStorage.

## 2. Publish database rules
1. Open Firebase Console → Realtime Database → Rules.
2. Copy the contents of `database.rules.json` from this repository.
3. Publish the rules.
4. Test with a normal customer account and the administrator account.

The intended access model:
- Published properties and agent records are publicly readable and admin-writable.
- A customer can read and update only their own profile.
- A customer can create an enquiry or agent application only when the record's UID matches their authenticated UID.
- Enquiries and applications are readable by the administrator only.
- Admin management access is restricted to the configured administrator email.

GitHub commits do not automatically publish Firebase security rules. Review the rules in Firebase Console before accepting real customer information.

## 3. Add verified content
- Publish actual property records and agent profiles through `admin.html`.
- Replace illustrative property cards with verified listings before public commercial use.
- Check listing prices, currency, availability, permissions to publish photos and agent contact details.
- The live counters read property, agent and enquiry records from Firebase; they do not invent closed sales or satisfaction claims.

## 4. Product intelligence scope
- Haven Match is an explainable, deterministic recommendation engine based on budget, property type and bedroom requirements. It is not a generative-AI integration.
- The rental calculator estimates gross yield, net yield before financing and tax, monthly cash flow and annual return on down payment.
- The calculator does not include mortgage terms, vacancy, tax, insurance, maintenance surprises or price appreciation. It must not be presented as a guaranteed return or formal valuation.

## 5. Remaining production hardening
Before using the website for a live brokerage:
- Add email verification and password reset.
- Add Firebase App Check, abuse/rate limiting and server-side validation.
- Add server-side email notifications for new enquiries and applications.
- Review database rules against the actual production threat model.
- Consider custom claims for admin privileges rather than email-based admin authorization.
- Add privacy policy, terms, consent and data-retention procedures.
- Test the complete customer and admin flows on desktop and mobile.

## 6. Hackathon-specific integration
The project is not yet tailored to a named Devpost event. Check the event's theme, judging criteria, deadline and sponsor requirements before adding a sponsor API. Do not claim a sponsor integration or generative-AI capability unless it is actually implemented and demonstrated.
