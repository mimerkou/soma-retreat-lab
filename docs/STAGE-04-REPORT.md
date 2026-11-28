# Stage 04 Report · Final Homepage Refinement, Design System Lock & QA

*28/11/2026 · Κατάσταση: **ολοκληρώθηκε. Αναμένει την τελική ανθρώπινη αξιολόγηση του Μιχάλη σε desktop και σε πραγματικό κινητό.***

**Αφετηρία:** commit `7a38663` («Mobile menu: Instagram and phone row»).
**Commits:**
- `2adaed6`: checkpoint 1, κώδικας και fixtures.
- `1911f04`: checkpoint 2, τεκμηρίωση και screenshots.
- Τελικό commit: «Stage 04: live verification notes».

## 1. Scope
Το Stage 04 **δεν ήταν redesign**. Δεν άλλαξαν:
- η δημιουργική κατεύθυνση;
- τα χρώματα και οι γραμματοσειρές;
- οι φωτογραφίες;
- η σειρά των ενοτήτων;
- το menu (desktop και mobile);
- το Travelling Line;
- τα animations και οι διάρκειές τους.

Έγιναν **μόνο μικρές, επιβεβαιωμένες διορθώσεις**. Ό,τι μεγαλύτερο καταγράφηκε ως πρόταση (P-005…P-011).

**Ρόλοι:** Advanced Web Design & Development skill, όλα τα modules: Creative Direction, UI/UX, Frontend, QA.

## 2. Διορθώσεις (όλες: Fixed and retested)
| # | Πρόβλημα (πώς βρέθηκε) | Διόρθωση | Αρχεία | Οπτική αλλαγή |
| --- | --- | --- | --- | --- |
| 1 | **Draft / ακυρωμένο retreat στο Destination και στο CTA της πρόσκλησης** (scenario F) | Τα μη δημόσια retreats αφαιρούνται στην πηγή (`isPublic`): χωρίς σελίδα και χωρίς εμφάνιση πουθενά | `build.mjs` | Καμία με τα σημερινά δεδομένα |
| 2 | Ορφανές λέξεις στα 320–375: eyebrow hero, υπότιτλος Τενερίφης, κείμενο και meta 3ου κεφαλαίου (οπτική επιθεώρηση) | `text-wrap: balance / pretty` (μόνο αλλαγή γραμμής) και non-breaking space πριν από « · » | `v3.css` §19, `site.json` (meta) | Μόνο τα σημεία αλλαγής γραμμής |
| 3 | Desktop: με text zoom 200% το κείμενο του hero ξεχείλιζε 160px (WCAG 1.4.4) | `min-height` αντί για `height` | `v3.css` §5 | Καμία στο κανονικό μέγεθος |
| 4 | Desktop: layout shift στο scroll (CLS 0.08, από το scrim του hero) | Το scrim ακολουθεί με `translate` | `v3.css` §5 | Καμία (επαληθεύτηκε σε 4 καταστάσεις του Expanding Frame) |
| 5 | Ονόματα links της Collection: «036–11 Οκτωβρίου 2026 Μαρόκο» | `aria-label="Μαρόκο, 6–11 Οκτωβρίου 2026"` | `travel-collection.html` | Καμία |
| 6 | 5 GSAP warnings (legacy targets) + 1 «preloaded but not used» | Guards για άδειες λίστες. Το preload με τα ίδια `sizes` με το `<img>` | `main.js`, `header.html` | Καμία |
| 7 | Λειτουργικό `mailto:` στο placeholder email (σελίδα Επικοινωνίας) | Απλό κείμενο | `page-epikoinonia.html` | Το email δεν είναι πια link |
| 8 | Το prototype μπορούσε να ευρετηριαστεί | `noindex, nofollow` meta + `X-Robots-Tag` | `header.html`, `site.json`, `netlify.toml` | Καμία |
| 9 | Σκουπίδια στην αρχή του `docs/PROJECT-REPORT.md` (επαναλαμβανόμενη φράση πριν από τον τίτλο) | Καθαρίστηκε | docs | — |

**Νέα υποδομή QA (όχι στο production):**
- Το `tests/scenarios.mjs` και οι διακόπτες `SOMA_RETREATS` / `SOMA_OUT` / `SOMA_NOW` του `build.mjs` παράγουν fixtures A–G στο `tests/.out/` (gitignored).
- Το build αρνείται έξοδο μέσα στο `public/`.
- Το production build (`node build.mjs`, χωρίς env) παράγει **ίδια** HTML. Επαληθεύτηκε με `git status` πριν από τις υπόλοιπες αλλαγές.

## 3. Design system lock
Το `DESIGN-SYSTEM.md` ξαναγράφτηκε στις 19 ενότητες του brief, με:
- **μετρημένα** typography tokens (computed styles σε 6 πλάτη) για H1–H3, display, body L/R/S, eyebrows, captions, meta, nav, CTA, footer;
- τα spacing, grid και breakpoints;
- 14 components, με HTML, classes, tokens, states, a11y και JS;
- interactive states, το Travelling Line και το mobile navigation;
- τη **Soma Motion Language**;
- media treatment, accessibility και performance guidelines;
- **intentional exceptions** (π.χ. display titles εκτός κλίμακας H2);
- **κανόνες για τις εσωτερικές σελίδες**.

Δεν αφαιρέθηκαν duplicate styles. Ο legacy `main.css` εξυπηρετεί ακόμα τις εσωτερικές σελίδες v2. Η αφαίρεσή του χωρίς redesign τους θα έφερνε regressions (P-005).

## 4. QA: σύνοψη
Αναλυτικά: **`HOMEPAGE-QA-REPORT.md`**.

| Περιοχή | Αποτέλεσμα |
| --- | --- |
| Visual consistency (10 ενότητες) | Passed. 3 typography wraps → Fixed and retested |
| Responsive (15 viewports + landscape + menu) | Passed. 0 overflow, 0 κείμενα < 20px από την άκρη, οπτική επιθεώρηση |
| Motion & interaction | Passed (reverse, breakpoint switch, reduced motion, rapid input, pin lengths) |
| Dynamic scenarios A–G (+B2, D2) | Passed. F: Fixed and retested |
| Accessibility (scripted + keyboard) | Passed. Text zoom και ονόματα καρτών: Fixed and retested. Screen reader: Not tested |
| Performance (lab) | CLS φόρτωσης 0. CLS κύλισης 0.08 → ≈ 0.02. Desktop LCP σε throttled: hero video ≈ 3.2–3.7″ (P-011). Lighthouse: Not tested |
| SEO / indexing | noindex ενεργό. Λίστα αλλαγών για το launch |
| Navigation | Όλα τα links 200. Εσωτερικές σελίδες: διάταξη v2, μη ολοκληρωμένες |
| WebKit / Firefox / συσκευές | Not tested |

## 5. Before / after
- **Reference (πριν, `7a38663`):** `screenshots/stage-04/reference/sections/` (mobile και tablet, ανά section), `reference/desktop/` (5 desktop μεγέθη, ανά section και Expanding Frame).
- **Final (μετά):**
  - `screenshots/stage-04/final/sections/`, `final/desktop/`;
  - `final/full/` (full page, 10 μεγέθη);
  - `final/menu/` (320–430);
  - `final/landscape/`.
- **Σενάρια:** `screenshots/stage-04/scenarios/` (full page A–G, 1440 και 390) και `scenarios/viewport/` (C και E, χωρίς Destination).
- **QA:** `screenshots/stage-04/qa/motion/` (reverse scroll, mid-jump), `qa/accessibility/` (focus, text zoom), `qa/expanding-frame/`.
- **Διαφορές:**
  - Desktop: μόνο το τρέχον καρέ του video (pixel diff).
  - Mobile: μόνο οι αλλαγές γραμμής της §2.

## 6. Deployment
- Push στο `main`. Το Netlify κάνει build `node build.mjs` και δημοσιεύει **μόνο** το `public/`. Τα docs, τα screenshots και τα `tests/` δεν δημοσιεύονται.
- **Live επαλήθευση (28/11, 14:32, μετά το push του `1911f04`):**
  - `X-Robots-Tag: noindex, nofollow` στο HTTP header.
  - `<meta name="robots" content="noindex, nofollow">` στην HTML.
  - Το νέο preload του poster, τα νέα ονόματα των καρτών και το §19 του `v3.css` είναι live.
  - 0 `mailto:` / `tel:` στην αρχική και στην Επικοινωνία.
  - `/docs/…`, `/tests/…` και `/tests/.out/…` → **404** (δεν δημοσιεύονται).
  - Όλες οι εσωτερικές σελίδες → 200.
  - Chrome στο live URL (1440×900, 390×844): 0 console errors ή warnings, page width = viewport, 0 κείμενα < 20px από την άκρη.

## 7. Εκκρεμότητες
| Τι | Κατάσταση |
| --- | --- |
| Τελική αξιολόγηση σε desktop και πραγματικό κινητό | Pending approval (Μιχάλης) |
| WebKit (download) για Safari QA | Pending approval (P-006) |
| Hero video ως LCP στο desktop (P-011) | Pending approval |
| Legacy CSS (P-005), H4 token (P-008) | Pending approval |
| Πορτρέτα, brand film, φωτογραφίες, τηλέφωνο, email, νομικά, FAQ | Pending client content (`CLIENT-ASSETS-REQUIREMENTS.md`) |
| Firefox, συσκευές, screen reader, Lighthouse | Not tested |
| Εσωτερικές σελίδες | Δεν ξεκίνησαν (εκτός scope) |

**Το Stage 04 σταματά εδώ.** Οι εσωτερικές σελίδες δεν ξεκίνησαν.

## 8. Αλλαγές μετά το review του Μιχάλη (28/11)
Ζητήθηκαν τρεις μικρές αλλαγές, και ο Μιχάλης βρήκε ένα bug σε πραγματικό κινητό. Αναλυτικά: `HOMEPAGE-QA-REPORT.md` §12.
1. **Bug: το burger «κολλούσε» αφού κυλήσει η σελίδα.**
   - **Αιτία:** το scroll lock έβαζε `overflow: hidden` και στο `body`. Το `body` γινόταν scroll container, το sticky header πήγαινε στην κορυφή του εγγράφου, άρα εκτός οθόνης, και μαζί του το κουμπί κλεισίματος.
   - **Fix:** lock μόνο στο `html`.
   - **Έλεγχος:** 42 συνδυασμοί πλάτους × θέσης κύλισης με πραγματικά taps, συν landscape, reduced motion και εσωτερική σελίδα. Όλα περνούν.
   - **Παράλειψη του QA του Stage 04:** το menu είχε ελεγχθεί μόνο στην κορυφή της σελίδας.
2. **Φιλοσοφία:** η 2η παράγραφος έχει πλέον το ίδιο χρώμα με την 1η (Deep Earth).
3. **Footer:** «Soma Retreat Lab» στη θέση του «The Art of Feeling Alive.», με το ίδιο styling.
4. **Τηλέφωνο +30 697 462 2417:** λειτουργικό `tel:` link στο footer και στο mobile menu. Το email μένει placeholder χωρίς `mailto:`.

Τίποτα άλλο δεν άλλαξε.
