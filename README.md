# The Queenswoodz @ Bukit Jalil — landing page starter

A responsive bilingual (English / Simplified Chinese) Next.js lead-generation landing page. The supplied project brochure and 9 June 2025 sales kit were used as copy references; selected brochure and sales-kit pages are included as image references in `public/images/`.

## Run locally

```bash
npm install
cp .env.example .env.local
# Edit NEXT_PUBLIC_WHATSAPP_NUMBER, NEXT_PUBLIC_AGENT_NAME and NEXT_PUBLIC_AGENT_PHONE
npm run dev
```

Open http://localhost:3000.

## Before publishing

1. Replace `NEXT_PUBLIC_WHATSAPP_NUMBER` with your correct WhatsApp number in international digits (Malaysia: 60 + number, no `+`, spaces or leading 0).
2. Replace the agent name and phone in `.env.local`.
3. Verify current available units, selling prices, campaign terms, booking fee, car parks, furnishing/package details, completion estimate and any other commercial claims with the latest official price list / developer confirmation. Do not reuse the June 2025 sales-kit pricing or promotions as current.
4. Confirm the images are approved for public advertising and replace with official digital assets if required. The brochure labels visuals as artist's impressions; keep that disclosure visible.
5. Configure Google Analytics 4 and Meta Pixel IDs only after the corresponding properties are created and consent/privacy wording is settled. No tracking is enabled by default.
6. Configure the actual hosting and domain. No domain, Vercel account or GitHub repository has been connected/selected yet.
7. Review advertising and privacy requirements before running paid campaigns. Do not imply guarantees or unverified investment returns.

## Verified brochure facts currently used

- 1,004 residences: Tower A 494 units and Tower B 510 units.
- Type A: 807 sq ft, 2+1 bedrooms, 2 bathrooms.
- Type B: 936 sq ft, 3 bedrooms, 2 bathrooms.
- Type C: 1,206 sq ft, 3+1 bedrooms, 3 bathrooms.
- Type D1: 1,410 sq ft, 4 bedrooms, 3 bathrooms.
- Type D2: 1,410 sq ft, 3+1 bedrooms, 3 bathrooms, dual-key.
- Sales kit dated 9 June 2025 states leasehold tenure until 4 March 2123 and site location at Jalan Jalil Perkasa 1, Bukit Jalil, Kuala Lumpur.
- Brochure identifies LRT Awan Besar as within walking distance and mentions Novel Park. No specific distance or walking time is claimed on this page.

Some tower/storey descriptions differ across supplied documents; storey counts have therefore been excluded. All project details remain subject to current official documentation and the SPA.
