# LuckyVault Casino — foundation

This is a segregated product workspace inside CreatorApp24. It is a **non-wagering product preview** until the operator has the applicable gaming authorization, approved platform/vendor status, payment approvals, independent game certification, and jurisdiction-specific legal sign-off.

## Ohio launch gate

Ohio currently authorizes casino gaming at licensed casino facilities and separately regulates sports gaming. It does not currently provide a standalone online-casino license for remote slots/table games. HB 298 is a proposal, not an enacted authorization. LuckyVault therefore hard-blocks real-money wagering in Ohio and ships with all money movement and wagering disabled.

**Do not deploy this as a gambling operator or accept deposits, wagers, or withdrawals.** A land-based casino license or Ohio sports-gaming license is not assumed to authorize online slots, blackjack, roulette, or video poker.

## Stack

- Web: Next.js App Router, TypeScript, responsive PWA-ready UI
- Mobile: planned Expo/React Native shell consuming the same API
- API: Next.js route handlers for the initial foundation; extract to a dedicated service before regulated production
- Data: PostgreSQL + Prisma schema
- Cache/rate limiting: Redis (production integration required)
- Identity: OIDC provider with MFA, age/identity verification, and privileged-role controls (not yet wired)
- Deployment: separate Vercel project rooted at `products/luckyvault`; Android/iOS builds via Expo EAS after mobile shell is added

## Included

- Player-facing casino lobby and four game catalogue entries
- Server status and catalogue endpoints
- Fail-closed real-money eligibility and launch endpoints
- Initial relational schema for accounts, jurisdiction decisions, game sessions, ledger entries, and safer-gambling controls
- Explicit Ohio launch block

## Local development

```bash
cd products/luckyvault
npm install
npm run dev
```

Set `DATABASE_URL` only when ready to run Prisma migrations. No payment keys or gambling provider credentials belong in client-side variables.

## Before any regulated launch

1. Obtain written advice from Ohio gaming counsel and confirm whether Ohio has enacted an iGaming statute and implementing rules.
2. Confirm the correct license applicant/operator structure with the Ohio Casino Control Commission.
3. Complete suitability, ownership, key-person, vendor, and employee licensing as applicable.
4. Obtain regulator acceptance for platform, games, RNG, geolocation, KYC/AML, payments, reporting, and responsible-gaming controls.
5. Integrate certified game content and an approved operator/payment stack.
6. Obtain independent security, RNG, and game certifications; complete penetration testing.
7. Have counsel and the regulator approve the launch configuration. Never use a client-provided state code as geolocation evidence.

## Known gaps

Authentication, KYC/AML, geolocation vendor, game math/RNG, wallet/ledger posting, payment processing, tax reporting, self-exclusion registry integration, monitoring, and regulatory reporting are interface-level roadmap items, not production-ready features.
