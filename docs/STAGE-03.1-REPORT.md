# Stage 03.1 Report · Desktop Refinements & Critical Mobile Redesign

*v3.0 · 28/11/2026 · branch `main` · review: https://soma-retreat-lab.netlify.app/*
*Κατάσταση: **Εγκρίθηκε αισθητικά** (desktop και mobile, 28/11). Ακολούθησε μία μικρή προσθήκη στο mobile menu (§9).*

---

## 0. Στόχοι
- **Part A:** τρεις στοχευμένες διορθώσεις στο desktop (άνθρωποι, πρόσκληση, footer). Τα υπόλοιπα εγκεκριμένα desktop sections δεν άλλαξαν.
- **Part B:** η mobile έκδοση **απορρίφθηκε** μετά από έλεγχο σε πραγματικό κινητό. Χρειάστηκαν audit, εύρεση πραγματικών αιτιών και ουσιαστικό mobile art direction και rebuild όλης της αρχικής: header/menu, hero, προορισμός, φιλοσοφία, canvas, collection, πορτρέτα, moments, πρόσκληση, footer.
- **Part C:** πραγματικός οπτικός έλεγχος σε 9 viewports και desktop regression.
- **Part D:** τεκμηρίωση, 3 checkpoint commits, push, επιβεβαίωση του deployment.
- Δεν πειράχτηκαν οι εσωτερικές σελίδες.
- Το skill «Advanced Web Design & Development» ήταν ενεργό σε όλη τη συνεδρία, με όλα τα modules.

## 1. Part A · Desktop refinements
| # | Ζητήθηκε | Υλοποίηση |
| --- | --- | --- |
| A1 | Travel Collection: καμία αλλαγή | Δεν άλλαξε |
| A2 | Το κείμενο των ανθρώπων σε δύο ισορροπημένες γραμμές | Στο desktop: `max-width: 680px` + `text-wrap: balance`, ίδιο font size, χωρίς forced breaks. Στο mobile: `text-wrap: pretty`. Στα 1440: «Μια κοινή αγάπη για την κίνηση, τα ταξίδια και τις / εμπειρίες που φέρνουν τους ανθρώπους πιο κοντά.» |
| A3 | Soma Moments: καμία αλλαγή | Δεν άλλαξε |
| A4 | Πρόσκληση χωρίς γραμμή, τίτλος σε H2 | Αφαιρέθηκε το SVG (markup, CSS, JS). Ο τίτλος είναι πλέον `--fs-h2` (περίπου 57px στα 1440, από περίπου 80) με `text-wrap: balance`. Το section έχει περίπου 610px ύψος στα 1440 |
| A5 | Footer σε 4 στήλες | Brand (logo 52px, «The Art of Feeling Alive.» σε italic 16px, «Ακολουθήστε μας στο Instagram») · Εξερεύνησε (Ταξίδια, Το Soma, Επικοινωνία, Συχνές ερωτήσεις) · Πληροφορίες (Όροι συμμετοχής, Πολιτική απορρήτου) · Επικοινωνία. Λεπτή γραμμή, μετά © με δυναμικό έτος και credit |

**Στοιχεία επικοινωνίας:**
- Το «+30 69X XXX XXXX» και το «hello@example.com» είναι **απλό κείμενο**, όχι tel:/mailto:, και καταγράφονται ως development placeholders.
- Για τον ίδιο λόγο αφαιρέθηκε και το `mailto:` placeholder από το mobile menu.

**Σελίδες του footer:**
- Οι Συχνές ερωτήσεις (`/praktika/`), οι Όροι συμμετοχής και η Πολιτική απορρήτου υπάρχουν ως σελίδες. Δεν υπάρχουν broken links.
- Οι δύο νομικές σελίδες έχουν ακόμη **πρότυπα κείμενα από τη v1**. Χρειάζονται το πραγματικό νομικό περιεχόμενο από τον πελάτη (εκκρεμότητα). Δεν γράφτηκε νέο νομικό περιεχόμενο.

## 2. Part B · Audit
Αναλυτικά στο `MOBILE-AUDIT-REPORT.md`. Οι πραγματικές αιτίες ήταν:
1. **Ένα token για δύο ρόλους.** Το `--edge` των 16px ήταν και text gutter, οπότε τα κείμενα κάθονταν 16px από την άκρη.
2. **Desktop spacing και type scale στο mobile,** χωρίς δικό του ρυθμό.
3. **Υπολείμματα v1/v2:** πράσινο menu, «Μενού» + hamburger, mailto placeholder, γραμμή scroll cue, διακεκομμένα placeholders.
4. **Global `overflow-x: clip`** στο `body`.
5. **Desktop συνθέσεις που απλώς στοιβάζονταν:** μετατοπίσεις στη collection, parallax που μετακινούσε το frame της φιλοσοφίας στο mobile.
6. **Πιθανή επιπλέον αιτία (εκτίμηση):** `color-mix()` σε iOS κάτω από 16.2.

## 3. Part B · Mobile art direction (< 1024px)
Όλο το νέο CSS βρίσκεται στο `v3.css` §18, μέσα σε `max-width` queries. Το desktop (≥ 1024px) δεν επηρεάζεται. Τα responsive tokens είναι στο `DESIGN-SYSTEM.md` §3.1.

| Section | Mobile σύνθεση |
| --- | --- |
| Header | 60px, logo 36px, νέο burger (δύο γραμμές 28/18px, δεξιά, Deep Earth) που γίνεται X σε 400ms |
| Menu | Natural Linen (όχι πράσινο), Didot links 28–36px σε γραμμές 64px, αρίθμηση σε Clay, hairlines, Instagram. Fade και κλιμακωτή είσοδος/έξοδος, scroll lock, focus loop, Escape, κλείσιμο στα ≥ 1024px, safe-area padding, reduced motion |
| Hero | Κείμενο με gutters 20–24px, H1 36–44px με balance. **Full-bleed** frame 4:5 (max 72svh) με τα controls μέσα. Το scroll cue κρύφτηκε. Χωρίς Expanding Frame (desktop-only) |
| Destination | Full-bleed poster (min 132vw, max 600px), crop που δείχνει το Teide, όλα τα λεκτικά μέσα, σκίαση πάνω και κάτω. Η απόκρυψη χωρίς επερχόμενο retreat παραμένει |
| Φιλοσοφία | Φωτογραφία ως τις άκρες, loop 56% που επικαλύπτει κάτω δεξιά με Linen περίγραμμα, κείμενο 16px/1.6. Χωρίς Flow Line. Το parallax των frames μόνο στο desktop |
| Living Canvas | Τρία full-bleed frames σε σειρά film strip (4:5, 1:1, 4:5, κενό 10px). Αριθμός, τίτλος, κείμενο και meta **μέσα** στο frame, με στοίχιση αριστερά / κέντρο / δεξιά. Χωρίς pin, χωρίς spacers |
| Travel Collection | Μία κυρίαρχη κάρτα 78% (4:5) με προεπισκόπηση της επόμενης, scroll snap, controls και progress. Overflow μόνο μέσα στο container |
| Πορτρέτα | Δύο δίπλα-δίπλα με μετατόπιση 48px. Κάτω από 360px διαγώνια διάταξη (74%, αριστερά / δεξιά). Placeholder χωρίς διακεκομμένο πλαίσιο |
| Moments | «Pocket journal»: 2 στήλες, full-width landscapes, ζευγάρια με μετατόπιση, φράση δίπλα στο τετράγωνο, CTA δίπλα στο τελευταίο |
| Πρόσκληση | H2 mobile (28–36px), compact, χωρίς γραμμή |
| Footer | Brand → Εξερεύνησε / Πληροφορίες (2 στήλες) → Επικοινωνία → copyright και credit. Μία στήλη κάτω από 360px |

**Tablet (768–1023px):** gutters 40px, section rhythm 80px, hero frame 16:11, canvas frames 16:11, collection 44%, footer σε 3 στήλες.

## 4. Responsive architecture
- **Tokens** (§18.1): `--gutter-page`, `--section-y`, mobile `--fs-*`, `--margin` = gutter.
- **Χωρίς global clip:** αφαιρέθηκε το `overflow-x: clip` του `body` (`main.css`). Δεν υπάρχει πια global κανόνας που να κρύβει overflow.
- **Χρώματα:** `color-mix()` → `rgb()` (ίδιο αποτέλεσμα, ευρύτερη συμβατότητα).
- **JS:**
  - `main.js`: νέο menu controller.
  - `front-sections.js`: το Living Canvas αρχικοποιείται με `gsap.matchMedia` και conditions (desk / motion), ώστε το parallax της φιλοσοφίας να ξαναϋπολογίζεται σε αλλαγή breakpoint. Αφαιρέθηκε το JS της γραμμής της πρόσκλησης.

## 5. QA
**Επίπεδο επαλήθευσης:** Browser tested σε Chrome (Chromium, headless, Playwright-core) με mobile emulation. Ο οπτικός έλεγχος έγινε πάνω στα full-page screenshots και στα crops κάθε section, σε όλα τα viewports. Μετά τον πρώτο έλεγχο έγιναν οι διορθώσεις της λίστας παρακάτω και ακολούθησε νέος γύρος.

### Mobile (μετρήσεις)
Αναλυτικά στο `MOBILE-AUDIT-REPORT.md` §5.
- Κανένα κείμενο πιο κοντά από 20px στην άκρη σε κανένα από τα 8 mobile/tablet viewports. Πριν, το hero και το canvas είχαν κείμενα στα 16px.
- Καμία υπερχείλιση σελίδας, χωρίς global clip.
- Κανένα console error.

### Οπτικός έλεγχος και διορθώσεις (γύροι)
1. **Γύρος 1 (390):**
   - Ο τίτλος «Κινήσου.» στοιχιζόταν δεξιά, γιατί έμενε ενεργό το `align-self: end` του desktop grid. Διορθώθηκε.
   - Ο τίτλος της πρόσκλησης έπεφτε σε 4 γραμμές. Ο χώρος του μεγάλωσε σε 17ch.
2. **Γύρος 2 (320 / 360):**
   - Στο footer τα links έσπαγαν σε δύο γραμμές, οπότε κάτω από 360px έγινε μία στήλη.
   - Το CTA των moments έσπαγε σε 3 γραμμές, οπότε μίκρυνε το μέγεθός του κάτω από 360px.
   - Τα placeholders των πορτρέτων μόλις διακρίνονταν. Προστέθηκε ένα πολύ λεπτό πλαίσιο, όχι διακεκομμένο.
3. **Γύρος 3 (όλα τα viewports + tablet + menu):** χωρίς νέα ευρήματα.

### Interaction
- **Menu:** aria, focus loop, Escape, scroll lock, κλείσιμο σε resize.
- **Βίντεο:** play μόνο όταν είναι ορατό, χειροκίνητη παύση.
- **Swipe** μέσα στο container.
- **Landscape.**
- **Responsive cleanup:** 390 → 1440 → 390, 0 pin spacers στο mobile.
- **Reduced motion:** το mobile block έχει δικό του reduced-motion κανόνα για burger και menu. Οι υπόλοιπες κινήσεις είχαν ελεγχθεί σε reduced motion στο Stage 03 (0 ScrollTriggers).

### Desktop regression (pixel diff με τα reference screenshots του Part A)
| Viewport | Sections με διαφορά | Αιτία |
| --- | --- | --- |
| 1920, 1440, 1366, 1280 | Hero (καρέ του film), φιλοσοφία και Memory Wall (≤ 1.7% pixels) | Διαφορετικό καρέ στα βίντεο που παίζουν (film, loop) |
| Όλα τα υπόλοιπα (destination, 3 κεφάλαια, 2 μεταβάσεις, collection, people, invitation, footer) | **0.00** | — |

Δεν εμφανίστηκε regression στο εγκεκριμένο desktop.

### Δεν ελέγχθηκαν
- **Safari/WebKit:** δεν υπάρχει εγκατεστημένος ο WebKit browser της Playwright.
- **Firefox.**
- **Πραγματικά iPhone / Android.** Το Chromium mobile emulation **δεν** ισοδυναμεί με έλεγχο σε πραγματικό κινητό.
- **Screen reader.**
- **Lighthouse.**

## 6. Εκκρεμότητες
- **Έλεγχος σε πραγματικό κινητό από τον Μιχάλη.** Είναι προϋπόθεση έγκρισης.
- **Safari/WebKit και Firefox:** δεν ελέγχθηκαν. Ο WebKit browser της Playwright δεν είναι εγκατεστημένος. Μπορεί να εγκατασταθεί (download) με έγκριση.
- **Στοιχεία επικοινωνίας:** πραγματικό τηλέφωνο και email (σήμερα placeholders).
- **Νομικά:** κείμενα για Όρους συμμετοχής και Πολιτική απορρήτου (σήμερα πρότυπα από τη v1).
- **Πορτρέτα:** Κωνσταντίνου και Δέσποινας.

## 7. Screenshots
`docs/screenshots/stage-03.1/`:
- **`before/`:** full page και menu πριν από το rebuild (μετά το Part A), σε 9 viewports.
- **`after/`:** full page και menu μετά το rebuild, σε 9 viewports, και `844x390-landscape-top.jpg`.
- **`after/sections/`:** κάθε section (header, hero, destination, philosophy, canvas, collection, people, moments, invitation, footer) ανά viewport.
- **`desktop/`:** desktop μετά το Stage 03.1 στα 1920, 1440, 1366 και 1280, για όλα τα sections, τα κεφάλαια και τις μεταβάσεις.

## 8. Git commits
- `4f0c6b1`: checkpoint 1, desktop refinements.
- `4d38cb0`: checkpoint 2, mobile rebuild.
- Checkpoint 3, visual QA, τελικές διορθώσεις και τεκμηρίωση: βλ. `git log` («Stage 03.1 checkpoint 3»).

## 9. Τελική προσθήκη στο mobile menu (28/11)
**Ζητήθηκε:** μόνο μία οριζόντια σειρά κάτω από τα links του menu, με «Instagram» και «+30 69X XXX XXXX». Τίποτα άλλο δεν άλλαξε, ούτε στο desktop ούτε σε άλλα mobile sections.

**Υλοποίηση:**
- **Θέση:** σειρά 28px κάτω από τα links. Το menu δεν σπρώχνει πια το περιεχόμενο του κάτω μέρους στο τέλος της οθόνης.
- **Instagram** αριστερά, με λεπτό outline icon 17px. Είναι link προς το επίσημο προφίλ `https://www.instagram.com/soma.retreatlab/` και ανοίγει σε νέα καρτέλα.
- **Τηλέφωνο** δεξιά, με λεπτό outline icon. Είναι **απλό κείμενο** (`site.json → footer.phone`), χωρίς `tel:`, μέχρι να έρθει ο πραγματικός αριθμός.
- **Διαχωριστικό:** κάθετη γραμμή 1px × 16px (Deep Earth 32%).
- **Τυπογραφία:** Manrope 14px / 500, Deep Earth, touch target 44px, χωρίς φόντο ή badges.
- **Κίνηση:** η σειρά εμφανίζεται με fade μετά τα links. Με reduced motion εμφανίζεται αμέσως. Το burger, το Linen φόντο και τα transitions δεν άλλαξαν.

**Διόρθωση στην πορεία:** ένας παλιός κανόνας του Stage 01 (`.nav-overlay__foot a`) έβαφε το Instagram σε Linen, ενώ το φόντο είναι Linen, άρα δεν φαινόταν. Ο κανόνας παρακάμφθηκε μέσα στο mobile block.

**QA** (Chromium, mobile emulation, 320 / 360 / 390 / 430):
- Η σειρά χωρά σε μία γραμμή σε όλα τα πλάτη (στα 320: 20 → 300px). Page width = viewport, χωρίς overflow.
- Απόσταση από τα links 28px. Font 14px.
- Κανένα `tel:` link και κανένα console error.
- **Screenshots:** `docs/screenshots/stage-03.1/menu-final/`.

**Git:** βλ. το commit «Mobile menu: Instagram and phone row».
