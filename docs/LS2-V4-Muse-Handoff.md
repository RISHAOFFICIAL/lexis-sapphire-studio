# Lexis Sapphire Studio | V4 implementation brief
**Status:** Design direction approved; implementation and QA pending.
**Repository:** RISHAOFFICIAL/lexis-sapphire-studio
**Working branch:** studio-v4-redesign
**Production:** https://lexissapphirestudio.com/ via GitHub Pages

## 1. Mission and positioning
Build a premium independent digital and creative studio website, balancing institutional credibility with cultural relevance. Audiences: municipal/public-sector buyers, celebrities and their management, influencers and creators, commercial brands, and technology clients. Do not position the studio exclusively as a government contractor. Do not imply celebrity or municipal contracts have been awarded.

Primary headline: **Beyond ordinary. By design.**
Supporting copy: We bring strategy, design and engineering together to create websites, digital products and intelligent experiences for public institutions, ambitious brands and influential individuals.
Primary CTA: Start a conversation. Secondary CTA: Explore our expertise.
Footer line: Born in Detroit. Built for everywhere.

## 2. Visual system
- Midnight #0A1220; sapphire #173C79; ivory #F4F1EB; champagne #B7A17B; white #FFFFFF.
- Body ink #0A1220, muted ink #515A67 on light backgrounds. Champagne is an accent on dark backgrounds; use sapphire or dark ink for text on ivory. Verify contrast for all states.
- Space Grotesk for display and navigation; Inter for long-form body; Bodoni Moda italic for occasional editorial accents. Use licensed/self-hosted WOFF2 if practical; fallback to system sans and Georgia. No new paid font requirement.
- Display: clamp(3.2rem, 8vw, 8rem), line-height .95–1.05, letter-spacing -0.055em. H2 clamp(2rem, 4.8vw, 4.5rem). Body 16–19px, line-height 1.6. Small labels 12–14px, avoid tiny text.
- Desktop content max 1440px; 12-column grid, 24px gutters, 64–96px side margins. Tablet 8-column; mobile 4-column with 20px margins. Section padding 112px desktop / 64px mobile. Spacing scale 4,8,12,16,24,32,48,64,96,128.
- Predominantly square edges, thin rules, editorial crops, offset compositions. No gradients, glassmorphism, pill-heavy interfaces, identical service cards, fake dashboards or decorative AI illustrations.
- Wordmark: LEXIS SAPPHIRE. / STUDIO; use existing approved logo where appropriate, do not replace official logo without approval. Concept wordmark is provisional.
- Imagery: authentic Detroit architecture, licensed editorial photographs, approved project screenshots and commissioned/original abstract art. Do not use celebrity portraits as endorsements. Do not hotlink unlicensed photos. If no approved asset, use intentional typographic layout or labeled placeholder, not invented client work.

## 3. Homepage layout
Desktop header: wordmark left; Solutions, Industries, Our Work, About, Insights; Start a conversation right. Mobile: menu button with accessible expanded state; contact CTA inside menu. No seasonal banners or checkout/payment-plan messaging.
1. Hero: dark background, left-aligned oversized headline (two lines desktop, three on mobile); ivory text, restrained champagne italic accent. Supporting copy and two links. Right-side architectural original graphic or approved image, not a generic SaaS mockup. Hero should feel like an editorial cover, not a dashboard.
2. Who we are: ivory section, small 01 label on left, large heading on right: Creative minds. Engineering discipline. Supporting copy: We connect human-centered design with technical expertise to create meaningful, maintainable digital experiences.
3. What we do: white section, four typographic rows with thin separators and clear links: Digital Strategy & Design; Web & Software Engineering; Brand & Creative Experiences; AI & Automation. Desktop rows may reveal an approved image on focus/hover but must work without hover.
4. Who we serve: ivory section, asymmetric 2-column editorial composition with four distinct images, titles and descriptions. Government & Public Sector; Talent, Creators & Entertainment; Business & Brands; Technology & Innovation. Mobile stack in that order. No project demo on homepage.
5. Why LS2: dark or white section with founder-led positioning, factual engineering and federal acquisition experience, security-conscious development, accessibility and transparent delivery. Link to About. No fabricated metrics, clients, awards, testimonials or certifications.
6. Contact: dark, oversized What shall we create together? Clear Start a conversation CTA. Footer includes navigation, contact, privacy, accessibility, procurement, and verified social links.

## 4. Information architecture and page content
Use accessible links and static HTML routes compatible with GitHub Pages; preserve existing URLs or provide appropriate legacy redirect pages. Do not change CNAME or DNS.

| Route | Purpose and core content |
|---|---|
| / | Homepage, above |
| /solutions/ | Four practice areas; outcomes, process, deliverables and inquiry links |
| /solutions/web-software/ | Custom websites, native iOS, web apps, CMS, integrations; specify scope by project |
| /solutions/creative/ | Digital identity, campaign experiences, media kits, creative production |
| /solutions/automation/ | AI-assisted workflows, voice AI, integrations; disclose privacy and human oversight |
| /industries/ | Industry overview with four links |
| /industries/government/ | Municipal websites, resident services, migration, staff training, accessibility, security, support, procurement link and Submit an RFP CTA |
| /industries/talent/ | Official talent websites, media kits, booking inquiries, merchandise and fan experiences; privacy and brand control |
| /industries/business/ | Business websites, commerce, workflow automation and customer experiences |
| /industries/technology/ | Product design, prototyping, native iOS and software development |
| /work/ | Verified client work and separately labeled independent concepts; preserve approved existing work |
| /about/ | Founder profile, qualifications, delivery philosophy and process |
| /procurement/ | Verified vendor details, capability statement when approved, accessibility/security methodology and RFP contact; no sensitive vendor documents |
| /insights/ | Only actual articles or useful resources; hide navigation if no content ready |
| /contact/ | Accessible project inquiry with industry, project type, contact details and message |
| /accessibility/ | Actual accessibility commitment and feedback channel, no blanket compliance claim |
| /privacy/ | Policy reflecting actual data collection and service providers; owner review required |

### Industry page treatment
Government: structured ivory/navy, restrained architecture, plain language, clear procurement links. Headline: Digital services built around the people you serve. Describe accessibility testing against WCAG 2.1 AA as applicable, not guaranteed legal compliance. Talent: bold typography and cinematic editorial crops; headline: Your influence deserves a home of its own. Business: clean product/editorial photography; headline: Make your digital presence work harder. Technology: precision typography, original diagrams and device imagery; headline: Turn ambitious ideas into useful digital products. Same header, footer and design tokens throughout.

### Portfolio rules
Keep prospect-specific bids and solicitation materials outside this public repository and website. Include fictional work only in Our Work, only after owner approval, and label it as an independent concept. Do not create or link a nonfunctional demo. Preserve truthful labels for real work; no fake results, client logos or endorsements. Case studies: context, scope, design, implementation, verified testing, outcomes only when verified.

### Founder and procurement credibility
Founder-led studio based in Detroit serving clients nationwide. Use verified founder name, B.S. Industrial Engineering, M.S. Engineering Management and prior federal acquisition, engineering, computing and cybersecurity background. Distinguish personal career from studio past performance. Confirm current certification status, awards and Apple program wording before publishing. Do not invent UEI/CAGE/NAICS, insurance, staff size or certifications. Keep procurement resources accessible from government page and footer. Do not offer downloadable files until actually present and reviewed.

## 5. Functional and accessibility requirements
- Semantic landmarks, one H1 per page, ordered headings, visible skip link, full keyboard access, visible focus, accessible names, meaningful alt text, sufficient contrast. Target WCAG 2.1 AA as minimum; test manually and with automated tooling.
- Responsive at 320, 375, 390, 768, 1024, 1440px; no horizontal scrolling. Comfortable 44px touch targets. Test 200% zoom, text reflow, keyboard menu and escape behavior.
- Motion: optional reveal via CSS/IntersectionObserver, 180–400ms transitions, no scroll hijacking or autoplay audio; honor prefers-reduced-motion, content visible without JS. No loader blocking content.
- Contact: inspect current form/provider and preserve verified working integration. GitHub Pages cannot run server-side code; use approved existing external service or email link, no fake success. Validate fields, provide understandable errors and confirmation only after actual success. Never commit secrets. RFP uploads only with approved secure service; otherwise invite contact by email without sensitive attachments.
- Performance: responsive compressed images, explicit dimensions, lazy load below fold; do not lazy load LCP hero; avoid heavyweight libraries. Aim Lighthouse mobile performance >=90 and accessibility >=95, with manual verification (scores not compliance guarantees). Target LCP <=2.5s, CLS <=0.1 where measurable; report actual test conditions.
- SEO: unique title/description, canonical URLs, accurate social metadata, sitemap/robots, appropriate Organization structured data without invented claims. Preserve domain and existing valuable indexed routes. Remove expired sales, Christmas overlays, outdated SEO claims from homepage and metadata. Keep small-business pricing only if owner approves separate offering.
- Security: no exposed API keys, no unnecessary trackers, safe external links, HTTPS; review dependencies and hosting limitations. Do not claim security headers unsupported by GitHub Pages.

## 6. GitHub delivery
1. Verify branch studio-v4-redesign from current main. Inventory files, assets, existing forms, analytics, CNAME, Pages workflows and URLs before changing anything.
2. Implement in branch only; use relative/root paths consistent with deployment and verify preview base paths. Preserve existing domain, DNS, CNAME, verification files and live site.
3. Do not change main or production deployment settings. Provide local preview or protected staging where feasible; GitHub Pages branch alone is not a staging URL. Do not publish confidential bid content to a public branch.
4. Commit logically; provide changed-file summary, preview instructions, known issues and tests. Open draft PR against main if permitted, no merge.
5. ChatGPT reviews design/source and evidence; owner approves; Muse deploys only after explicit approval. Preserve rollback reference to previous production commit.

## 7. Acceptance checklist
- [ ] Homepage speaks to all four audiences without fictional client projects.
- [ ] All navigation, internal links, CTAs and contact paths work.
- [ ] No prospect-specific bid material exposed; fictional concepts appear only in the approved portfolio.
- [ ] Distinct industry pages, cohesive identity, original/approved imagery.
- [ ] No unverified claims or promotional clutter.
- [ ] Desktop/mobile screenshots at 1440 and 390px provided for UX review.
- [ ] Keyboard, focus, reduced motion, zoom/reflow and screen-reader smoke test documented.
- [ ] Lighthouse/axe results and manual issues documented; critical issues resolved.
- [ ] Forms tested end-to-end or honestly replaced with functioning contact method.
- [ ] Existing valuable URLs preserved, metadata and sitemap validated.
- [ ] No secrets in commits, no production changes, no merge before approval.

## 8. Handoff status
This is the implementation specification, not a completed V4 website or verified production audit. Creative choices are proposed design specifications; actual image assets, founder credentials, existing integrations, vendor information and legal copy require verification. Muse should return preview screenshots, branch/PR links, and test evidence for review.
