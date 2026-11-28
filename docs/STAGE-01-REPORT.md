# Stage 01 Report · Design system, header & cinematic hero

*v3.0 · 28/11/2026 · Κατάσταση: **Εγκεκριμένο** (ο Μιχάλης το επιβεβαίωσε στο brief του Stage 02)*
*Η καταγραφή είναι αναδρομική. Βασίζεται στις αναφορές που παραδόθηκαν τότε (`archive/`), στο ιστορικό Git και στα briefs.*

---

## 1. Στόχοι
- **Creative reset:** νέο concept «The Art of Feeling Alive» (Cinematic Experiential Travel + Organic Editorial Design).
- **Design system:** παλέτα, τυπογραφία, grid, spacing και motion tokens.
- **Header και hero** της αρχικής. Τίποτα άλλο. Οι ενότητες της v2 μένουν προσωρινά κάτω από το hero.
- **Self-hosted γραματοσειρές,** με έλεγχο των ελληνικών.
- **Asset audit:** καταγραφή του υλικού και χρήση των generic φωτογραφιών μόνο ως προσωρινών.
- **Διαδικασία:** δουλειά σε ξεχωριστό branch (`v3`), χωρίς αντικατάσταση του `main` χωρίς έγκριση, και στάση στο τέλος για review.

## 2. Εξέλιξη: τέσσερις γύροι

| Γύρος | Τι ζήτησε ο Μιχάλης | Τι υλοποιήθηκε | Commit |
| --- | --- | --- | --- |
| 1. First pass | Brief v3 Stage 01 | Design system, header 92px (hide-on-scroll, κουμπί «Επικοινωνία →»), editorial hero στοιχισμένο αριστερά με cinematic frame από κάτω, Expanding Frame χωρίς pin | `8dafba9` |
| 2. Overlay controls | Controls μέσα στο frame, λευκά, inset 20–24px, χωρίς μπάρα. Header + hero σε 100svh | Caption, scroll cue και pause/play μέσα στο frame, που ακολουθούν τις άκρες του clip | `76ebb9e` |
| 3. Split hero | Compact header 64px, logo ≤44px, asymmetric split 35/65 video first, QA σε 8 viewports | Νέο masthead και split hero, «Enter the Experience» με σύντομο pin στο desktop, ξεχωριστή σύνθεση στο mobile | `340713f` |
| 4. Final art direction | Ενιαίο κεντραρισμένο wrapper κειμένου, Editorial Arrow CTA, header logo │ Ταξίδια · Το Soma · Επικοινωνία │ Instagram, hover μόνο με χρώμα, πάντα sticky. Μετά merge στο main | Όλα τα παραπάνω. Merge του `v3` στο `main` (fast-forward), διαγραφή του branch `v3` | `1350aec` |
| 4a. CTA | Αντικατάσταση του κυκλικού CTA με editorial text link | `.editorial-link` (υπογράμμιση που μεγαλώνει με το βέλος) | `e6a8f94` |
| 4b. CTA (τελικό) | Spec «The Travelling Line», «μην αλλάξεις τίποτα άλλο» | `.soma-link` | `29ad16f` |

## 3. Δημιουργικές και σχεδιαστικές αποφάσεις (με αιτιολόγηση)

Πλήρης λίστα με εναλλακτικές και κατάσταση: `DECISION-LOG.md` (D-010…D-042).

- **Asymmetric split 35/65, video first:**
  - Η πρώτη οθόνη πρέπει να είναι εμπειρία και όχι τίτλος με εικόνα από κάτω.
  - Το 65% δίνει στο film κυρίαρχη θέση, χωρίς να χάνεται η τυπογραφία.
- **Expanding Frame:**
  - Η signature κίνηση του site.
  - Το frame ανοίγει πάνω σε όλη την οθόνη, κάτω από το header, και το κείμενο υποχωρεί.
  - Κίνηση που «ανοίγει χώρο», σύμφωνα με τις αρχές του concept.
- **Header 64px, πάντα ορατό:**
  - Λιγότερος θόρυβος από το 92px + hide-on-scroll.
  - Σταθερό σημείο αναφοράς για τις κινηματογραφικές ενότητες.
- **Hover στο nav μόνο με χρώμα:** χωρίς layout shift και χωρίς δεύτερο οπτικό μοτίβο δίπλα στο CTA.
- **The Travelling Line:**
  - Το CTA μεταφέρει τη μεταφορά του ταξιδιού: μια γραμμή που κινείται.
  - Pure CSS, χωρίς να αλλάζει το label.
- **Προσωρινό brand film:**
  - Τα αυθεντικά βίντεο είναι κάθετα 9:16, 720p και έχουν κείμενα Instagram.
  - Ένα crop 16:9 από 720×1280 θα ήταν μόλις 720×405 και θα φαινόταν θολό στα 1440px.
  - Γι' αυτό φτιάχτηκε montage 17″ από 8 generic φωτογραφίες, με αργό zoom και cross-dissolve.
- **GFS Didot + Manrope:**
  - Ελληνικά ισάξιας ποιότητας με τα λατινικά.
  - Πραγματικό italic στη Didot (από CTAN).

## 4. Αλλαγές που πραγματοποιήθηκαν

**Νέα αρχεία:**
- `public/assets/css/v3.css`: design system, header, hero.
- `public/assets/js/hero.js`: film, entrance, Expanding Frame.
- `public/assets/fonts/*`: GFS Didot ×2, Manrope ×3, άδεια OFL.
- `public/assets/media/hero-film-*`: montage, posters, `hero-film.json`.
- `tools/make-hero-film.cjs`
- `src/template-parts/global/soma-link.html`

**Αλλαγμένα αρχεία:**
- `src/partials/header.html`: masthead, μενού κινητού, self-hosted fonts.
- `src/partials/footer.html`: link «Συχνές ερωτήσεις» στο `/praktika/`, φόρτωση `hero.js` μόνο στην αρχική, αφαίρεση Lenis.
- `src/template-parts/front/hero.html`
- `src/data/site.json`: κείμενα του hero, πλοήγηση, Instagram.
- `build.mjs`: `heroFilm` στο context.
- `main.js`: header χωρίς hide-on-scroll.

**Αφαιρέθηκαν:**
- Lenis, η γραμμή διαδρομής της v2, το film grain.
- Τα CTA components `.arrow-cta` και `.editorial-link`.

**Εσωτερικές σελίδες:** πήραν μόνο το νέο header και μια διόρθωση απόστασης, επειδή το header είναι πλέον sticky.

## 5. Τεχνικές και βιβλιοθήκες
- **GSAP 3.12.5 + ScrollTrigger** (cdnjs): entrance timeline, pin του Expanding Frame, `gsap.matchMedia()` για desktop/mobile.
- **CSS:**
  - custom properties για το clip του frame (`--open`, `--reveal` → `--ci-t/r/b/l`)
  - `clip-path: inset()`, `clamp()` για fluid τύπους, `svh` units
  - `color-mix()` στην on-dark παραλλαγή
- **Media pipeline:** sharp (AVIF/WebP, LQIP), ffmpeg-static (montage H.264, faststart).
- **Έλεγχος γραμματοσειρών:** fontkit και subset-font (Latin + Greek).

## 6. Animations και micro-interactions
- **Entrance (~1.9s):**
  - header και eyebrow
  - masked reveal του H1 ανά λέξη, με διατήρηση των non-breaking spaces
  - κείμενο και CTA
  - το frame αποκαλύπτεται από κάτω προς τα πάνω και η εικόνα «κάθεται» από scale 1.12
  - τα overlays
- **Expanding Frame (desktop):**
  - pin κάτω από το header (`start: top <headerH>`), διάρκεια 70% του viewport, scrub.
  - Το κείμενο φεύγει αριστερά και σβήνει, και το frame ανοίγει σε όλη την οθόνη.
- **Film:**
  - Παίζει μόνο όταν είναι ορατό.
  - Pause/play με `aria-pressed`.
  - Αν μπλοκαριστεί το autoplay, μένει το poster.
- **Nav hover:** χρώμα, 220ms.
- **Travelling Line:**
  - traveller 550ms, βέλος +6px 500ms, `cubic-bezier(.22,1,.36,1)`.
  - Με reduced motion η μετάβαση είναι 1ms.
- **Mobile μενού:** clip-path reveal και κλιμακωτά links. Με reduced motion: χωρίς κίνηση.
- **Scroll cue:** λεπτή γραμμή σε loop. Με reduced motion: στατική.

## 7. Responsive συμπεριφορά
- **Desktop (≥1024px):**
  - Split 35/65 σε `100svh − header`.
  - Τίτλος `clamp(3rem, 1.2vw + 3.1vh + .4rem, 4rem)` (48–64px), ώστε να μην ξεχειλίζει η στήλη και σε χαμηλές οθόνες.
- **Mobile:**
  - Compact κείμενο επάνω και κυρίαρχο frame στον υπόλοιπο χώρο της πρώτης οθόνης.
  - Native scroll, χωρίς pin.
  - Fullscreen μενού.

## 8. Αποτελέσματα QA
*Browser tested σε Chromium (built-in browser). Τα δεδομένα προέρχονται από τις αναφορές της εποχής (`archive/`).*

| Viewport | Τίτλος | Χώρος πάνω / κάτω | Header + hero | Overflow |
| --- | --- | --- | --- | --- |
| 1920×1080 | 63px | 282 / 282px | = 100svh | όχι |
| 1440×900 | 52px | 217 / 217px | = 100svh | όχι |
| 1366×768 | 48px | 159 / 159px | = 100svh | όχι |
| 1366×650 | 48px | 100 / 100px | = 100svh | όχι |
| 1280×720 | 48px | 137 / 137px | = 100svh | όχι |
| 1024×768 | 48px | 137 / 137px | = 100svh | όχι |
| 390×844 | 34px | CTA 48px, βίντεο 439px μέσα στην οθόνη | — | όχι |
| 360×640 | 34px | CTA ορατό, βίντεο από 390px και κάτω | — | όχι |

**Έλεγχοι συμπεριφοράς:**
- Το header μένει στο 0–64px κατά το Expanding Frame.
- Το μενού κινητού ανοίγει και κλείνει, και το Escape επιστρέφει το focus.
- Το Travelling Line λειτουργεί σε hover και focus. Επαληθεύτηκε και στο live URL μετά το deploy του `29ad16f`.
- Console χωρίς errors στη νέα σελίδα.

**Static review:**
- Landmarks, ένα H1.
- `aria-expanded` / `aria-controls` / `aria-current`.
- Ορατό `:focus-visible`, touch targets 44px.

**Δεν ελέγχθηκαν:**
- Safari και Firefox.
- Πραγματικές συσκευές.
- Screen reader.
- Lighthouse.
- Η ρύθμιση reduced motion στο λειτουργικό (μόνο static review).
- Ο ρυθμός των animations σε πραγματικό χρόνο. Ο browser ήταν κρυφός και τα animations προωθήθηκαν με script για τα screenshots.

## 9. Εκκρεμότητες
- Πραγματικό οριζόντιο brand film στη θέση του montage.
- Άδειες για τις generic φωτογραφίες, ή αντικατάστασή τους.
- Έλεγχος σε Safari, Firefox και συσκευές.
- Lighthouse στο live URL.
- Δύο legacy προειδοποιήσεις GSAP από το `main.js` (όχι errors).

## 10. Screenshots
`docs/screenshots/stage-01/`
- `01-first-pass/`: 1ος γύρος (1440, Expanding Frame, 1920, 1280, 1024, 768, 390, μενού, 360).
- `02-split-hero/`: 3ος γύρος (8 viewports + Enter the Experience).
- `03-final-art-direction/`: τελικό (8 viewports, Expanding Frame με sticky header, μενού κινητού).
- `04-cta/`: Travelling Line default και hover.

## 11. Git commits
`8dafba9` · `76ebb9e` · `340713f` · `1350aec` (merge στο main) · `e6a8f94` · `29ad16f`
