# LuckyVault Casino — Michigan iGaming foundation

LuckyVault is being configured for a **Michigan-first regulated internet gaming partnership**. The committed application is a non-wagering product preview. Deposits, wagers, and withdrawals remain hard-disabled until the required operator relationship, licenses, MGCB approvals, certified integrations, and written legal sign-off are in place.

## Michigan legal model

Michigan's Lawful Internet Gaming Act (2019 PA 152) regulates internet casino gaming. The Michigan Gaming Control Board (MGCB) licenses and supervises internet gaming operators and suppliers.

**Critical operator eligibility:** Under MCL 432.306, an internet gaming operator license is limited to an applicant that holds a Michigan casino license or is a qualifying federally recognized tribe lawfully conducting Class III gaming at a Michigan casino. A new standalone software startup should not assume it can obtain an operator license directly.

Recommended LuckyVault structure:
1. Identify and negotiate with a Michigan-licensed commercial casino or eligible tribal casino as the licensed operator/brand partner.
2. Determine whether LuckyVault's role makes it an internet gaming supplier, platform provider, vendor, or a combination; obtain the appropriate MGCB license, registration, or written exemption before supplying regulated goods or services.
3. Have the licensed operator submit/obtain MGCB approval for the platform, games, providers, and operating configuration.
4. Operate only under the licensed operator's approved controls and written agreements. Do not present LuckyVault as an independently licensed Michigan casino.

Official authorities:
- Michigan Lawful Internet Gaming Act, 2019 PA 152: https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-Act-152-of-2019
- Operator eligibility, MCL 432.306: https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-432-306
- Supplier license, MCL 432.308: https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-432-308
- MGCB Internet Gaming and Fantasy Contests: https://www.michigan.gov/mgcb/internet-gaming-and-fantasy-contests

## Ohio restriction

Ohio remains blocked. This project is Michigan-first, not an Ohio launch. Do not enable Ohio wagering based on the Michigan configuration.

## Stack

- Web: Next.js App Router, TypeScript, responsive UI
- Mobile: Expo / React Native starter for Android and iOS
- API: Next.js route handlers for foundation; separate hardened backend required before regulated production
- Data: PostgreSQL + Prisma schema
- Cache/rate limiting: Redis integration required
- Identity: OIDC, MFA, age/identity verification, privileged-role controls (not yet integrated)
- Deployment: separate Vercel project rooted at `products/luckyvault`; Android/iOS builds via Expo EAS

## Included

- Player-facing casino lobby and four game catalogue entries
- Status and catalogue APIs
- Fail-closed real-money eligibility and launch endpoints
- Initial relational schema for players, jurisdiction decisions, game sessions, ledger entries, and safer-gambling controls
- Explicit Ohio block and Michigan approval gates

## Local development

```bash
cd products/luckyvault
npm install
npm run dev
```

Set `DATABASE_URL` only when ready to run Prisma migrations. Never expose payment, identity, geolocation, or gaming-provider secrets in client-side variables.

## Michigan launch gates — all required

1. Retain Michigan gaming counsel and confirm the proposed operator/brand/platform structure.
2. Execute a commercial agreement with an eligible Michigan casino licensee or qualifying tribal casino operator.
3. Obtain all required MGCB operator, supplier, platform-provider, vendor, and occupational licenses/registrations, or documented exemptions as applicable.
4. Obtain MGCB approval for the platform, games, suppliers, game rules/math, RNG, and production configuration.
5. Integrate approved age/identity verification, AML controls, geolocation/geofencing, payment rails, fraud monitoring, reporting, and player-protection systems.
6. Implement Michigan's responsible-gaming requirements, including required self-exclusion controls and applicable board databases.
7. Complete independent security, RNG, and game certifications; penetration testing; disaster recovery; and regulatory reporting validation.
8. Obtain written counsel and regulator clearance before activating any real-money feature.

Michigan requires wagering to be initiated and received or otherwise made by an authorized participant located in Michigan, subject to the Act's multijurisdictional provisions. Geolocation must detect and continuously monitor location and block out-of-boundary wagering. Client-supplied state headers are not evidence of location.

## Known gaps

Authentication, KYC/AML, certified geolocation, supplier/operator integrations, game math/RNG, wallet posting, payment processing, tax reporting, MGCB self-exclusion integration, monitoring, and regulatory reporting remain unimplemented. The current application is not a licensed or production-ready gambling service.
