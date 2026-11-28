# Mobile Audit Report · Stage 03.1 (+ Stage 04 re-audit)

*28/11/2026 · αρχική σελίδα · πριν και μετά το mobile rebuild*

## 0. Αφορμή
Ο Μιχάλης έλεγξε την αρχική (μετά το Stage 03) σε πραγματικό κινητό και **απέρριψε τη mobile έκδοση**. Τα προβλήματα που ανέφερε:
- έλλειψη συνοχής και σπασμένο styling,
- κείμενα πολύ κοντά στις άκρες της οθόνης,
- sections κολλημένα μεταξύ τους, χωρίς visual rhythm,
- ανεπιθύμητα γραφιστικά στοιχεία,
- απρόσεκτη τυπογραφική ιεραρχία,
- συμβατικό mobile navigation,
- απώλεια του brand character.

## 1. Πώς έγινε ο έλεγχος
- **Εργαλείο:** Chrome (Chromium, headless) μέσω Playwright-core, με mobile emulation (`isMobile`, `hasTouch`, deviceScaleFactor 1).
- **Viewports:** 320×568, 360×640, 375×667, 390×844, 393×852, 412×915, 430×932, 768×1024, 1024×768.
- **Ανά viewport:**
  - full-page screenshot και screenshot του ανοιχτού menu,
  - πλήρης κύλιση της σελίδας (ώστε να εκτελεστούν τα reveals),
  - μετρήσεις στο rendered DOM (§2),
  - οπτική επιθεώρηση των screenshots.
- **Χωρίς global clip:** για να φανούν πραγματικές υπερχειλίσεις, οι μετρήσεις έγιναν με απενεργοποιημένο το global `overflow-x: clip` του `body`.

### Τι **δεν** ελέγχθηκε
- **Όχι WebKit/Safari:** στο μηχάνημα δεν υπάρχει εγκατεστημένος ο WebKit browser της Playwright.
- **Όχι πραγματικά κινητά:** iPhone ή Android.
- Το Chromium emulation **δεν ισοδυναμεί** με έλεγχο σε πραγματικό κινητό. Γι' αυτό η τελική αξιολόγηση ανήκει στον Μιχάλη, σε πραγματική συσκευή.

## 2. Μετρήσεις (πριν)
| Έλεγχος | Αποτέλεσμα στα 390×844 (ίδιο σε όλα τα κινητά πλάτη) |
| --- | --- |
| Κείμενα πιο κοντά από 20px στην άκρη | **Hero:** eyebrow, H1, κείμενο, CTA στα **16px**. **Living Canvas:** supporting text και meta στα **16px** αριστερά και δεξιά. **Header:** toggle στα 16px |
| Στοιχεία πλατύτερα από το viewport (χωρίς clip) | Κανένα |
| Κενά ανάμεσα σε sections | Μόνο τα εσωτερικά paddings των sections, με τιμές της desktop κλίμακας: 36 / 96 / 96 / 128 / 128 / 128px. Ο ρυθμός ήταν άνισος |
| Inline GSAP transforms μετά την κύλιση | Μόνο ουδέτερα (`translate(0,0)`) από τα reveals. Κανένα κολλημένο clip-path ή mask |
| Console errors | Κανένα |

## 3. Πραγματικές αιτίες
1. **Ένα token για δύο ρόλους.**
   - Το `--edge` (16px στο mobile) είχε σχεδιαστεί ως περίμετρος των media (header, frame του hero).
   - Χρησιμοποιήθηκε όμως και ως **text gutter** στο hero, στο canvas, στο mobile menu και στο header. Γι' αυτό τα κείμενα ακουμπούσαν σχεδόν στις άκρες.
2. **Desktop spacing στο mobile.** Τα sections έπαιρναν `--space-6…8` (64–128px) και `--margin` 20px.
   - Δεν υπήρχε mobile section rhythm.
   - Αποτέλεσμα: μεγάλα άδεια διαστήματα σε κάποια σημεία και σφιχτά σε άλλα (π.χ. hero → προορισμός 36px, canvas → collection 128px).
3. **Desktop type scale στο mobile.** Η κλίμακα (H2 32px+, H1 34–44px) δεν είχε σχεδιαστεί για μικρές οθόνες:
   - στη Μ. Πρόσκληση ο τίτλος ήταν H1 στα 38px, σε 4 γραμμές,
   - στο canvas υπήρχε μοτίβο εικόνα → τίτλος → κείμενο → εικόνα, με το κείμενο έξω από τα frames.
4. **Υπολείμματα v1/v2 στο mobile:**
   - πράσινο fullscreen menu με κείμενο «Μενού» και κλασικό hamburger,
   - email placeholder ως `mailto:` μέσα στο menu,
   - η κινούμενη γραμμή του scroll cue στο hero,
   - διακεκομμένα πλαίσια στα placeholders των πορτρέτων.

   Αυτά είναι τα «ανεπιθύμητα γραφιστικά».
5. **Global `overflow-x: clip` στο `body`** (από τη v1). Έκρυβε πιθανές υπερχειλίσεις αντί να τις διορθώνει.
   - Δεν μετρήθηκε τέτοια υπερχείλιση, αλλά ο κανόνας αφαιρέθηκε.
   - Σημείωση για παλιότερο Safari (εκτίμηση, δεν ελέγχθηκε): το `clip` δεν υποστηρίζεται, οπότε μπορεί να συμπεριφερθεί διαφορετικά από το Chromium.
6. **Συνθέσεις του desktop που απλώς στοιβάζονταν:**
   - στη Travel Collection οι μετατοπίσεις του desktop (96/32px) έδιναν σκαλοπάτια στη σειρά του mobile,
   - το parallax των frames της φιλοσοφίας μετακινούσε στο mobile το επικαλυπτόμενο frame ως 48px προς το κείμενο.
7. **Πιθανή επιπλέον αιτία (εκτίμηση, δεν επαληθεύτηκε):** αν η συσκευή είναι iPhone με iOS κάτω από 16.2, το `color-mix()` δεν υποστηρίζεται. Χρώματα όπως οι γραμμές του footer και το placeholder θα έλειπαν. Στο νέο footer και στο mobile block οι τιμές γράφτηκαν σε `rgb()`.

## 4. Διορθώσεις (σύνοψη)
Αναλυτικά: `STAGE-03.1-REPORT.md` §3.
- Νέα tokens μόνο για < 1024px:
  - `--gutter-page`: 20–24px στα κινητά, 40px στο tablet.
  - `--section-y`: 52–64px, 80px στο tablet.
  - Mobile κλίμακα H1 / H2 / H3 / lead.
- Ξεχωριστή mobile σύνθεση για κάθε section και νέο header/menu. Το desktop (≥ 1024px) έμεινε ανέγγιχτο.

## 5. Μετρήσεις (μετά)
Ίδια μέθοδος με το §1. Χωρίς το global clip, με πλήρη κύλιση και μετρήσεις στο DOM.

| Viewport | Page width = viewport | Κείμενα < 20px από την άκρη | Στοιχεία εκτός viewport | Console errors |
| --- | --- | --- | --- | --- |
| 320×568 | ναι (320) | 0 | 0 | 0 |
| 360×640 | ναι (360) | 0 | 0 | 0 |
| 375×667 | ναι (375) | 0 | 0 | 0 |
| 390×844 | ναι (390) | 0 | 0 | 0 |
| 393×852 | ναι (393) | 0 | 0 | 0 |
| 412×915 | ναι (412) | 0 | 0 | 0 |
| 430×932 | ναι (430) | 0 | 0 | 0 |
| 768×1024 | ναι (768) | 0 | 0 | 0 |
| 1024×768 | ναι (1024) | — * | — * | 0 |

\* Στα 1024 ισχύει το desktop. Ο έλεγχος μετρά μετά την πλήρη κύλιση. Εκεί το κείμενο του hero έχει ήδη μετακινηθεί αριστερά, γιατί το Expanding Frame έχει τελειώσει, όπως έχει σχεδιαστεί. Δεν είναι πρόβλημα του layout.

**Interaction (390×844 και 844×390):**
- **Menu:**
  - `aria-expanded` / `aria-label` σωστά. Φόντο Linen (245, 243, 236). Scroll lock σε html και body.
  - Το focus πάει στο πρώτο link. Ο κύκλος του Tab: links → Instagram → «Κλείσιμο μενού» → links.
  - Το Escape κλείνει, επιστρέφει το focus στο toggle και ξεκλειδώνει το scroll.
  - Σε αλλαγή σε 1440px το menu κλείνει.
- **Επιστροφή σε 390px:** 0 pin spacers, χωρίς `.is-pinned`, page width 390.
- **Βίντεο Memory Wall:**
  - Παίζει όταν είναι ορατό.
  - Η χειροκίνητη παύση διατηρείται μετά από κύλιση έξω και πίσω.
- **Swipe:** scroll μέσα στο container (0 → 286px). Το page width μένει 390. Snap `x mandatory`.
- **Landscape 844×390:** χωρίς overflow, hero frame 844×250.

## 6. Before / after screenshots
- **Πριν:** `docs/screenshots/stage-03.1/before/` (full page και menu, 9 viewports).
- **Μετά:** `docs/screenshots/stage-03.1/after/` (full page, menu, κάθε section ανά viewport).

---

## 7. Stage 04 re-audit (28/11)
Στόχος ήταν η **προστασία** της εγκεκριμένης mobile εμπειρίας. Ίδια μέθοδος με τα §1 / §5 (Chrome, mobile emulation, πλήρης κύλιση, DOM μετρήσεις), συν πραγματική οπτική επιθεώρηση των screenshots.

| Viewport | Page width = viewport | Κείμενα < 20px από την άκρη | Κατάσταση |
| --- | --- | --- | --- |
| 320×568 · 360×640 · 375×667 · 390×844 · 393×852 · 412×915 · 430×932 | ναι, σε όλα | 0 | Passed |
| 768×1024 · 820×1180 | ναι | 0 | Passed |
| 844×390 (landscape) | ναι (844) | — | Passed: hero frame 844×250, χωρίς overflow |

**Μοναδική οπτική αλλαγή στο mobile (Stage 04):** μόνο το σημείο αλλαγής γραμμής (`text-wrap`, non-breaking « · »). Τίποτα άλλο.
- Eyebrow hero στα 320: «SOMA RETREAT LAB · / WELLNESS RETREATS» αντί για ορφανό «RETREATS».
- Υπότιτλος Τενερίφης: «Ένα καλοκαίρι / μέσα στον χειμώνα.» αντί για ορφανό «χειμώνα.».
- 3ο κεφάλαιο, κείμενο και meta: ισορροπημένες γραμμές, χωρίς γραμμή που αρχίζει με «·».

**Interaction (επανέλεγχος):**
- **Menu:** γρήγορα διαδοχικά taps (1 / 2 / 5 / 7). Η τελική κατάσταση συμφωνεί πάντα: `aria-expanded`, `is-open`, scroll lock, label. Escape: κλείνει και επιστρέφει το focus.
- **Menu contact row:** σε μία γραμμή στα 320–430, 28px κάτω από τα links, 14px, κανένα `tel:`.
- **Breakpoint switch:** desktop → 390 → desktop στην ίδια σελίδα. Στα 390: 0 pin spacers, page width 390. Πίσω στο desktop επανέρχονται 2 pins.
- **Reduced motion (390):** 0 ScrollTriggers, όλα τα κείμενα ορατά, βίντεο σε παύση.
- **Βίντεο, swipe, landscape:** όπως στο §5. Ίδια αποτελέσματα.

**Δεν ελέγχθηκε:**
- πραγματικές συσκευές iOS / Android;
- WebKit / Safari (ο browser δεν είναι εγκατεστημένος, το download θέλει έγκριση: P-006);
- Firefox;
- screen readers.

**Screenshots:** `docs/screenshots/stage-04/reference/` (πριν), `final/` (μετά: sections, full, menu, landscape).
