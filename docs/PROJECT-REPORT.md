# Soma Retreat Lab · Project Report

*Τελευταία ενημέρωση: 28 Νοεμβρίου 2026 · μετά το Stage 05.2 (client demo)*
*Repo: https://github.com/mimerkou/soma-retreat-lab (branch `main`) · Review URL: https://soma-retreat-lab.netlify.app/*

Αυτό είναι το κεντρικό έγγραφο του project. Τα υπόλοιπα αρχεία του φακέλου `docs/` το συμπληρώνουν (βλ. §8). Θα χρησιμοποιηθεί ως βάση για το τελικό Project Design & Development Report προς τον πελάτη.

---

## 1. Με μια ματιά

| | |
| --- | --- |
| **Πελάτης** | Κωνσταντίνος, Soma Retreat Lab (Instagram: soma.retreatlab) |
| **Αντικείμενο** | Wellness retreats: yoga, pilates, surf, SUP, πεζοπορία, εξερεύνηση |
| **Retreats ως τώρα** | Σλοβενία (Απρ–Μάι 2026), Φοινικούντα (Αύγ 2026), Μαρόκο (Οκτ 2026) |
| **Επόμενο retreat** | Τενερίφη, 10–15 Δεκεμβρίου 2026 |
| **Γλώσσα site** | Μόνο ελληνικά |
| **Ροή εργασίας** | Πρωτότυπο HTML/CSS/JS σε GitHub + Netlify → custom WordPress theme |
| **Plugins** | Κανένα πληρωμένο (όχι ACF Pro). Native CPT, `register_post_meta`, meta boxes |
| **Στόχος χρόνου** | Online σε περίπου 15 ημέρες από τις 27/11/2026 |
| **Τρέχουσα φάση** | v3.0, staged process. Τα Stage 01–03.1 έχουν εγκριθεί αισθητικά (desktop και mobile). Το **Stage 04** (κλείδωμα αρχικής, design system, QA) ολοκληρώθηκε και αναμένει την τελική αξιολόγηση σε desktop και σε πραγματικό κινητό. Οι εσωτερικές σελίδες δεν έχουν ξεκινήσει |
| **Production** | `main` → Netlify (site id `f1c26d65-…`), build `node build.mjs`, publish `public/` |

---

## 2. Χρονολόγιο

| Ημερομηνία | Έκδοση / στάδιο | Αποτέλεσμα | Commit |
| --- | --- | --- | --- |
| 27/11 | Στρατηγική | Σελίδα στρατηγικής, παλέτες, concept «ημερολόγιο του σώματος» | — |
| 27/11 | v1.0 | Αρχική σελίδα (single page) | `0bc44df` |
| 28/11 | v1.1 | Πλήρες site: αρχείο retreats, σελίδες retreat, ομάδα, επικοινωνία, νομικά, 404. Επίσημο SVG logo | `19d7da8` |
| 28/11 | v2.0 «Ημερολόγιο» | Ήρεμο editorial design, χωρίς εναλλαγή χρωμάτων και χωρίς 3D | `05f2428` |
| 28/11 | v3.0 Stage 01 | Design system, header, cinematic hero (4 γύροι βελτιώσεων) | `8dafba9` → `29ad16f` |
| 28/11 | v3.0 Stage 02 | Destination Takeover, More Than a Journey, Living Canvas | `66ce6d4`, `4a2963e` |
| 28/11 | Τεκμηρίωση | Φάκελος `docs/` | `bcff79d` |
| 28/11 | v3.0 Stage 02.1 | Τελικές βελτιώσεις: απόσταση hero → προορισμός, νέα media στη φιλοσοφία, ροή του Living Canvas | βλ. `STAGE-02-REPORT.md` §14 |
| 28/11 | v3.0 Stage 03 | Travel Collection, Human Portraits, Memory Wall, Personal Invitation, Final Signature (footer) | βλ. `STAGE-03-REPORT.md` |
| 28/11 | v3.0 Stage 03.1 | Desktop refinements (people, invitation, footer) και πλήρες mobile rebuild της αρχικής | βλ. `STAGE-03.1-REPORT.md` |
| 28/11 | Mobile menu row | Instagram │ τηλέφωνο κάτω από τα links | `7a38663` |
| 28/11 | Μετά το Stage 04 | Burger bug μετά από κύλιση (fix), χρώμα 2ης παραγράφου φιλοσοφίας, «Soma Retreat Lab» στο footer, πραγματικό τηλέφωνο | βλ. `STAGE-04-REPORT.md` §8 |
| 28/11 | v3.0 Stage 05.2 | Ταξίδια: The Soma Way, The World of Soma (χάρτης Natural Earth), Before We Go · κοινή typography scale · Client Preview Mode για το demo | `STAGE-05.2-REPORT.md` |
| 28/11 | v3.0 Stage 05.1 | Editorial Travel Library (grid 4:5, 9/σελίδα, crawlable pagination, φίλτρο έτους) + Motion Quality Pass σε όλη τη σελίδα Ταξίδια + reduced motion ανά interaction | `STAGE-05.2-REPORT.md` | Εμπλουτισμός Ταξιδιών, typography consistency, interactive map, Client Preview Mode (και πώς απενεργοποιείται) |
| `STAGE-05.1-REPORT.md` |
| 28/11 | v3.0 Stage 05 | Σελίδα «Ταξίδια» (Beyond the Destination) + επίσημο κείμενο Τενερίφης στην αρχική | `STAGE-05-REPORT.md` |
| 28/11 | v3.0 Stage 04 | Homepage lock, design system (19 ενότητες), QA σε 15 viewports, σενάρια A–G, a11y, performance, noindex | `2adaed6` + checkpoint 2 · `STAGE-04-REPORT.md` |

**Σύνοψη των εκδόσεων:**
- **v1.0 / v1.1:** απορρίφθηκαν από τον Μιχάλη. Αιτίες: δεν κλιμακωνόταν σε πολλά retreats, το logo δεν ήταν ίδιο με το original, υπήρχαν απότομες αλλαγές χρωμάτων, hover εικόνες πάνω σε κείμενο και 3D σφαίρα χωρίς λόγο.
- **v2.0:** εγκεκριμένη κατεύθυνση «Ημερολόγιο». Στη συνέχεια αντικαταστάθηκε από το νέο creative brief της v3.0.
- **v3.0:** νέα art direction («The Art of Feeling Alive»), που υλοποιείται σε stages. Κάθε stage σταματά για έγκριση.

Αναλυτικά: `DECISION-LOG.md`, `STAGE-01-REPORT.md`, `STAGE-02-REPORT.md`. Το ιστορικό της v1/v2 προέρχεται από την παλαιότερη αναφορά του project (§9).

---

## 3. Κατάσταση ανά ενότητα της αρχικής

| Σειρά | Ενότητα | Stage | Κατάσταση |
| --- | --- | --- | --- |
| 1 | Header + Asymmetric Split Hero + Expanding Frame + Travelling Line CTA | 01 | Εγκεκριμένο |
| 2 | Destination Takeover | 02 / 02.1 | Εγκεκριμένο |
| 3 | More Than a Journey | 02 / 02.1 | Εγκεκριμένο |
| 4 | Living Canvas · Cinematic Chapters | 02 / 02.1 | Εγκεκριμένο |
| 5 | The Travel Collection | 03 / 03.1 | Εγκεκριμένο · Stage 04: QA |
| 6 | Human Portraits | 03 / 03.1 | Εγκεκριμένο (placeholders πορτρέτων) · Pending client content |
| 7 | The Memory Wall | 03 / 03.1 | Εγκεκριμένο · Stage 04: QA |
| 8 | A Personal Invitation | 03 / 03.1 | Εγκεκριμένο · Stage 04: QA |
| 9 | Footer · The Final Signature (όλες οι σελίδες) | 03 / 03.1 | Εγκεκριμένο · placeholders τηλεφώνου και email |

**Stage 04:** όλη η αρχική κλειδώθηκε και ελέγχθηκε (`HOMEPAGE-QA-REPORT.md`). Θεωρείται **οριστικά εγκεκριμένη μόνο** μετά την τελική αξιολόγηση του Μιχάλη σε desktop και σε πραγματικό κινητό.

Οι εσωτερικές σελίδες (`/retreats/`, `/retreats/<slug>/`, `/omada/`, `/praktika/`, `/epikoinonia/`, νομικά, 404) έχουν το header v3 και την τυπογραφία/παλέτα v3, αλλά διάταξη v2. **Δεν είναι ολοκληρωμένες.** Εξαίρεση: η σελίδα **Ταξίδια** (`/retreats/`) επανασχεδιάστηκε στο Stage 05 και αναμένει αξιολόγηση. Θα επανασχεδιαστούν σε επόμενα stages, με βάση το `DESIGN-SYSTEM.md` §19. Πραγματική κατάσταση ανά σελίδα: `HOMEPAGE-QA-REPORT.md` §10.

---

## 4. Τεχνική αρχιτεκτονική

```
build.mjs                         static build χωρίς dependencies (partials + JSON → public/)
netlify.toml                      build: node build.mjs · publish: public/
src/
  data/site.json                  ρυθμίσεις, μενού, κείμενα αρχικής          → Customizer / meta σελίδας
  data/retreats.json              retreats, cover, δραστηριότητες, FAQ      → CPT "retreat" + post meta
  partials/header.html            → header.php
  partials/footer.html            → footer.php
  templates/*.html                → front-page.php, archive-retreat.php, single-retreat.php, page-*.php, 404.php
  template-parts/front/hero.html          (Stage 01)
  template-parts/front/destination.html   (Stage 02)
  template-parts/front/philosophy.html    (Stage 02)
  template-parts/front/experience.html    (Stage 02)
  template-parts/front/travel-collection.html, people.html, moments.html, invitation.html  (Stage 03)
  template-parts/global/soma-link.html, travelling-line.html  (Travelling Line CTA)
tests/scenarios.mjs               QA fixtures A–G → tests/.out/ (gitignored, ΔΕΝ δημοσιεύεται)
public/
  assets/css/main.css             legacy (v2) styles, tokens remapped στο v3
  assets/css/v3.css               v3 design system και ενότητες
  assets/js/hero.js               hero film, entrance, Expanding Frame
  assets/js/front-sections.js     Stage 02 motion, ambient video, Living Canvas
  assets/js/main.js               legacy behaviours (μενού, φόρμες, gallery κ.λπ.)
  assets/fonts/                   GFS Didot (reg+italic), Manrope (variable), OFL
  assets/img/soma-logo.svg        το logo του πελάτη, αυτούσιο
  assets/media/                   βελτιστοποιημένα media + manifest.json
tools/                            optimize-media.cjs, make-hero-film.cjs, make-ambient-loop.cjs
docs/                             τεκμηρίωση (ΔΕΝ δημοσιεύεται)
```

**Βιβλιοθήκες:**
- GSAP 3.12.5 + ScrollTrigger, από το cdnjs.
- Τίποτα άλλο. Το Lenis αφαιρέθηκε στο Stage 01. Three.js υπήρχε μόνο στη v1.

**Εργαλεία build/media:**
- Node, sharp, ffmpeg-static. Χρησιμοποιούνται μόνο τοπικά για τα media και δεν είναι dependency του site.

**Μετατροπή σε WordPress:** κάθε template γίνεται το αντίστοιχο `.php`, τα `{{#each}}` γίνονται loops, τα πεδία των JSON γίνονται post meta / options, και η φόρμα επικοινωνίας χρησιμοποιεί `wp_mail` χωρίς plugin.

---

## 5. Τεκμηρίωση και δημοσίευση
- Ο φάκελος `docs/` βρίσκεται στη ρίζα του repo. Το Netlify δημοσιεύει **μόνο** το `public/` (`netlify.toml`), άρα η τεκμηρίωση δεν είναι προσβάσιμη στο δημόσιο site.
- Τα original media (`images/`, `videos/`, `text/`, `images-generic/`) είναι gitignored και δεν τροποποιούνται ποτέ.

---

## 6. Ανοιχτά θέματα

### Αποφάσεις
- [x] Έγκριση του Stage 02 (28/11).
- [x] Έγκριση του Stage 02.1 (28/11).
- [x] Review του Stage 03 (desktop εγκρίθηκε με διορθώσεις, mobile απορρίφθηκε).
- [x] Έγκριση του Stage 03.1 και του mobile menu row (28/11).
- [ ] **Τελική αξιολόγηση της αρχικής (Stage 04) σε desktop και πραγματικό κινητό.**
- [ ] Έγκριση για το download του WebKit (Safari QA), P-006.
- [ ] Hero video ως LCP στο desktop (P-011), legacy CSS (P-005).
- [ ] **Τιμή Μαρόκου:** «800 € + αεροπορικά» ή «1.100 € τελική»; Τα posts διαφέρουν.
- [ ] Αν θα μείνουν τα βίντεο οθόνης (7,5 MB + 6,2 MB) μέσα στο repo ή θα μεταφερθούν αλλού.

### Υλικό από τον πελάτη
- [ ] **Πορτρέτα Κωνσταντίνου και Δέσποινας** (σήμερα placeholders στην αρχική).
- [ ] **Πραγματικό brand film:** οριζόντιο, 16:9, 1080p ή 4K, χωρίς κείμενα. Το hero film σήμερα είναι προσωρινό montage από generic φωτογραφίες.
- [ ] **Πραγματικές φωτογραφίες** Τενερίφης, κίνησης, εξερεύνησης και παρέας, για αντικατάσταση των generic (`ASSET-INVENTORY.md`).
- [ ] **Άδειες χρήσης** για κάθε generic φωτογραφία που θα μείνει, και για τη φωτογραφία του Nikos Tsiak.
- [x] Τηλέφωνο **+30 697 462 2417** (28/11), `tel:` link σε footer και mobile menu.
- [ ] Email και WhatsApp. Το email είναι placeholder ως απλό κείμενο, χωρίς `mailto:`. Το Instagram έχει μπει.
- [ ] Πλήρης λίστα: **`CLIENT-ASSETS-REQUIREMENTS.md`**.
- [ ] Τενερίφη: τιμή, πρόγραμμα, τι περιλαμβάνεται.
- [ ] Η ομάδα: κείμενα και φωτογραφίες.
- [ ] Όροι συμμετοχής, πολιτική ακυρώσεων και στοιχεία επιχείρησης για τα νομικά.
- [ ] Domain και hosting για το WordPress.

### Τεχνικά
- [ ] Έλεγχος σε Safari/WebKit και Firefox. Ως τώρα έχει γίνει μόνο Chromium. Ο WebKit της Playwright δεν είναι εγκατεστημένος και το download θέλει έγκριση (P-006).
- [ ] Έλεγχος σε πραγματικές συσκευές iOS/Android.
- [ ] Έλεγχος με screen reader (NVDA / VoiceOver).
- [ ] Lighthouse / PageSpeed Insights στο live URL (δεν έχει μετρηθεί).
- [x] Legacy προειδοποιήσεις GSAP στο `main.js`: καθαρίστηκαν στο Stage 04 (0 warnings).
- [ ] **Στο launch:** αφαίρεση `noindex` (`site.json → prototype: false` + block `X-Robots-Tag` στο `netlify.toml`), canonical / `site.url` στο τελικό domain, sitemap, OG εικόνα, favicon PNG (`HOMEPAGE-QA-REPORT.md` §9).
- [ ] WordPress: CPT, meta boxes, enqueue, handler φόρμας.

### Επόμενα stages (προτεινόμενα, όχι εγκεκριμένα)
1. Εσωτερικές σελίδες: αρχείο retreats, σελίδα retreat, Το Soma, Πρακτικά, Επικοινωνία.
2. Μετατροπή σε WordPress theme.

---

## 7. Διαδικασία εργασίας
- Κάθε stage ξεκινά από brief του Μιχάλη και υλοποιείται με το skill «Advanced Web Design & Development», με όλα τα modules: Creative Director → UI/UX → Frontend → QA.
- QA σε πραγματικό browser, στα viewports του brief. Κάθε stage παραδίδεται με screenshots και report.
- Μετά από κάθε stage: commit και push στο `main`, επιβεβαίωση του Netlify deployment, και **σταματάμε για έγκριση**.
- Μετά από κάθε stage ενημερώνονται υποχρεωτικά τα: `PROJECT-REPORT.md`, `DECISION-LOG.md`, `STAGE-XX-REPORT.md`, `ASSET-INVENTORY.md`. Τα `DESIGN-SYSTEM.md` και `CREATIVE-DIRECTION.md` ενημερώνονται όταν αλλάζει κάτι στο σύστημα ή στην κατεύθυνση.
- Δεν γίνεται force push ούτε σβήνεται ιστορικό Git.

---

## 8. Ευρετήριο τεκμηρίωσης

| Αρχείο | Περιεχόμενο |
| --- | --- |
| `PROJECT-REPORT.md` | Αυτό το έγγραφο: σύνοψη, κατάσταση, αρχιτεκτονική, ανοιχτά |
| `CREATIVE-DIRECTION.md` | Concept, αρχές, mood, typography/imagery/motion direction, ρυθμός σελίδας |
| `DESIGN-SYSTEM.md` | **Κλειδωμένο design system** (19 ενότητες): tokens, μετρημένη τυπογραφία, spacing, grid, components, Soma Motion Language, κανόνες εσωτερικών σελίδων |
| `DECISION-LOG.md` | Αποφάσεις, εναλλακτικές, απορρίψεις, κατάσταση κάθε απόφασης |
| `STAGE-01-REPORT.md` | Header & hero |
| `STAGE-02-REPORT.md` | Destination, Philosophy & Cinematic Chapters (+ 02.1) |
| `STAGE-03-REPORT.md` | Journeys, People & Memories + footer |
| `STAGE-03.1-REPORT.md` | Desktop refinements και mobile rebuild |
| `STAGE-04-REPORT.md` | Homepage lock, design system, διορθώσεις Stage 04 |
| `STAGE-05-REPORT.md` | Σελίδα Ταξίδια: concept, layouts, Editorial Shift, data architecture, σενάρια, QA |
| `STAGE-05.1-REPORT.md` | Editorial Travel Library, pagination, φίλτρο έτους, Motion Quality Pass, reduced motion, Motion QA με μετρήσεις και recordings |
| `HOMEPAGE-QA-REPORT.md` | Πλήρες QA της αρχικής: visual, responsive, motion, σενάρια A–G, a11y, performance, SEO, αρχιτεκτονική |
| `CLIENT-ASSETS-REQUIREMENTS.md` | Τι χρειάζεται από τον πελάτη πριν από το launch (assets, κείμενα, δικαιώματα, αναλογίες) |
| `MOBILE-AUDIT-REPORT.md` | Mobile audit: προβλήματα, αιτίες, μετρήσεις πριν και μετά |
| `ASSET-INVENTORY.md` | Όλα τα media, προέλευση, χρήση, τι πρέπει να αντικατασταθεί |
| `screenshots/stage-01/`, `stage-02/`, `stage-02.1/`, `stage-03/`, `stage-03.1/`, `stage-04/`, `stage-05/`, `stage-05.1/` (+ recordings) | Screenshots και recordings ανά stage |
| `archive/` | Οι αρχικές αναφορές του Stage 01 και η αναφορά της v2.0, όπως παραδόθηκαν τότε |

---

## 9. Πηγές αυτής της τεκμηρίωσης
- **Η παλαιότερη αναφορά project** (`archive/project-report-v2.md`, η αναφορά της v2.0 που ήταν μόνο τοπική). Το περιεχόμενό της για τη v1/v2 ενσωματώθηκε εδώ και στο `DECISION-LOG.md`.
- **Το ιστορικό του Git** (commit messages και αλλαγές αρχείων).
- **Τα briefs και τα σχόλια του Μιχάλη** στις συνομιλίες του project.
- **Οι αναφορές που παραδόθηκαν σε κάθε στάδιο** (`archive/`).
- **Τα πραγματικά αποτελέσματα QA**, όπως καταγράφηκαν τότε.

Όπου κάτι δεν ελέγχθηκε, το γράφουμε ρητά.

## 10. Client Preview Mode (ενεργό από 28/11)
Για το demo στον Κωνσταντίνο μόνο η αρχική και τα Ταξίδια είναι πλοηγήσιμα. Όλα τα links φαίνονται, αλλά όσα οδηγούν σε μη έτοιμες σελίδες είναι ανενεργά (`site.json → preview`). **Απενεργοποίηση:** `"enabled": false` → `node build.mjs` → push. Λεπτομέρειες: `STAGE-05.2-REPORT.md` §6.
