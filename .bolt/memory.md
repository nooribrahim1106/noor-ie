# Project memory

## Product intent & audience

- Multi-page biomedical engineering portfolio for a third-year BME undergrad; audience: recruiters, PIs, professors, LinkedIn visitors, employers, collaborators. Treated as core professional identity — expects award-level art direction, not a student template.
- Pages: Home, Projects index, five dedicated project pages (heart rate monitor/pulse oximeter, ECG signal quality, CPR mask, CarePatch, one more), Research page (`/research/beckman-laser-institute`).
- Homepage "Selected Work" features (in order): Heart Rate Monitor & Pulse Oximeter, Improved CPR Mask Prototype, CarePatch. All projects remain on the full Projects page.
- Projects are the main draw; research (cutaneous neurofibroma imaging at Beckman Laser Institute, PI Wangcun Jia) is supporting context only.
- Research framed as lab exposure, never personal authorship: "we/our" = the lab, contributions modest; publications labeled as lab work.
- No fabricated achievements, results, or clinical claims; prototypes presented as concepts without validation.
- Contact is a priority: working "email via Gmail" compose button and clickable phone number in the Contact section.

## Brand personality & voice

- Professional, technically precise, understated editorial tone; concise copy — dense explanatory text is off-putting.
- First-person, but personal contributions clearly separated from lab/team work.

## Visual design & UX direction

- Warm editorial aesthetic on a beige/cream base (user-approved), with navy-and-gold accents: dark navy for large/main headings, deeper golden-yellow for small section labels; keep beige/cream surfaces. Palette from a user-supplied reference site.
- Typography, composition, spacing, image quality, visual storytelling, transitions, and interactive detail are priority concerns; avoid generic "clean modern" defaults.
- Moving homepage banner: replaced text-only marquee with an icon-and-label credential strip (lucide icons for UC Irvine, MATLAB, BLS, AI engineering, SolidWorks, medical devices, biomedical imaging); keeps subtle motion.
- Image rule: full original artwork centered — no `object-cover` cropping; neutral backdrop with consistent padding so mixed-aspect media stays fully visible. Hover motion lifts cards/controls but never enlarges/softens artwork.
- Project page structure: overview → problem/objective → design → My Contributions → results with metric tiles → technologies & skills → gallery; prev/next navigation.
- Research page deliberately concise: slim header, lab overview with figures, compact "My Role," slim publications list, skills tag cloud.
- Media: only user-uploaded real materials (never AI/stock); descriptive captions, click-to-enlarge lightbox, YouTube embeds, PDF downloads, per-project cover images; figures extracted from user PDFs via render/clip workflow.
- Contact UX: email action opens Gmail compose directly (mailto-only insufficient); phone rendered as a tappable call link placed inline with the Gmail/LinkedIn/resume buttons (not stacked above).
- Avoid: excessive animation, decorative graphics, walls of text, oversized About Me.
- Responsive across mobile/tablet/desktop.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind, lucide-react icons, `@/` alias (per `.bolt/prompt`); no extra UI/icon packages unless necessary — banner icons use lucide.
- Central content file `src/content/portfolio.ts`: one entry per project; auto-appears in gallery/index and gets a routed page (`coverSrc`).
- Every page has its own URL; routing refresh-safe with SPA-fallback hosting. Redesign preserved all content, routes, media features, and navigation — improved existing components rather than rebuilding.
- Content kept through redesign: ECG Signal Quality project (real metrics AUC 0.89, 90%, 78%, 94%; ~8 PDF-derived visuals); heartbeat-detection ECG project (85.667 BPM, Normal, 2,503 beats, 0.4–50 Hz filtering, 20-s window; 11 visuals; MATLAB framed as learning); CPR mask project (~20 CAD renders; rear adjustment band, BOA-dial knob, six cable guides; prototype concept).
- Lab publications with full citations: cryogen study (Lasers in Surgery and Medicine, 2026; R134a vs. HFO-1234ze), μNET/blood-type particle study (ACS Appl. Bio Mater. 2026, first author Grant Swajian), JID 2026 neurofibroma scattering paper, ACS 2020 RBC-derived carriers paper.
- Research page galleries use real figures from three uploaded papers (HFUS + SFDI imaging, intravital window-chamber microscopy, blood-type circulation imaging).
- Contact details: preferred personal Gmail is noor.mostafa1106@gmail.com (drives compose link and footer); phone number displayed inline with contact buttons. Never store credentials, tokens, or codes in code/memory.

## Open questions & assumptions

- Cryogen section images pending (temperature-profile plot, spray setup/scoring photo); PDF offered but not yet provided; labeled placeholders in place.
- User's exact role in the cryogen paper (exposure vs. contribution) to confirm; publication link/view permissions for JID, ACS, LSM papers unconfirmed.
- Real assets for remaining non-ECG/non-CPR-mask projects pending; placeholders in place.
- Deployment target for LinkedIn linking not chosen (needs SPA-fallback hosting).
- User should verify the navy/gold palette application across all pages, confirm the icon banner reads well on mobile, and confirm Gmail compose behavior works as expected on their devices.