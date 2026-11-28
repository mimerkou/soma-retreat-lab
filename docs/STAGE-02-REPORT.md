# Stage 02 Report · Destination, Philosophy & Cinematic Chapters

*v3.0 · 28/11/2026 · branch `main` · review: https://soma-retreat-lab.netlify.app/*
*Κατάσταση: **Εγκεκριμένο** (28/11/2026). Οι τελικές βελτιώσεις του Stage 02.1 (§14) είναι υλοποιημένες και περιμένουν review.*
*Οι §1–13 περιγράφουν το Stage 02 όπως παραδόθηκε. Όπου το 02.1 άλλαξε κάτι, ισχύει η §14.*

---

## 0. Στόχοι
- Τρεις νέες ενότητες της αρχικής μετά το εγκεκριμένο hero:
  - **Destination Takeover**
  - **More Than a Journey**
  - **Living Canvas · Cinematic Chapters**
- Κάθε ενότητα με διαφορετική σχεδιαστική τυπολογία. Κανένα επαναλαμβανόμενο split κειμένου/εικόνας.
- Δυναμική προβολή του επόμενου retreat από τα δεδομένα του JSON, με έλεγχο πραγματικής ημερομηνίας που δεν εξαρτάται από παλιό build.
- Το δεύτερο signature motion του site (μετά το Expanding Frame), με ξεχωριστή, ήρεμη εμπειρία στο mobile.
- Αντικατάσταση των αντίστοιχων ενοτήτων της v2 (χωρίς διπλή παρουσίαση).
- Ανέγγιχτα: header, hero, Expanding Frame, Travelling Line, παλέτα, γραμματοσειρές, logo.

## 0.1 Πώς δουλέψαμε
- Ενεργοποιήθηκε το skill «Advanced Web Design & Development» και διαβάστηκαν όλα τα modules: SKILL, 01-discovery, 02-creative-direction, 03-ui-ux, 04-frontend, 05-qa, anti-generic, platforms/custom.
- Ροή: Creative Director → Art Director → UI/UX → Motion → Frontend → QA.
- Κατάταξη: **M / CREATE μέσα σε εγκεκριμένο σύστημα**.
- Οι σημαντικές αποφάσεις, με εναλλακτικές και κατάσταση, βρίσκονται στο `DECISION-LOG.md` (D-050…D-062).

---
## 1. Ρυθμός σελίδας (τρεις διαφορετικές τυπολογίες)

| # | Ενότητα | Τυπολογία | Ένταση |
| --- | --- | --- | --- |
| 1 | Hero (Stage 01) | Asymmetric split, video first | Υψηλή |
| 2 | **Destination Takeover** | Full-bleed panoramic cover, τυπογραφία μέσα στη φωτογραφία | Υψηλή, στατική |
| 3 | **More Than a Journey** | Editorial collage πάνω σε Natural Linen | Ήρεμη, ανθρώπινη |
| 4 | **Living Canvas** | Immersive cinematic chapters, pin + μία timeline | Κορύφωση |

- Κανένα split κειμένου/εικόνας δεν επαναλαμβάνεται.
- Εναλλαγή: ένταση (hero) → εξώφυλλο → ανάσα (collage) → κορύφωση (canvas).
- Συνοχή από κοινά στοιχεία: GFS Didot/Manrope, παλέτα, grid, το ίδιο perimeter (`--edge`) σε hero/cover/canvas, το ίδιο CTA, η ίδια motion language (masked τίτλοι, αργό βάθος εικόνας, expo/power2 easing).
- **Μετάβαση hero → Τενερίφη:** μια λεπτή λωρίδα Linen ίση με το perimeter του hero (16–32px). Το cover έχει ύψος 72% του διαθέσιμου viewport και πλαίσιο, ώστε να διαβάζεται ως «επόμενο καρέ» και όχι ως δεύτερο fullscreen intro. Δεν προστέθηκε κανένα animation μόνο για τη μετάβαση.

---

## 2. Destination Takeover
- **Σύνθεση:** eyebrow πάνω αριστερά, χώρα/νησιά και ημερομηνίες πάνω δεξιά, «Τενερίφη» χαμηλά αριστερά (στις σκιερές πλαγιές), subtitle, κείμενο και CTA χαμηλά δεξιά. Το Teide και ο ήλιος μένουν ελεύθερα.
- **Σκίαση:** μόνο τοπική (λεπτή ζώνη πάνω, δύο radial washes κάτω αριστερά/δεξιά). Η φωτογραφία δεν σκοτεινιάζει συνολικά.
- **Ύψος:** 72% του `100svh − header` στο desktop (500–820px), 84% στο mobile (520–720px).
- **Motion:** zoom-out 1.08 → 1.0 με scrub, internal parallax ±4%, masked reveal του τίτλου, τα υπόλοιπα λεκτικά ως ενιαίο block. Χωρίς pin.
- **Mobile:** κάθετη σύνθεση, άλλο crop (`focusMobile`) ώστε να φαίνεται το Teide.

### Δυναμική λειτουργία
- Πηγή: `src/data/retreats.json`. Ένα retreat εμφανίζεται όταν έχει `published: true`, `cover` και `start` στο μέλλον.
- Το `start` είναι ISO με ζώνη ώρας (`2026-12-10T08:00:00+02:00`), άρα η σύγκριση γίνεται σε πραγματικό χρόνο, ανεξάρτητα από τη ζώνη ώρας του επισκέπτη.
- Το build αποδίδει **όλα** τα retreats που δεν έχουν ξεκινήσει, με σειρά ημερομηνίας. Ένα μικρό inline script αμέσως μετά την ενότητα ελέγχει την ώρα του επισκέπτη **πριν από το πρώτο paint**:
  - δείχνει το πλησιέστερο retreat που δεν έχει ξεκινήσει,
  - αν δεν υπάρχει κανένα, **αφαιρεί την ενότητα από το DOM**: δεν μένει κενό, δεν δημιουργείται ScrollTrigger και η φιλοσοφία ακολουθεί αμέσως το hero.
- Έτσι ένα παλιό Netlify build δεν προβάλλει ποτέ retreat που έχει ήδη ξεκινήσει.
- Δεν υπάρχει countdown, τιμή, διαθέσιμες θέσεις ή claims κρατήσεων. Το CTA οδηγεί στη single σελίδα (`/retreats/tenerife-2026/`).
- **Έλεγχος:** με ρολόι browser ρυθμισμένο στις 11/12/2026 η ενότητα αφαιρείται και η σελίδα συνεχίζει κανονικά (βλ. QA).

---

## 3. More Than a Journey
- **Σύνθεση (12 στήλες):** eyebrow + H2 πάνω αριστερά (στ. 1–6), ambient frame 4:5 πάνω δεξιά, μεγάλη landscape φωτογραφία κάτω αριστερά (στ. 1–7), κείμενο + CTA κάτω δεξιά. Το frame, η Flow Line και το κείμενο σχηματίζουν μία κάθετη κίνηση στις στήλες 9–12.
- **Διαφορετικές αναλογίες και ύψη:** 4:5 πάνω δεξιά, 3:2 πιο χαμηλά αριστερά.
- **Flow Line:** μία λεπτή οργανική καμπύλη σε Clay (1.25px), από τη γωνία του frame ως την αρχή του κειμένου. Ζωγραφίζεται με το scroll. Δεν διασχίζει τη σελίδα και δεν καλύπτει περιεχόμενο. Υπάρχει μόνο στο desktop.
- **Ambient video:** 6 δευτερόλεπτα, seamless loop (το τελευταίο δευτερόλεπτο κάνει cross-fade στο πρώτο), 576×720, 537 KB, muted, playsinline, poster, `preload="none"`. Παίζει μόνο όταν είναι ορατό, έχει διακριτικό pause/play μέσα στο frame και σέβεται τη χειροκίνητη παύση και το reduced motion.
- **Motion:** parallax σε δύο επίπεδα (frames και εικόνες μέσα τους, με διαφορετικές ταχύτητες), masked reveal των δύο γραμμών του τίτλου, σχεδίαση της Flow Line. Χωρίς pin.
- **Mobile:** η φωτογραφία ανοίγει ως το άκρο της οθόνης και το ambient frame την επικαλύπτει κάτω δεξιά με passe-partout Linen.

---

## 4. Living Canvas · Cinematic Chapters
- **Canvas:** καλύπτει όλο το viewport κάτω από το sticky header, με το ίδιο perimeter. Eyebrow, δείκτης `01 / 03` και τρία segments βρίσκονται μέσα στο canvas.
- **Τρεις σκηνές, τρεις διαφορετικές συνθέσεις:**
  - **01 Κινήσου:** χαμηλά αριστερά, πάνω στον σκοτεινό βράχο.
  - **02 Ανακάλυψε:** κεντρικά και μεγαλύτερος τίτλος, κάτω από τους πεζοπόρους της κορυφογραμμής. Το crop ανέβηκε ώστε ο τίτλος να μην τους καλύπτει.
  - **03 Μοιράσου:** χαμηλά δεξιά, σε italic serif, κάτω από τα πρόσωπα.
- **Μία scrubbed timeline:**
  - **01 → 02:** ο τίτλος φεύγει μέσα στη μάσκα του. Η σκηνή 2 ανοίγει σαν widescreen διάφραγμα από τη γραμμή του ορίζοντα (`clip-path inset 50% → 0`), με βάθος (scale 1.28 → 1). Η σκηνή 1 υποχωρεί.
  - **02 → 03:** η ζεστή σκηνή ανεβαίνει από κάτω σαν αυλαία, με parallax.
  - Στο τέλος υπάρχει μικρή ανάπαυση και μετά η σελίδα συνεχίζει κανονικά.
- **Pin:** μόνο σε desktop (≥1024px), 1.3 επιπλέον viewport heights, ξεκινά κάτω από το header (που δεν καλύπτεται ποτέ). Λειτουργεί και προς τις δύο κατευθύνσεις.
- **Πλοήγηση:** τα segments είναι πραγματικά links (`#chapter-…`). Με JS κάνουν scroll στο σημείο της timeline όπου ολοκληρώνεται κάθε κεφάλαιο και δείχνουν `aria-current="step"`. Χωρίς JS λειτουργούν ως απλά anchors.
- **Video:** στις σκηνές δεν μπήκε video. Τα διαθέσιμα αυθεντικά βίντεο είναι κάθετα 9:16, 720p και με κείμενα Instagram, άρα ακατάλληλα για οριζόντιο canvas. Οι φωτογραφίες εξυπηρετούν καλύτερα την art direction. Η υποδομή (poster, play μόνο του ενεργού) υπάρχει ήδη στο ambient loop και μπορεί να εφαρμοστεί όταν έρθει πραγματικό footage.
- **Mobile/tablet:** ξεχωριστή κάθετη ροή, χωρίς pin. Κάθε κεφάλαιο είναι compact media (4:5 στο mobile, 16:10 στο tablet) με τον τίτλο πάνω στη φωτογραφία και το supporting text σε μικρή ζώνη από κάτω. Η ασυμμετρία μεταφράζεται σε στοίχιση αριστερά, κέντρο, δεξιά.
- **Reduced motion / χωρίς JS:** η ίδια κάθετη ροή, με όλα τα λεκτικά ορατά.

---

## 5. Τεχνική αρχιτεκτονική
| Αρχείο | Ρόλος | WordPress |
| --- | --- | --- |
| `src/template-parts/front/destination.html` | Destination Takeover + date check | `template-parts/front/destination.php` (WP_Query στο CPT retreat, meta `start`, `cover`) |
| `src/template-parts/front/philosophy.html` | Editorial collage | `template-parts/front/philosophy.php` (meta boxes σελίδας αρχικής) |
| `src/template-parts/front/experience.html` | Living Canvas | `template-parts/front/experience.php` (repeater-like native meta, 3 κεφάλαια) |
| `src/template-parts/global/travelling-line.html` | Travelling Line με δεδομένα (label, url, variant) | `template-parts/global/travelling-line.php` |
| `public/assets/js/front-sections.js` | Motion, ambient video, pin | enqueue μόνο στην αρχική |
| `public/assets/css/v3.css` §10–12 | Styles | ίδιο αρχείο |
| `tools/make-ambient-loop.cjs` | Δημιουργία seamless loop | — |

- Μόνο οι υπάρχουσες βιβλιοθήκες (GSAP 3.12.5 + ScrollTrigger). Καμία νέα dependency, κανένα πληρωμένο plugin.
- Όλα τα ScrollTriggers δημιουργούνται μέσα σε `gsap.matchMedia()`. Σε αλλαγή breakpoint ή ρύθμισης reduced motion γίνεται revert (pin, inline styles, κλάση `.is-pinned`, listeners).
- Καταργήθηκαν από την αρχική οι v2 ενότητες **manifesto**, **next-retreat** και **activities**, που αντικαθίστανται από τις νέες. Τα αρχεία τους μένουν για τις άλλες σελίδες/ιστορικό. Οι ενότητες journal, gallery και invite μένουν ως έχουν για επόμενο stage.

---

## 6. Προσωρινά media assets (πλήρης κατάλογος: `ASSET-INVENTORY.md`)

| Slug | Πηγή | Χρήση | Κατάσταση |
| --- | --- | --- | --- |
| `tenerife-teide-cover` | `images-generic/Concept C-04.jpg` (Teide, Τενερίφη) | Destination Takeover | **Generic, προέλευση άγνωστη.** Αντικατάσταση από πραγματική φωτογραφία Τενερίφης |
| `phil-lake-jump` | `images-generic/Concept A-13.jpg` | Μεγάλη φωτογραφία collage | **Generic.** Δεν παρουσιάζεται ως συμμετέχοντες του Soma |
| `ambient-water` | `videos/1795813269786.publer.com.mp4` (λίμνη Bled, Instagram Soma) | Ambient loop | **Αυθεντικό Soma** (retreat Σλοβενίας). Κρατήθηκε μόνο το κάτω μέρος, χωρίς τη λεζάντα Instagram |
| `chapter-move` | `images-generic/Concept A-02.jpg` | Κεφάλαιο 01 | **Generic.** Αντικατάσταση από πραγματικό yoga/pilates/surf υλικό |
| `chapter-explore` | `images-generic/Concept C-08.jpg` | Κεφάλαιο 02 | **Generic** |
| `chapter-share` | `images-generic/Photography & Video Direction_03-The People.jpg` | Κεφάλαιο 03 | **Generic.** Trim 4px δεξιά λόγω φωτεινής γραμμής στην άκρη του αρχείου |

- Καμία φωτογραφία δεν επαναλαμβάνεται σε άλλη ενότητα της αρχικής. Οι 8 φωτογραφίες του hero film εξαιρέθηκαν.
- Τα originals δεν άλλαξαν. Τα web αντίγραφα (AVIF + WebP, 640–2048px, LQIP) παράγονται με `node tools/optimize-media.cjs` και `node tools/make-ambient-loop.cjs`.
- Πριν από δημόσια κυκλοφορία χρειάζεται επιβεβαίωση άδειας για κάθε generic εικόνα, ή αντικατάσταση.

---

## 7. QA
**Επίπεδο επαλήθευσης:** Browser tested σε Chrome (Chromium, headless, Playwright-core) τοπικά, και στο live URL μετά το deploy.

### Viewports
Όλα ελέγχθηκαν σε πραγματικό rendering: 1920×1080, 1440×900, 1366×768, 1366×650, 1280×720, 1024×768, 768×1024, 390×844, 360×640.
- **Horizontal overflow:** κανένα, σε κανένα viewport (scrollWidth = clientWidth).
- **Pin:** ενεργό σε 1920 / 1440 / 1366 / 1280 / 1024 (1.3 viewport heights). Σε 768 / 390 / 360 υπάρχει κάθετη ροή, χωρίς pin.
- **Pin spacers:** μόνο η απαιτούμενη απόσταση των pins. Δεν μένει κενό μετά το τέλος του canvas και η σελίδα συνεχίζει αμέσως.
- **Console:** κανένα error και κανένα σπασμένο asset από τις νέες ενότητες. Παραμένουν δύο προϋπάρχουσες προειδοποιήσεις: GSAP «target .hero__copy not found» από το legacy `main.js` και ένα preload notice του hero poster από το Stage 01. Δεν προέρχονται από το Stage 02.

### Interaction
| Έλεγχος | Αποτέλεσμα |
| --- | --- |
| Sticky header | Δεν καλύπτεται ποτέ: τα pins ξεκινούν κάτω από αυτό |
| Αντίστροφη κύλιση | Όλες οι μεταβάσεις είναι scrubbed και αντιστρέφονται ομαλά (βλ. recording) |
| Chapter segments | Το click στο 03 φέρνει την timeline στο κεφάλαιο 3. Ο δείκτης γίνεται «03» και το `aria-current="step"` πηγαίνει στο τρίτο |
| Ambient video | Παίζει μόνο όταν είναι ορατό. Η παύση από τον χρήστη διατηρείται όταν επιστρέφει στην ενότητα. Εκτός οθόνης κάνει pause |
| Breakpoint change | Desktop → 390px: `.is-pinned` αφαιρείται, 0 pin-spacers του canvas, χωρίς inline styles. Επιστροφή σε desktop: το pin επανέρχεται |
| Keyboard | Σειρά Tab: CTA Τενερίφης → pause/play → «Γνώρισε το Soma» → Κεφάλαιο 01 / 02 / 03. Όλα με ορατό focus |
| Reduced motion | Καμία κίνηση, κανένα pin, χωρίς autoplay. Όλα τα λεκτικά είναι ορατά (screenshots `reduced-motion-*`) |
| Χωρίς JavaScript | Όλο το περιεχόμενο είναι ορατό στην κάθετη ροή |
| Ημερομηνίες | Ρολόι 10/12/2026 05:59 UTC: η Τενερίφη εμφανίζεται. Ρολόι 10/12/2026 07:00 UTC: η ενότητα αφαιρείται, η φιλοσοφία ακολουθεί αμέσως το hero και δεν υπάρχει κανένα ScrollTrigger στην ενότητα |

### Creative QA (αξιολόγηση Creative Director)
- **Διαφορετικές τυπολογίες:** split → εξώφυλλο → collage → canvas. Κανένα επαναλαμβανόμενο split.
- **Framing:** κανένας τίτλος πάνω σε πρόσωπα ή στο Teide.
- **Διορθώσεις μετά τον έλεγχο:**
  - Ο τίτλος του κεφ. 02 κάλυπτε τα πόδια των πεζοπόρων: ανέβηκε το crop και μίκρυνε ο τίτλος.
  - Στο 1366×650 τα χέρια της γυναίκας του κεφ. 01 κόβονταν: άλλαξε το object-position.
  - Στο mobile το Teide δεν φαινόταν: προστέθηκε ξεχωριστό crop.
  - Το ambient frame στο mobile ήταν σχεδόν ίσο με τη φωτογραφία: μίκρυνε στο 62%, ώστε να υπάρχει ιεραρχία.
  - Στις μεταβάσεις κεφαλαίων έμεναν ορατά υπολείμματα από τα κάτω σκέλη των γραμμάτων: οι μάσκες άλλαξαν και το πρόβλημα λύθηκε.
  - Φωτεινή γραμμή στην άκρη του αρχείου της σκηνής 03: έγινε trim.
- **Αναγνωσιμότητα πάνω στις εικόνες:** ελέγχθηκε οπτικά σε κάθε viewport, με τοπική σκίαση και ελαφρύ text-shadow. Δεν μετρήθηκε contrast pixel προς pixel πάνω στις φωτογραφίες.
- **Contrast σε σταθερές επιφάνειες** (υπολογισμένο από hex): Deep Earth/Linen 12.9:1, Wild Sage/Linen 5.5:1, Clay/Linen 4.8:1.

### Performance
- **Αρχική φόρτωση:**
  - Όλες οι νέες εικόνες είναι `loading="lazy"` με AVIF/WebP srcset και explicit διαστάσεις.
  - Το ambient video έχει `preload="none"` (537 KB) και φορτώνει μόνο όταν γίνει ορατό.
  - Δεν προστέθηκε κανένα preload στο hero.
- **Νέο JS:** `front-sections.js` ~10 KB (μη minified), `defer`. Νέο CSS: ~13 KB.
- **Layout shift:** δεν παρατηρήθηκε. Τα media έχουν σταθερές διαστάσεις (aspect-ratio ή ύψος) και τα animations χρησιμοποιούν μόνο transforms, opacity και clip-path.
- **Lighthouse / Core Web Vitals:** δεν μετρήθηκαν. Προτείνεται PageSpeed Insights στο live URL.

### Δεν ελέγχθηκαν
- Safari/WebKit και Firefox, ιδιαίτερα clip-path με scrub και Greek uppercase.
- Πραγματικές συσκευές iOS/Android (touch scroll, safe areas).
- Screen reader (NVDA/VoiceOver).

---


## 8. Animations και micro-interactions (σύνοψη)
| Ενότητα | Κίνηση | Τεχνική | Reduced motion |
| --- | --- | --- | --- |
| Destination | Zoom-out 1.08→1, parallax ±4%, masked reveal του τίτλου, fade του block κειμένου | GSAP scrub + timeline μία φορά | Στατικό |
| Philosophy | Masked reveal των γραμμών του τίτλου, parallax σε δύο επίπεδα (frames ±28/48px, εικόνες ±4%), Flow Line που ζωγραφίζεται (μόνο desktop) | GSAP scrub, `stroke-dashoffset` με `pathLength=1` | Στατικό, η γραμμή εμφανίζεται ολόκληρη |
| Ambient video | Play μόνο όταν είναι ορατό, pause/play μέσα στο frame | IntersectionObserver | Χωρίς autoplay |
| Living Canvas | Pin 1.3 viewport heights, aperture 01→02, curtain 02→03, masked τίτλοι, δείκτης και segments συγχρονισμένα | Μία scrubbed timeline, `clip-path`, transforms | Κάθετη ροή, χωρίς pin |
| CTA | The Travelling Line (light και on-dark) | Pure CSS | 1ms |

## 9. Responsive συμπεριφορά
| Πλάτος | Destination | Philosophy | Living Canvas |
| --- | --- | --- | --- |
| ≥1024px | 72% του διαθέσιμου viewport. Τίτλος κάτω αριστερά, aside κάτω δεξιά | 12 στήλες: φωτογραφία 1–7, δεξιά στήλη frame → Flow Line → κείμενο | Pin, canvas σε όλη την οθόνη κάτω από το header |
| 768–1023px | 84%, κάθετη σύνθεση πάνω στην εικόνα | 8 στήλες, το frame επικαλύπτει τη γωνία της φωτογραφίας | Κάθετη ροή, media 16:10 |
| <768px | 84% (min 520px), crop που δείχνει το Teide | Η φωτογραφία φτάνει ως την άκρη, το frame 62% επικαλύπτει κάτω δεξιά με Linen περίγραμμα | Κάθετη ροή, media 4:5, στοίχιση αριστερά/κέντρο/δεξιά |

Οι αλλαγές breakpoint γίνονται μέσω `gsap.matchMedia()`, με πλήρες revert. Ελέγχθηκε η αλλαγή desktop → 390px → desktop.

## 10. Εκκρεμότητες
- **Έγκριση του Stage 02** από τον Μιχάλη.
- Αντικατάσταση ή έγκριση άδειας για τις 5 generic φωτογραφίες (`ASSET-INVENTORY.md`).
- Οριζόντιο footage, αν θέλουμε βίντεο στις σκηνές του canvas.
- Έλεγχος σε Safari, Firefox, πραγματικές συσκευές και screen reader.
- Lighthouse / PageSpeed στο live URL.

## 11. Screenshots
`docs/screenshots/stage-02/`
- **`viewports/`:** 71 εικόνες. Για κάθε viewport (1920×1080, 1440×900, 1366×768, 1366×650, 1280×720, 1024×768, 768×1024, 390×844, 360×640):
  - destination, philosophy
  - τα τρία chapter states και οι δύο μεταβάσεις (desktop), ή η κάθετη ροή του canvas (tablet/mobile)
  - η κατάσταση μετά το canvas
- **Static σύνθεση χωρίς animations:**
  - `viewports/full-page-1440-static.jpg`, `viewports/full-page-390-static.jpg`
  - `viewports/reduced-motion-*`
- **Screen recording:** `stage-02-motion-1440.mp4` (51″). Κύλιση από το hero ως το τέλος των chapters και επιστροφή προς τα πάνω.

## 12. Deployment
- Commit `66ce6d4` στο main και push στο origin/main.
- Το https://soma-retreat-lab.netlify.app/ σερβίρει τη νέα έκδοση. Επιβεβαιώθηκε με:
  - τα markup των τριών ενοτήτων και το `front-sections.js` στο HTML,
  - απάντηση 200 για τα νέα assets,
  - έλεγχο σε πραγματικό browser στο live URL στα 1440×900 και 390×844: χωρίς overflow, pin ενεργό στο desktop, κανένα error από το Stage 02.
- Στα logs του headless Chrome εμφανίζονται ως «failed» τα αιτήματα του hero film. Είναι διακομμένα range requests του video player και όχι σπασμένα αρχεία: το HEAD επιστρέφει 200. Προέρχονται από το Stage 01.

## 13. Git commits
- `66ce6d4` v3 Stage 02: Destination, Philosophy & Cinematic Chapters
- `4a2963e` Stage 02 report: deployment confirmation
- Αναδιοργάνωση της τεκμηρίωσης: βλ. το commit «docs: project documentation structure»

---

## 14. Stage 02.1 · Final Creative Refinements (28/11/2026)

### Στόχοι
Ο Μιχάλης ενέκρινε το Stage 02 και ζήτησε τρεις συγκεκριμένες βελτιώσεις. Όλα τα υπόλοιπα έμειναν ανέγγιχτα: σύνθεση, δομή, παλέτα, τυπογραφία, design system.

### 01 · Hero → Destination Takeover: ανάσα
- **Τι έγινε:** μεγαλύτερη απόσταση σε Natural Linen πάνω από το εξώφυλλο του προορισμού:
  - Mobile: `clamp(32px, 9vw, 40px)`
  - Tablet: `clamp(48px, 5.5vw, 56px)`
  - Desktop: `clamp(64px, 5vw, 80px)`
- **Γιατί σε αυτό το σημείο:** η απόσταση είναι padding της ενότητας προορισμού, άρα βρίσκεται **μετά** το pin spacer του hero. Το Expanding Frame και η διάρκεια του pin του δεν αλλάζουν.
- **Μετρήθηκε (Chromium):** ~72px στα 1440×900, ~52px στα 768×1024, ~36px στα 390×844. Τα όρια του pin του hero παρέμειναν ίδια με πριν. Δεν εμφανίστηκε άλλο κενό.

### 02 · More Than a Journey: νέα media
- **Τι εξετάσαμε:** το περιεχόμενο όλων των διαθέσιμων media, όχι τα ονόματα των αρχείων:
  - 24 μοναδικά αυθεντικά βίντεο,
  - 56 αυθεντικές φωτογραφίες,
  - 50 generic φωτογραφίες.
- **Ambient video:** `ambient-together.mp4`. Είναι αυθεντικό Soma (Σλοβενία): η ομάδα περπατά και γελά σε δασικό δρόμο.
  - Δείχνει ανθρώπους, κίνηση, φύση και κοινή εμπειρία, χωρίς θάλασσα και χωρίς λεζάντα.
  - Crop 4:5, seamless loop 6″ με cross-fade 0.6″, 513 KB. Η συμπεριφορά του player δεν άλλαξε: ίδιο pause/play, παίζει μόνο όταν είναι ορατό.
  - **Περιορισμός:** η πηγή είναι 360×480. Στο μικρό frame (~290px στο desktop) είναι αποδεκτό, αλλά σε οθόνες retina φαίνεται λίγο μαλακό. Αν υπάρχει το πρωτότυπο αρχείο σε υψηλότερη ανάλυση, θα το αντικαταστήσει χωρίς αλλαγή στον κώδικα.
  - **Απορρίφθηκαν:**
    - Pilates στο λιβάδι: η λεζάντα Instagram πιάνει τους ανθρώπους και τα πλάνα κρατούν 2–3″.
    - Πεζοπόρος στο Vintgar: ένα άτομο από πίσω.
    - Άντρας που κοιτά τη λίμνη: πάλι νερό.
- **Μεγάλη φωτογραφία:** `phil-friends-meadow` (generic, προσωρινή): φίλες αγκαλιάζονται και γελούν στο γρασίδι ενός λιβαδιού. Crop 3:2 πάνω στα πρόσωπα.
  - Επιλέχθηκε για ανθρώπινη εμπειρία, ελευθερία και φυσικότητα, χωρίς θάλασσα.
  - **Απορρίφθηκαν:**
    - Ομάδα στο βουνό: επικάλυψη με το κεφ. 02.
    - Ομαδική yoga: 1000px, χαμηλή ανάλυση.
    - Surf: θάλασσα.
    - Αυθεντικές φωτογραφίες: κάθετες και χαμηλής ανάλυσης για 3:2.
- **Αποτέλεσμα στην αρχική:** το νερό εμφανίζεται πλέον μόνο μέσα στο hero film και στο κεφ. 01 (θάλασσα στο ηλιοβασίλεμα).
- **Τι αφαιρέθηκε:** `phil-lake-jump-*`, `ambient-water.*`. Τα originals μένουν ανέγγιχτα.

### 03 · Living Canvas: ροή της κίνησης
Αξιολογήθηκε όλη η timeline (`public/assets/js/front-sections.js`). Έγιναν οι παρακάτω αλλαγές.

**Συνεχής κίνηση:**
- Όλες οι εικόνες κινούνται πάντα αργά (scale/drift). Καμία δεν μένει ακίνητη ανάμεσα στις μεταβάσεις, οπότε η εμπειρία διαβάζεται ως μία λήψη και όχι ως τρία slides.

**Layer synchronisation:**
- Η σκηνή που φεύγει υποχωρεί (scale, drift) και σκοτεινιάζει σταδιακά (dim layer 0 → 0.45 / 0.4), όσο από πάνω της ανοίγει η επόμενη.
- Αυτό δίνει βάθος και κρύβει κάθε απότομη αντίθεση. Δεν χρησιμοποιήθηκε opacity στις εικόνες, άρα δεν υπάρχουν μαύρα καρέ.

**Masked media:**
- Easing `power3.inOut` στις μάσκες (πιο μαλακή αρχή και τέλος) και 0.75 μονάδες διάρκεια.
- **Διορθώθηκε bug:** το «διάφραγμα» 01→02 δεν άνοιγε συμμετρικά από τον ορίζοντα. Ο browser έγραφε το `inset(50% 0% 50% 0%)` σε συντομογραφία και το GSAP το ερμήνευε λάθος, οπότε η σκηνή έβγαινε από κάτω. Τώρα χρησιμοποιείται `fromTo` με ρητές τιμές, και το clip-path μετρήθηκε συμμετρικό (π.χ. `inset(35.7% 0%)`).

**Κείμενα:**
- Η έξοδος ξεκινά λίγο πριν από τη μάσκα (`power2.in`, συνδυασμός mask και fade).
- Η είσοδος γίνεται όσο η μάσκα ολοκληρώνεται (`power3.out`) και ακολουθεί το supporting text.
- Δεν υπάρχει στιγμιαία εξαφάνιση ούτε μεγάλη καθυστέρηση.

**Scrub και επιστροφή:**
- Το scrub πήγε από 0.8 σε 1, για πιο ομαλό catch-up. Όλα τα tweens είναι scrubbed, άρα η κίνηση αντιστρέφεται πλήρως.
- Ο δείκτης `01 / 03` αλλάζει τη στιγμή που φτάνει ο νέος τίτλος.

**Χωρίς μαύρα frames:**
- Οι φωτογραφίες των σκηνών 2/3 φορτώνουν όταν το canvas πλησιάζει (IntersectionObserver, rootMargin 150%), πριν ανοίξει η μάσκα τους.
- **Διορθώθηκε bug:** το dim layer περνούσε πάνω από τις επόμενες σκηνές (stacking). Τώρα κάθε layer έχει `isolation: isolate`.

**Video states:** οι σκηνές του canvas δεν έχουν βίντεο (§4), οπότε δεν υπάρχουν video states να συγχρονιστούν.

**Διάρκεια:** δεν αυξήθηκε: pin 1.3 viewport heights, timeline 2.7 μονάδες, όπως πριν.

### QA (Chromium, headless, τοπικά και στο live URL)
| Viewport | Overflow | Pin canvas | Παρατηρήσεις |
| --- | --- | --- | --- |
| 1920×1080 | όχι | 3560 → 4964 | Ανάσα hero→προορισμός ~80px |
| 1440×900 | όχι | 3128 → 4298 | Ορατό το συμμετρικό aperture, dim στη σκηνή που φεύγει, κεφ. 2 και 3 χωρίς σκοτείνιασμα |
| 1366×650 | όχι | 2573 → 3418 | Χαμηλή οθόνη: το aperture και τα κείμενα χωράνε |
| 1024×768 | όχι | 2711 → 3709 | — |
| 768×1024 | όχι | — (κάθετη ροή) | Ανάσα ~52px, νέα media στη φιλοσοφία |
| 390×844 | όχι | — | Ανάσα ~36px, frame βίντεο πάνω στη γωνία της φωτογραφίας |
| 360×640 | όχι | — | — |

- **Console:** κανένα error από τις αλλαγές του 02.1. Παραμένουν οι προϋπάρχουσες προειδοποιήσεις (§7).
- **Συγχρονισμός:** μετρήθηκαν οι τιμές `--dim` και clip-path σε 5 σημεία της timeline. Ήταν σωστές.
- **Δεν ελέγχθηκαν:** Safari, Firefox, πραγματικές συσκευές, screen reader, Lighthouse (όπως και στο Stage 02).

### Screenshots και recording
- `docs/screenshots/stage-02.1/`: 44 εικόνες. Περιλαμβάνουν hero → προορισμός, φιλοσοφία, και τα κεφάλαια με τις μεταβάσεις σε 1920, 1440, 1366×650, 390, 360, καθώς και tablet 768.
- `docs/screenshots/stage-02.1/stage-02.1-motion-1440.mp4`: κύλιση προς τα κάτω και προς τα πάνω, 1440×900.

### Αρχεία που άλλαξαν
- `public/assets/css/v3.css`: padding `.dest`, dim layer και isolation στο canvas.
- `public/assets/js/front-sections.js`: timeline του Living Canvas, preload.
- `src/data/site.json`: media της φιλοσοφίας.
- `tools/optimize-media.cjs`, `tools/make-ambient-loop.cjs`
- `public/assets/media/`: νέα `phil-friends-meadow-*` και `ambient-together.*`. Αφαιρέθηκαν τα `phil-lake-jump-*` και `ambient-water.*`.

### Git
- Το commit «v3 Stage 02.1: final creative refinements» (βλ. `git log`).
