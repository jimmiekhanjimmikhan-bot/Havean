# Haven Realty — PropTech Project Brief

## Project
- Website: https://havean-ten.vercel.app/
- Source: https://github.com/jimmiekhanjimmikhan-bot/Havean
- Category: PropTech / Real Estate
- Core technologies: HTML, CSS, JavaScript, Firebase Authentication, Firebase Realtime Database and Firebase Storage.

## Short description
Haven Realty is a data-connected property discovery experience that helps people compare homes, understand rental-return estimates and contact property professionals. Its distinctive feature is an explainable property-matching engine that ranks available examples against a buyer's budget, preferred property type and bedroom needs.

## Problem
Property portals often make users browse large catalogues without helping them understand whether a property fits their actual needs or whether the rental numbers make sense. Haven combines discovery with transparent decision-support tools.

## What makes it different
- **Haven Match:** deterministic, explainable recommendations based on a buyer's stated budget and property requirements. Each result is filtered by clear criteria rather than an opaque score.
- **Rental return calculator:** calculates gross yield, net yield before financing and tax, estimated monthly cash flow and annual return on down payment from user-entered assumptions.
- **Live property and agent data:** published inventory and agent profiles are read from Firebase rather than invented company totals.
- **Authenticated workflows:** customer accounts, profile records, property enquiries and agent applications use Firebase Authentication and Realtime Database.
- **Admin operations:** a separate Firebase-authenticated management portal maintains properties, agent profiles, enquiries and applications.

## Technical architecture
- Static responsive frontend hosted on Vercel.
- Firebase Authentication for email/password identity.
- Firebase Realtime Database for customer profiles, property listings, agent profiles, enquiries and applications.
- Firebase Storage for property and agent images.
- Realtime listeners update published property/agent content and live totals.
- Database security rules restrict customer profile access to the owner and allow customers to create only their own authenticated enquiry/application records; admin access is restricted to the configured admin email.

## Honest scope and limitations
Haven Match is a rules-based recommendation engine, not a generative-AI integration. The calculator provides estimates only and does not forecast property prices or guarantee investment returns. Example property cards remain clearly labelled as illustrative until the owner publishes verified listings. No homes-closed, satisfaction, customer or sales achievements are claimed. The project has not been tailored to a particular Devpost hackathon because its event theme and sponsor requirements have not yet been specified.

## Demo walkthrough
1. Browse the property catalogue and open a property detail.
2. Use Haven Match with a budget, type and bedroom requirement.
3. Enter purchase price, rent, expenses and down-payment assumptions in the rental calculator.
4. Create a customer account and sign in.
5. Submit a property enquiry or agent application.
6. Sign in to the admin portal and review the incoming record; publish listings and agent profiles.

## Before submitting to a specific hackathon
- Confirm the event's exact theme, judging rubric, deadline and sponsor API requirements.
- Integrate a sponsor tool only where it improves the product and can be demonstrated reliably.
- Publish the Firebase database rules and enable Email/Password authentication.
- Add verified property and agent records; remove illustrative inventory from the public demo if no real records are approved.
- Record a 60–90 second demo and include architecture and testing notes.
- Do not claim awards, verified metrics, or AI capabilities that are not implemented.

## Project tags
PropTech, Real Estate, Firebase, Property Matching, Investment Calculator, JavaScript, Responsive Design.
