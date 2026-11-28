# Stage 05.1 Report · Scalable Travel Archive & Motion Refinement

*28/11/2026 · Κατάσταση: **υλοποιήθηκε και ελέγχθηκε σε Chromium** (οπτικά, και με μετρήσεις κίνησης και recordings). Αναμένει την αξιολόγηση του Μιχάλη σε desktop και πραγματικό κινητό.*
*Αφετηρία: `0682742` (Stage 05). Commit: «Stage 05.1: Editorial Travel Library + motion quality pass» (§11).*

## 1. Τι ζητήθηκε
1. **Νέα διάταξη των προηγούμενων retreats.** Η κατακόρυφη λίστα του Stage 05 **απορρίφθηκε** ως μακροπρόθεσμη λύση: με πολλά retreats η σελίδα γίνεται τεράστια και δύσκολη στην εξερεύνηση. Τη θέση της παίρνει ένα editorial grid που κλιμακώνεται, με pagination και φίλτρο έτους.
2. **Motion Quality Pass σε όλη τη σελίδα «Ταξίδια».** Τα animations ήταν απότομα, άκαμπτα και αισθητικά ανεπαρκή.

**Δεν άλλαξαν** (όπως ζητήθηκε): η αρχική, η εισαγωγή, τα επερχόμενα, το empty state, το κλείσιμο, το header, το menu, το footer, τα κείμενα της Τενερίφης και οι φωτογραφίες άλλων ενοτήτων. Σε αυτά άλλαξε μόνο η κίνηση.

---

## 2. The Editorial Travel Library
**Γιατί grid:** ένα αρχείο είναι οργανωμένο περιεχόμενο. Η επανάληψη του ίδιου component είναι σκόπιμη, σαν συλλογή εξωφύλλων σε ράφι. Είναι το αντίθετο της ασύμμετρης Travel Collection της αρχικής, που αφηγείται.

| Πλάτος | Στήλες | Σημείωση |
| --- | --- | --- |
| < 360px | 1 | Μόνο εκεί: δύο στήλες θα έδιναν εξώφυλλα ≈ 130px και τίτλους κάτω από 20px |
| 360–767px | 2 | Gap 12–16px, τίτλος 20–24px, ημερομηνίες με tracking .1em (το πολύ 2 γραμμές, μετρημένο σε 360 / 375 / 390 / 430) |
| ≥ 768px | 3 | Gap `--gutter`, row gap 64px (96px από 1024). Με 1–2 retreats οι στήλες δεν μεγαλώνουν (το grid μένει 3 στηλών) |

**Component** (`template-parts/archive/entry.html`): **ένα** link ανά εγγραφή, χωρίς nested interactive στοιχεία.
- Εξώφυλλο **4:5** σε σταθερό frame.
- Hairline.
- Ημερομηνίες (meta) και διαγώνιο βέλος στην ίδια γραμμή.
- Τίτλος Didot.
- Τοποθεσία (μόνο όταν υπάρχει στα δεδομένα).

Χωρίς φόντο κάρτας, σκιές, γωνίες, badges, κουμπιά ή περιγραφές.

**Δεδομένα:** τίτλος, ημερομηνίες, `archiveImage`, `location`, URL, όλα από το `retreats.json`. Το έτος είναι το έτος **έναρξης**.

## 3. Pagination
- **9 ανά σελίδα:** 1–3 retreats = μία σειρά, 4–6 = δύο, 7–9 = τρεις, 10+ = pagination.
- **Crawlable URLs, όπως στο WordPress:** `/retreats/`, `/retreats/page/2/`, … Κάθε σελίδα παράγεται ως πλήρες στατικό αρχείο, με δικό της title και canonical, και links με `rel="prev"` / `rel="next"`. Χωρίς JS, τα links απλώς ανοίγουν την άλλη σελίδα.
- **Με JS:** η αλλαγή σελίδας γίνεται στη θέση της.
  - fade out 320ms → εναλλαγή → fade in, με ελαφρύ ανέβασμα 10px (400ms, power3.out);
  - `history.pushState`, με λειτουργικό back / forward;
  - ομαλή επιστροφή στον τίτλο της ενότητας;
  - focus στον τίτλο και ανακοίνωση «Σελίδα X από Y · N ταξίδια» μέσω `aria-live`.

  Τα entry animations της σελίδας **δεν** ξαναπαίζουν.
- **Condensed:** 1 … n−1 n n+1 … τελευταία. Η τρέχουσα σελίδα έχει `aria-current="page"` και λεπτή γραμμή Clay από κάτω. Τα βέλη απενεργοποιούνται στα άκρα.
- **Σελίδα που υπάρχει μόνο τη στιγμή της επίσκεψης** (ένα retreat ολοκληρώθηκε μετά το τελευταίο build): rewrite στο `netlify.toml` προς το `/retreats/`, που διαβάζει τον αριθμό από το URL.
- **Μόνο 9 εικόνες φορτώνουν:** οι κρυφές εγγραφές έχουν `hidden` και `loading="lazy"`, άρα ο browser δεν τις κατεβάζει. Επαληθεύτηκε σε ξεχωριστό test (κρυφό lazy image: 0 requests).

## 4. Φίλτρο έτους
- Εμφανίζεται **μόνο** όταν τα ολοκληρωμένα retreats είναι σε 2+ ημερολογιακά έτη. Σήμερα όλα είναι στο 2026, άρα **δεν εμφανίζεται**.
- **Επιλογές:** «Όλα τα έτη» και τα έτη σε φθίνουσα σειρά, που προκύπτουν αυτόματα.
- Η αλλαγή έτους γυρίζει πάντα στη σελίδα 1. Το έτος μένει στο URL (`?year=2025`), shareable, και δουλεύει μαζί με το pagination (`/retreats/page/2/?year=2025`).
- **Μορφή:** λιτά links Manrope 15px με λεπτή υπογράμμιση Clay για το ενεργό (`aria-current`), touch target 44px. Κανένα άλλο φίλτρο ή search.

## 5. Motion Quality Pass: αιτίες και διορθώσεις
**Αιτίες που βρέθηκαν στον κώδικα του Stage 05:**
1. **Flash πριν από τα reveals.** Οι αρχικές καταστάσεις έμπαιναν με `gsap.from()` όταν έτρεχε το deferred script, δηλαδή **μετά το πρώτο paint**. Το κείμενο εμφανιζόταν, εξαφανιζόταν απότομα και μετά «έμπαινε».
2. **Ίδιο flash στις εγγραφές.** Το `ScrollTrigger.batch` + `gsap.from` στο onEnter: κάθε εγγραφή χανόταν και ξαναεμφανιζόταν.
3. **Καμπύλες που «κόβουν».** `expo.out` (πολύ γρήγορη αρχή) και `expo.inOut` (απότομο μέσο, στο clip της φωτογραφίας).
4. **Στιγμιαία hovers:** αρκετά transitions χρησιμοποιούσαν `var(--sl-ease)`, που ορίζεται μόνο μέσα στο `.soma-link`. Το declaration ήταν άκυρο και το hover γινόταν στιγμιαία (βέλη anchors, βέλη στα index rows).
5. **Γενικός κανόνας reduced motion** στο `main.css` (`*, *::before, *::after { transition-duration: .01ms !important … }`): μηδένιζε κάθε κίνηση, και τις χρωματικές μεταβάσεις, σε όλο το site.

**Που βρέθηκαν στο Motion QA** (μετρήσεις στον browser, §7):
6. Το guard άφηνε τις γραμμές του H1 στα 87px. Το GSAP διάβαζε το CSS `translateY(110%)` ως px.
7. Το zoom του εξωφύλλου γινόταν **στιγμιαία**: ο legacy κανόνας `.js .media img { transition: opacity }` (main.css) νικούσε σε specificity και έσβηνε το transition του transform.
8. Μετά από αλλαγή σε **μικρότερη** σελίδα, το smooth scroll διακοπτόταν και ο τίτλος έμενε πάνω από την οθόνη.

**Διορθώσεις:**
| # | Διόρθωση |
| --- | --- |
| 1, 6 | **Pre-paint guard:** inline script (`html.arc-pre`) + CSS (§20.9) βάζουν τις αρχικές καταστάσεις **πριν** από το πρώτο paint. Το GSAP τις παραλαμβάνει (`y: 0, yPercent: 110`) και κάνει `.to()`. Fail-open: το guard φεύγει μόνο του μετά από 2.5″ |
| 2 | Οι εγγραφές κρύβονται μία φορά στην αρχή, εκτός οθόνης, και εμφανίζονται με `gsap.to` (0.9s, stagger 0.08) |
| 3 | `power3.out` για τυπογραφία και fades (0.8–0.9s). `power2.inOut` 1.05s για το clip της featured φωτογραφίας, με scale 1.06 → 1 σε 1.4s |
| 4 | Νέο κοινό token `--ease-soma: cubic-bezier(.22,1,.36,1)`. Όλα τα transitions της σελίδας είναι στα **default states**, ώστε enter και leave να είναι εξίσου ομαλά |
| 5 | Ο γενικός κανόνας αφαιρέθηκε. Αντικαταστάθηκε από κανόνες ανά interaction (§6) |
| 7 | `.arc-entry__media .media img` (υψηλότερη specificity): `transition: opacity .9s, transform 760ms` |
| 8 | Μετά την εναλλαγή: `ScrollTrigger.refresh()` στο επόμενο frame και ένα ομαλό `scrollTo` προς τον τίτλο. Μετρήθηκε συνεχής κίνηση μέχρι τα 104px σε ≈ 650ms |

**Χρόνοι (τελικοί):**
| Κίνηση | Τιμή |
| --- | --- |
| Anchors και links | 280ms (χρώμα) |
| Βέλη | 450ms |
| Travelling Line | 550 / 500ms (αμετάβλητο) |
| Zoom εξωφύλλου | 760ms |
| Τίτλος εγγραφής | 560ms |
| Βέλος εγγραφής | 460ms |
| Reveals τίτλων | 900ms |
| Reveal φωτογραφίας | 1050ms |
| Pagination | 320ms out + 400ms in |
| Φίλτρο / pager | 280ms (χρώμα) + 420–450ms (γραμμή, βέλη) |

**The Editorial Shift** (grid):
- zoom 1.075;
- τίτλος +5px και Clay (4.8:1 σε Linen);
- βέλος (3px, −3px).

Μόνο transform και χρώμα: το ύψος της εγγραφής μένει σταθερό (649px πριν, κατά και μετά). Hover μόνο σε fine pointer και `:focus-visible`.

**The Travelling Line:** η ίδια υλοποίηση σε όλα τα CTA της σελίδας. Το traveller κινείται ομαλά και επιστρέφει ομαλά (§7).

## 6. Reduced motion (ανά interaction)
**Μένουν ενεργά:**
- αλλαγές χρώματος (hover links, τίτλος εγγραφής → Clay);
- υπογραμμίσεις φίλτρου και pager;
- **The Travelling Line**, σε όλο το site, και στην αρχική (ήταν 1ms);
- μικρά βέλη (2–4px);
- fade της βιβλιοθήκης στο pagination (200ms).

**Ηπιότερες παραλλαγές:**
- reveals μόνο με **opacity** (0.6–0.8s, χωρίς μετατόπιση, clip ή zoom);
- κανένα zoom εξωφύλλου, καμία μετατόπιση τίτλου;
- anchors χωρίς smooth scroll.

**Mobile menu** (κοινό component): με reduced motion έκανε **στιγμιαίο** άνοιγμα και κλείσιμο. Τώρα κάνει fade 260ms, χωρίς slide και χωρίς stagger. Το `main.js` περιμένει 280ms πριν βάλει `hidden`.

**Legacy εσωτερικές σελίδες:** τα hover zooms (`.strip`, `.card`, `.masonry`), το breathing dot και το skip link μένουν χωρίς κίνηση.

**Επίδραση στην αρχική:** με reduced motion, τα CTA και το menu έχουν πλέον ήπια κίνηση αντί για στιγμιαία. Στην κανονική λειτουργία **δεν άλλαξε τίποτα** (pixel diff, §8).

## 7. Motion QA (μετρήσεις στον browser, όχι μόνο screenshots)
Δείγματα υπολογισμένων τιμών (computed styles) ανά ~60ms, σε Chrome 1440×900, κανονική λειτουργία και reduced motion. Επιπλέον, **τρία recordings** (`screenshots/stage-05.1/recordings/`).

| Έλεγχος | Αποτέλεσμα | Κατάσταση |
| --- | --- | --- |
| H1 στο πρώτο paint | Κρυμμένο από το πρώτο δείγμα (235ms), μετά ομαλή άνοδος 87 → 12 → 2 → 0px ως τα ≈ 1000ms. Κανένα flash | Fixed and retested |
| Editorial Shift, mouse enter | scale 1.001 → 1.033 → 1.05 → 1.061 → … 1.075 · x 0 → 2.7 → 3.9 → … 5px · χρώμα (36,44,40) → (172,80,54) σταδιακά · ύψος 649 σταθερό | Fixed and retested |
| Editorial Shift, mouse leave | Συμμετρική, ομαλή επιστροφή (1.075 → 1.043 → 1.025 → … 1.002) | Passed |
| Γρήγορες κινήσεις ποντικιού (12 enter/leave ανά 70ms) | Όλα επιστρέφουν στην αρχική κατάσταση, χωρίς κολλημένα transforms | Passed |
| Travelling Line (enter / leave) | 0 → 39 → 121 → … 151px και 151 → 80 → 37 → … 0, ομαλά. Ίδια με reduced motion | Passed |
| Reverse scroll (μέχρι κάτω και πάλι πάνω) | 0 κρυμμένα στοιχεία, 0 εναπομείναντα inline transforms, τα reveals δεν ξαναπαίζουν | Passed |
| Pagination (κανονική) | opacity 1 → 0.31 → 0.07 → 0 → εναλλαγή (300ms) → 0.57 → 0.89 → 1 · ομαλή κύλιση στον τίτλο · focus στον τίτλο · URL `/retreats/page/3/` | Fixed and retested |
| Pagination (reduced) | opacity 1 → 0 → 1 σε ≈ 250ms, χωρίς κύλιση πέρα από το απαραίτητο | Passed |
| Reduced motion, intro | opacity 0 → .32 → .71 → .95 → 1, χωρίς μετατόπιση | Passed |
| Reduced motion, hover | Χρώμα σταδιακά, χωρίς zoom ή μετατόπιση | Passed |
| Mobile menu με reduced motion (αρχική) | Άνοιγμα 0 → .49 → .91 → 1, κλείσιμο 1 → .34 → .09 → 0 → `hidden`, χωρίς αλλαγή scroll | Fixed and retested |
| Anchor navigation | Ομαλή κύλιση, στόχος 40px κάτω από το header, focus στον στόχο | Passed |
| Touch scroll στο mobile (recording) | Reveals ομαλά, χωρίς κενά ή desktop artifacts. Menu μετά από κύλιση OK | Passed |
| Console | 0 errors / warnings σε όλα τα σενάρια | Passed |

**Recordings:**
- `archive-desktop-motion.mp4`: φόρτωση, anchors, featured, βιβλιοθήκη, γρήγορα hovers, CTA, reverse scroll.
- `archive-library-pagination.mp4`: fixture 20 retreats, έτος → σελίδα → back → «Όλα» → σελίδα 3.
- `archive-mobile-scroll.mp4`: 390px, πλήρης κύλιση και menu.

**Σημείωση:** μετά από αλλαγή σελίδας, οι φωτογραφίες της νέας σελίδας εμφανίζονται πρώτα ως LQIP και καθαρίζουν μόλις φορτώσουν (fade 0.9s). Είναι η ίδια συμπεριφορά με όλο το site και φαίνεται στο recording.

## 8. Visual QA και homepage regression
| Έλεγχος | Αποτέλεσμα | Κατάσταση |
| --- | --- | --- |
| 15 viewports (1920 → 320), πραγματικά δεδομένα | 0 overflow, 0 κείμενα < 20px από την άκρη, 1 H1, 0 κρυμμένα κείμενα, 0 σπασμένες εικόνες, 0 console messages | Passed |
| Οπτική επιθεώρηση (contact sheets 1920 / 1440 / 1024 / 820 / 768 / 430 / 390 / 360 / 320) | 2 διορθώσεις: το φίλτρο έτους εμφανιζόταν με ένα μόνο έτος (το `display: grid` νικούσε το `hidden`) · ημερομηνίες σε 3 γραμμές στα 360 (→ tracking .1em, πλέον ≤ 2) | Fixed and retested |
| Fixtures 20 και 50 (1440, 390) | Σωστό grid, φίλτρο 2026 → 2022, pager με ellipsis | Passed |
| Αρχική, pixel diff 1440 (Stage 05 → 05.1) | 0.00% σε όλα τα sections, εκτός από τα καρέ των video (hero, Memory Wall) | Passed |
| Αρχική 320 / 390 / 768 | 0 overflow, 0 κείμενα κοντά στην άκρη, 0 console messages · menu μετά από κύλιση OK | Passed |
| WebKit / Safari, Firefox, πραγματικές συσκευές, screen reader, Lighthouse | — | Not tested |

## 9. Δυναμικά σενάρια (fixtures `tests/scenarios.mjs`, εκτός `public/`)
| Fixture | Αποτέλεσμα |
| --- | --- |
| L0 | Η ενότητα και το anchor «Προηγούμενα» αφαιρούνται |
| L1 / L2 / L3 | 1 / 2 / 3 εξώφυλλα σε μία σειρά, χωρίς pager και φίλτρο, χωρίς μεγέθυνση |
| L6 / L9 | 2 / 3 σειρές, χωρίς pager |
| L10 | Pager 1 2 · σελίδα 2 με 1 εγγραφή · χωρίς φίλτρο (όλα στο 2026) |
| L20 | 3 σελίδες · φίλτρο Όλα / 2026 / 2025 · `?year=2025` → σελίδα 1 από 2 · deep link `/retreats/page/2/?year=2025` OK · back / forward OK |
| L50 | 6 σελίδες · `1 2 … 6`, `1 2 3 … 6`, `1 … 5 6` · φίλτρο 2026 → 2022 · σωστή χρονολογική σειρά |
| A–G, U2, H, CH (Stage 05) | Αμετάβλητη συμπεριφορά επερχόμενων, σε εξέλιξη και empty state |

## 10. Αρχιτεκτονική και WordPress
- **Build:** `build.mjs` παράγει το `/retreats/page/N/` για κάθε σελίδα (9 ανά σελίδα). Οι εγγραφές εκτός σελίδας έχουν `hidden`.
- **Inline script:** κοινός κανόνας ημερομηνιών + `somaLibrary` (σελίδα και έτος από το URL, pager, φίλτρο). Τρέχει πριν από το paint.
- **`archive.js`:** in-place αλλαγές, history, motion.
- **WordPress:** `archive-retreat.php` με main query `posts_per_page = 9`, `paginate_links()` για `/retreats/page/N/`, `?year=` → meta query στο `start`. Το ίδιο markup των template parts.
- **Gotchas που καταγράφηκαν:**
  - Το legacy `main.js` γράφει σε κάθε `[data-count]`.
  - Το footer script γράφει σε κάθε `[data-year]`.

  Γι' αυτό τα attributes είναι `data-countlabel` / `data-retreat-year` / `data-filter-year`.

## 11. Git και αρχεία
- **Commits:**
  - `b542683`: «Stage 05.1: Editorial Travel Library + motion quality pass».
  - `dd19f5d`: μια σελίδα εκτός εύρους (π.χ. `/retreats/page/7/`) διορθώνει το URL στη σελίδα που φαίνεται.
- **Live (28/11, μετά το `dd19f5d`):**
  - Chrome 1440 / 390: 0 overflow, 0 console messages.
  - Motion samples ίδια με τα τοπικά (intro, Editorial Shift enter / leave, reduced motion).
  - Mobile menu μετά από κύλιση: 3/3.
  - Το `/retreats/page/4/` πηγαίνει στο `/retreats/`.
  - `/docs/…` και `/tests/.out/…` → 404.
- **Αρχεία:**
  - `build.mjs`, `netlify.toml`;
  - `src/templates/archive-retreat.html`, `src/template-parts/archive/{past,entry}.html`, `src/data/site.json`;
  - `public/assets/css/v3.css` (§20.6, §20.8, §20.9, `--ease-soma`, menu reduced), `public/assets/css/main.css` (reduced motion);
  - `public/assets/js/archive.js`, `public/assets/js/main.js`;
  - `tests/scenarios.mjs` (L0…L50).
- **Screenshots και recordings:** `docs/screenshots/stage-05.1/`.

## 12. Motion Quality Pass: υποχρεωτικό από εδώ και πέρα
Από το Stage 05.1, **κάθε νέα σελίδα** περνά Motion QA πριν παραδοθεί:
- δείγματα computed τιμών για enter / leave / rapid hover / reverse scroll / reduced motion;
- recording;
- έλεγχος ότι τα transitions είναι στα default states;
- κανένα `gsap.from` μετά το πρώτο paint;
- κανένα CSS variable εκτός scope.

Καταγράφηκε στο `DESIGN-SYSTEM.md` §14 και §19.

## 13. Εκκρεμότητες
- Αξιολόγηση της σελίδας από τον Μιχάλη σε desktop και πραγματικό κινητό.
- Safari / WebKit (P-006), Firefox, πραγματικές συσκευές, screen reader.
- Single retreat pages: δεν ξεκίνησαν.
