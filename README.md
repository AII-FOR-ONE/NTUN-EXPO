# NTUN Expo 2027 preview

Responsive public-site preview for NTUN Expo 2027. It uses the supplied event logo, the supplied 2022 school building plan, the school's address, and the provided Google Maps embed. It does not invent an event date, schedule, rooms, capacities, or registration status.

## Run locally

Requires Node.js 20 or newer. No package install is needed.

```sh
npm start
```

Open `http://127.0.0.1:4173`.

## Included

- Thai, English, and Simplified Chinese public landing page.
- Responsive navigation and reduced-motion support.
- Building/floor selector, searchable room summaries, and the original PDF viewer.
- Google Maps campus embed and directions link.
- Student and staff usage guides.
- Event status that stays unpublished until the school confirms date and program details.

## Pending before production

- Connect the correct Supabase project; the connected Supabase account did not expose the project ID in the supplied dashboard tab. No OTP email is sent by this preview.
- Implement and verify Supabase Auth, participant profiles, roles, RLS policies, teacher scopes, registration, tickets, booking, check-in, CMS and audit flows.
- Confirm repository write permission and the intended Vercel project. The connected GitHub token reports pull-only access and the repository is empty; the visible Vercel projects did not match NTUN Expo.
- Confirm permission to republish the credited official school banner image and provide any additional current photos the school approves. The school site was visible in the supplied browser tab; direct HTTPS access to its image host failed certificate validation.
- Have school staff verify the 2022 room names, building links, lifts, accessibility, public areas, school highlights, contact details, event date and schedule before publishing.

This is a front-end preview, not an operating registration system. Do not use it to collect real student information until backend authorization, privacy notice, retention, and school approval are in place.
