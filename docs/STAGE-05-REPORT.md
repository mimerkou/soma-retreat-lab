# Stage 05 Report · Retreat Archive · «Beyond the Destination»

*28/11/2026 · Κατάσταση: **υλοποιήθηκε και ελέγχθηκε σε Chromium.** Η σελίδα «Ταξίδια» θεωρείται ολοκληρωμένη μόνο μετά την αισθητική αξιολόγηση του Μιχάλη σε desktop και πραγματικό κινητό.*
*Αφετηρία: `97b535f`. Commit: «Stage 05: Retreat archive + official Tenerife copy» (βλ. §10).*

Δύο εργασίες:
1. Τα επίσημα κείμενα της Τενερίφης στην αρχική (μόνο λεκτικά).
2. Πλήρης επανασχεδιασμός της σελίδας `/retreats/`.

**Εκτός scope** (δεν άγγιξα): single retreat pages, άλλες εσωτερικές σελίδες, άλλα sections της αρχικής.

---

## 1. Αρχική: επίσημο περιεχόμενο Τενερίφης
- **Άλλαξε μόνο** το supporting text του Destination Takeover. Νέο κείμενο: «Από τα ηφαιστειακά τοπία του Teide μέχρι τα νερά του Ατλαντικού. Έξι ημέρες εξερεύνησης, κίνησης και ευεξίας.»
- **Ήταν ήδη ίδια με το επίσημο:**
  - τίτλος «Τενερίφη»;
  - ημερομηνίες «10–15 Δεκεμβρίου 2026»;
  - υπότιτλος «Ένα καλοκαίρι μέσα στον χειμώνα.»;
  - CTA «Ανακάλυψε το retreat».
- **Πηγή:** επίσημο προωθητικό περιεχόμενο του Κωνσταντίνου, όπως δόθηκε στο brief του Stage 05 (28/11). Καταγράφεται και στο `retreats.json → _comment / _archive`.
- **Έλεγχος:** η built HTML της αρχικής διαφέρει **μόνο σε αυτή τη γραμμή** (`git diff`).
  - Wrapping του νέου κειμένου (reduced motion, Chrome): 1920 / 1440 / 1366 → 3 γραμμές, 1024 → 4, 768 → 2, 390 → 3, 320 → 4. Χωρίς ορφανές λέξεις και χωρίς overflow.
  - Pixel diff 1440 με το Stage 04: αλλαγή μόνο στο κείμενο (1.1% του section) και στο καρέ του video.
  - Το `cover.region` έγινε κοινό πεδίο `location`. Η αρχική αποδίδει το ίδιο κείμενο.

## 2. Page concept: «Beyond the Destination»
Ένα **editorial travel archive**, όχι κατάλογος πρακτορείου. Η σελίδα είναι ήρεμη και τυπογραφική. Μόνο ένα ταξίδι, το επόμενο, παίρνει μεγάλη φωτογραφία. Τα υπόλοιπα διαβάζονται σαν ευρετήριο περιοδικού.

**Διαφοροποίηση από την αρχική:**
- κανένα fullscreen hero, κανένα κείμενο πάνω σε φωτογραφία, κανένα pin, κανένα Atlantic Green κλείσιμο;
- καμία portrait collection.

**Σειρά:**
1. Εισαγωγή
2. (Σε εξέλιξη)
3. Επερχόμενα (ή empty state)
4. Προηγούμενα
5. Σημείωση
6. Footer

## 3. Sections
| # | Section | Desktop | Mobile |
| --- | --- | --- | --- |
| 01 | **Εισαγωγή** (Linen) | Eyebrow · H1 στις στήλες 1–8 (`--fs-h1`, 56–80px, 2η γραμμή italic Clay) · δεξιά (9–12) το κείμενο και η υπογραφή MOVE. EXPLORE. CONNECT. (Clay meta) · anchor nav ανάμεσα σε δύο hairlines | H1 38px (`--fs-h1`), κείμενο 17px, υπογραφή, anchors σε δύο γραμμές με διαχωριστικό |
| — | **Σε εξέλιξη** (μόνο όταν ισχύει) | Γραμμή: «● ΣΕ ΕΞΕΛΙΞΗ» (Clay) · τίτλος · ημερομηνίες / τοποθεσία · ενημερωτικός σύνδεσμος «Δες το retreat» | Ίδια, στοιβαγμένη |
| 02 | **Επερχόμενα: The Departure Ticket** | Panorama ελεγχόμενου ύψους (`clamp(320px, 52vh, 560px)`, όχι fullscreen). Από κάτω: τίτλος display (στήλες 1–7) │ **σύνθεση ημερομηνιών** (ετικέτα, Didot, τοποθεσία, «6 ημέρες · Ομαδικό ταξίδι») με κάθετη hairline · hairline · υπότιτλος italic Clay + περιγραφή + CTA (1–6) │ «Η εμπειρία» με 4 highlights και λεπτά outline icons (8–12) | Φωτογραφία 4:5 · τίτλος · ημερομηνίες ανάμεσα σε hairlines · υπότιτλος · κείμενο · highlights · CTA |
| — | **2 επερχόμενα** | Το δεύτερο: εικόνα 4:3 αριστερά (1–5), τίτλος H2, ημερομηνίες, υπότιτλος, CTA (7–12) | Μικρότερη κλίμακα, χωρίς μακρύ κείμενο |
| — | **3+ επερχόμενα** | Compact index: ημερομηνίες │ τίτλος │ τοποθεσία │ βέλος. Όλη η γραμμή είναι link | Ημερομηνίες, τίτλος, τοποθεσία, βέλος |
| — | **Empty state** (Warm Sand) | Eyebrow · H2 «Η επόμενη ιστορία / *δεν έχει γραφτεί ακόμη.*» (1–7) │ κείμενο + «Κράτησέ με ενήμερο» (8–12). Compact | Στοιβαγμένο |
| 03 | **Προηγούμενα: The Travel Archive** *(αντικαταστάθηκε στο Stage 05.1 από την Editorial Travel Library, βλ. `STAGE-05.1-REPORT.md`)* | Οριζόντιες εγγραφές με hairlines: αριθμός Clay (1) · φωτογραφία 4:3 (2–5) · ημερομηνίες / τίτλος Didot 24–44px / τοποθεσία (7–11) · διαγώνιο βέλος (12) | Αριθμός + βέλος στην πάνω γραμμή · τετράγωνη φωτογραφία 88–104px αριστερά · κείμενο δεξιά |
| 04 | **Μια μικρή σημείωση** (Linen) | Hairline · eyebrow · H2 με italic Clay (1–7) │ κείμενο + «Επικοινώνησε μαζί μας» (9–12) | Στοιβαγμένο |

**Γιατί αυτές οι επιλογές:**
- **Departure Ticket:** όλη η πληροφορία είναι κάτω από τη φωτογραφία και οργανώνεται με hairlines, σαν σελίδα ταξιδιωτικού εντύπου. Κανένα στοιχείο εισιτηρίου (QR, διάτρηση, boarding pass), καμία κάρτα με σκιά ή γωνίες.
- **Εικόνα του featured:** διαφορετική από την αρχική. Οι Roques de García μπροστά στο Teide, ώστε οι δύο σελίδες να μην επαναλαμβάνονται.
- **Archive:** landscape και near-square φωτογραφίες, άλλες από αυτές της αρχικής (Μαρόκο: άλογα στην παραλία · Σλοβενία: λίμνη Bled). Η Φοινικούντα έχει μόνο δύο αξιοποιήσιμες φωτογραφίες, γι' αυτό μένει το SUP, σε τετράγωνο ή 4:3 crop.

## 4. The Editorial Shift
> **Stage 05.1:** το interaction προσαρμόστηκε στο νέο grid. Τα timings και ο reduced-motion χειρισμός άλλαξαν (`STAGE-05.1-REPORT.md` §5–6).

**Πότε:** hover (μόνο σε συσκευές με `hover: hover` και ακριβή pointer) **και** keyboard focus.

**Τι κινείται:**
- φωτογραφία: `scale(1.07)`, 900ms;
- τίτλος: +6px δεξιά και Clay, 600ms;
- διαγώνιο βέλος: +4px δεξιά και 4px πάνω, Clay, 600ms.

Easing `cubic-bezier(.22,1,.36,1)` (ίδιο με το Travelling Line). Ομαλή επιστροφή.

**Υλοποίηση:** μόνο CSS, μόνο `transform` και `color`.
- Ύψος εγγραφής πριν και μετά: ίδιο (412.31px), χωρίς layout shift.
- Στο mobile η εγγραφή διαβάζεται ολόκληρη χωρίς hover.
- **Μετρήθηκε** (computed): img `matrix(1.07…)`, τίτλος `translate(6px)` + rgb(172, 80, 54), βέλος `translate(4px, -4px)`. Με focus: ίδια.

## 5. Motion
Μόνο από τη Soma Motion Language (`archive.js`, GSAP matchMedia):
- **Masked reveal:** H1 και H2 (expo.out 1.2s).
- **Fade-up:** υποστηρικτικά κείμενα.
- **Clip reveal:** μόνο της featured φωτογραφίας (expo.inOut 1.3s) με ελαφρύ scale 1.08 → 1.
- **Εγγραφές:** fade-in μία-μία, once.
- **Anchors:** smooth scroll (`scrollIntoView`), με focus στον στόχο.

**Δεν υπάρχουν:** pins, scrub, parallax, horizontal scroll.

**Reduced motion:** 0 ScrollTriggers, 0 inline styles, όλα ορατά. Anchors χωρίς smooth.

**Fail-open:** τα αρχικά κρυφά states μπαίνουν μόνο από JS. Χωρίς JS όλα είναι ορατά.

## 6. Data architecture και WordPress
**Μία πηγή:** `retreats.json` (μελλοντικά CPT `retreat` + post meta). Τα κείμενα της σελίδας είναι στο `site.json → archive`.

**Νέα ή κοινά πεδία ανά retreat:**
| Πεδίο | Χρήση | Σημείωση |
| --- | --- | --- |
| `title`, `start`, `end`, `dates`, `duration` | παντού | υπήρχαν |
| `location` | αρχική (Destination), archive, single | **νέο, κοινό** (αντικατέστησε το `cover.region`) |
| `subtitle` | archive (υπότιτλος) | νέο |
| `lead` | archive (περιγραφή), single, meta description | υπήρχε. Τώρα με το επίσημο κείμενο της Τενερίφης |
| `format` | archive meta («Ομαδικό ταξίδι») | νέο, προαιρετικό |
| `highlights[{title, icon, text}]` | archive (τίτλος + icon), single (τίτλος + κείμενο) | υπήρχε. Τίτλοι με τα επίσημα ονόματα, νέο `icon` |
| `archiveImage` | archive | νέο. Fallback: `cover.image` → `images[0]` |
| `cover {image, focus, subtitle, text}` | αρχική | υπήρχε |
| `published`, `status` | παντού | υπήρχε. Τα draft, cancelled και unpublished φιλτράρονται στην πηγή (D-122) |

**Ενιαίος κανόνας ημερομηνιών** (αρχική και archive):
- επερχόμενο: `start > now`;
- σε εξέλιξη: `start ≤ now ≤ end`;
- ολοκληρωμένο: `end < now`.

Το build αποδίδει όλους τους υποψήφιους για κάθε κατάσταση. Το inline script κρατά τους σωστούς με το ρολόι του επισκέπτη, πριν από το πρώτο paint. Έτσι ένα παλιό build δεν δείχνει λάθος κατάσταση.

**WordPress:**
- `archive-retreat.php` με τρία `WP_Query`: επερχόμενα (meta `start` > now, ASC), σε εξέλιξη, ολοκληρωμένα (meta `end` < now, DESC).
- Ομαδοποίηση ανά έτος ή `paginate_links()` όταν χρειαστεί.
- Template parts: `template-parts/archive/{intro, ticket, ongoing, upcoming, empty, past, entry, note}.php`.

## 7. Media
- **Νέο:** `tenerife-teide-roques`, από το `images-generic/Retreat-Tenerife-01_Teide-National-Park.jpg` (2048×1272). AVIF + WebP, 640–2048, LQIP.
  - **Προσωρινό, άγνωστη προέλευση**, αλλά δείχνει τον πραγματικό προορισμό (Εθνικό Πάρκο Teide).
- **Δεν χρησιμοποιήθηκαν** τα υπόλοιπα τρία νέα αρχεία Τενερίφης (whale watching, pilates, spa): δεν θέλαμε feature cards. Το spa μοιάζει με ψηφιακή απόδοση.
- **Τα υπόλοιπα:** υπάρχοντα αυθεντικά assets Soma (`morocco-horses-beach`, `mavrovouni-sup`, `slovenia-lake`).
- Όλα με `width` / `height` και alt στα ελληνικά. Lazy, εκτός από την πρώτη φωτογραφία. Τα originals δεν άλλαξαν.

## 8. QA (Chrome μέσω Playwright · τοπικός server · πραγματική οπτική επιθεώρηση)
| Έλεγχος | Αποτέλεσμα | Κατάσταση |
| --- | --- | --- |
| 15 viewports (1920 → 320) | 0 οριζόντιο overflow, 0 κείμενα < 20px από την άκρη, 1 H1, 0 console messages, 0 σπασμένες εικόνες | Passed |
| Οπτική επιθεώρηση (contact sheets desktop, tablet, 320) | 2 βελτιώσεις: ημερομηνίες σε 2 γραμμές στα 1024 → μικρότερο clamp · στα 320 το «6–11» έμενε μόνο → πιο στενή φωτογραφία, βέλος στη γραμμή του αριθμού, φυσικό wrap | Fixed and retested |
| Δυναμικά σενάρια (12 fixtures, 1440 + 390) | Βλ. πίνακα παρακάτω | Passed |
| Anchor navigation + sticky header | Στόχος 40px κάτω από το header (104 vs 64). Αρχικά 104px κενό (διπλό offset με το `scroll-padding-top`) | Fixed and retested |
| Editorial Shift hover και focus | §4 | Passed |
| Keyboard | Όλα τα links με ορατό outline. Καμία εγγραφή χωρίς όνομα. 0 nested links | Passed |
| Accessible name εγγραφής | Ο αριθμός κολλούσε στην ημερομηνία («036–11…») → `aria-hidden` στον αριθμό | Fixed and retested |
| Active navigation | `aria-current` «Ταξίδια» (header και menu) | Passed |
| Mobile menu σε θέσεις κύλισης | Archive: 4 πλάτη × 4 θέσεις = 16/16 · Αρχική: 3/3 | Passed |
| Reduced motion | 0 ScrollTriggers, 0 inline styles, κείμενα ορατά | Passed |
| SEO | Title «Ταξίδια · Soma Retreat Lab», ελληνική meta description, `noindex` (prototype) διατηρήθηκε, χωρίς structured data | Passed |
| Homepage regression | Pixel diff 1440: αλλαγή μόνο στο κείμενο του προορισμού και στα καρέ των video · 320 / 390 / 768: 0 overflow, 0 κείμενα κοντά στην άκρη | Passed |
| WebKit / Safari, Firefox, πραγματικές συσκευές, screen reader, Lighthouse | — | Not tested |

**Σενάρια σελίδας Ταξίδια** (fixtures `tests/scenarios.mjs`, εκτός `public/`):
| ID | Δεδομένα / ρολόι | Αποτέλεσμα |
| --- | --- | --- |
| A | 1 επερχόμενο | Τενερίφη featured · Προηγούμενα: Μαρόκο, Φοινικούντα, Σλοβενία · anchors και τα δύο |
| U2 | 2 επερχόμενα | Featured + second |
| B | 3 επερχόμενα | Featured + compact index (B3, B2 με χρονολογική σειρά) |
| B2 | 3 επερχόμενα, το 1ο ξεκίνησε | Πλησιέστερο featured, 2ο second, Τενερίφη «Σε εξέλιξη» |
| C | κανένα επερχόμενο | Empty state (Warm Sand), CTA → `/epikoinonia/?retreat=next`, anchor μόνο «Προηγούμενα» |
| D / D2 | σε εξέλιξη (παλιό / νέο build) | Γραμμή «Σε εξέλιξη» + empty state. Η Τενερίφη ούτε στα επερχόμενα ούτε στα προηγούμενα |
| E | ολοκληρώθηκε | Τενερίφη πρώτη στα προηγούμενα (4 εγγραφές) |
| H | κανένα ολοκληρωμένο | Η ενότητα και το anchor «Προηγούμενα» αφαιρούνται |
| CH | μόνο σε εξέλιξη | Σε εξέλιξη + empty state, χωρίς anchors |
| F | draft / ακυρωμένα / unpublished | Δεν εμφανίζονται πουθενά |
| G | 5 ολοκληρωμένα | Και τα 5, νεότερο πρώτο (χωρίς όριο 4) |

**Παρενέργεια από τα κοινά δεδομένα:** η σελίδα Τενερίφης (v2, εκτός scope) δείχνει πλέον αυτόματα την επίσημη περιγραφή (`lead`) και τα επίσημα ονόματα των highlights, επειδή διαβάζει τα ίδια πεδία. Η διάταξή της δεν άλλαξε. Οι υπόλοιπες εσωτερικές σελίδες διαφέρουν μόνο κατά μία κενή γραμμή στο HTML (το include του `archive.js` στο footer).

**Live (28/11, μετά το push του `7341af2`):**
- Η νέα σελίδα, το `archive.js`, τα icons και η νέα φωτογραφία απαντούν 200.
- `X-Robots-Tag: noindex, nofollow`.
- `/docs/…` και `/tests/.out/…` → 404.
- Chrome στο live (1440, 390): 0 overflow, 0 κείμενα κοντά στην άκρη, 0 console messages.
- Mobile menu μετά από κύλιση: 3/3.

## 9. Εκκρεμότητες
- Αισθητική αξιολόγηση της σελίδας από τον Μιχάλη σε desktop και πραγματικό κινητό.
- Επίσημες φωτογραφίες Τενερίφης με γνωστή προέλευση και άδεια (`CLIENT-ASSETS-REQUIREMENTS.md`).
- Οι single retreat pages (links από τη σελίδα) είναι ακόμα σε διάταξη v2. Επόμενο stage.
- Περιγραφές (`subtitle`) για Μαρόκο, Φοινικούντα, Σλοβενία, όταν χρειαστούν για το archive. Σήμερα δεν εμφανίζονται, γιατί δεν υπάρχουν επίσημα κείμενα.
- WebKit / Safari: P-006.

## 10. Git
- `97b535f`: αφετηρία.
- `7341af2`: «Stage 05: Retreat archive + official Tenerife copy» (κώδικας, τεκμηρίωση, screenshots).
- `efc6cda` και το επόμενο: σημειώσεις για τον live έλεγχο.

**Screenshots** (`docs/screenshots/stage-05/`):
- `homepage-tenerife/`: Destination σε 7 μεγέθη;
- `archive/full/` και `archive/top/`: 15 viewports;
- `archive/scenarios/`: 12 σενάρια × 2 μεγέθη;
- `archive/interaction/`: Editorial Shift hover και focus;
- `archive/menu/`: mobile menu μετά από κύλιση.
