# Homepage QA Report · Stage 04

*28/11/2026 · Αρχική σελίδα (`/`) · Reference commit `7a38663` · Fixes: «Stage 04 checkpoint 1» (`2adaed6`)*

**Status labels:**
- **Passed:** ελέγχθηκε και πέρασε χωρίς αλλαγή.
- **Fixed and retested:** βρέθηκε πρόβλημα, διορθώθηκε και ξαναελέγχθηκε.
- **Pending client content:** περιμένει υλικό από τον πελάτη.
- **Pending approval:** περιμένει απόφαση του Μιχάλη.
- **Not tested:** δεν ελέγχθηκε.

---

## 1. Μέθοδος και εργαλεία
- **Browser:** Google Chrome (Chromium) μέσω `playwright-core` 1.48.2, headless.
  - Mobile emulation: `isMobile`, `hasTouch`.
  - Τοπικός static server του `public/` (ίδια αρχεία με το Netlify).
- **Script-based checks** (DOM, computed styles, PerformanceObserver, Resource Timing, CSS coverage), συν **πραγματική οπτική επιθεώρηση** των screenshots: full page, ανά section, viewport states.
- **Ιδιωτικά, μη δημοσιευμένα fixtures** για τα δυναμικά σενάρια (§5).

**Περιορισμοί:**
- **WebKit / Safari: Not tested.** Ο Playwright WebKit δεν είναι εγκατεστημένος και το download χρειάζεται ρητή έγκριση (P-006).
- **Firefox: Not tested.**
- **Πραγματικές συσκευές: Not tested.**
- **Screen readers: Not tested.**
- **Lighthouse: Not tested** (δεν είναι εγκατεστημένο). Οι τιμές της §6 είναι lab μετρήσεις με PerformanceObserver, όχι Lighthouse scores, και όχι field Core Web Vitals.
- **Contrast:** κείμενο πάνω σε φωτογραφίες δεν μετριέται αυτόματα.

---

## 2. Visual consistency audit (ανά ενότητα)
| # | Ενότητα | Τι εξετάστηκε | Εύρημα | Κατάσταση |
| --- | --- | --- | --- | --- |
| 1 | Header & navigation | Ύψος 64/60, στοίχιση logo / links, hairline, burger | Συνεπές σε όλα τα viewports | Passed |
| 2 | Asymmetric Split Hero | 35/65, κάθετο κέντρο, Expanding Frame σε 5 desktop ύψη, mobile 4:5 | Στα 320 το eyebrow άφηνε ορφανό «RETREATS» | **Fixed and retested** (wrap) |
| 3 | Destination Takeover | Ανάσα Linen 32–80px, τίτλος, aside, focus mobile | Στα 320–390 ο υπότιτλος άφηνε ορφανό «χειμώνα.» | **Fixed and retested** (wrap) |
| 4 | More Than a Journey | Collage, ambient frame, body, CTA | Συνεπές | Passed |
| 5 | Living Canvas | Pin, transitions 1→2→3, HUD, mobile κάρτες | 3ο κεφάλαιο στα 320: ορφανό «ΕΜΠΕΙΡΙΕΣ» και ανισόρροπο κείμενο | **Fixed and retested** (wrap + non-breaking « · ») |
| 6 | Travel Collection | Frames, meta, controls μόνο σε overflow | Συνεπές | Passed |
| 7 | Human Portraits | Placeholders, Warm Sand, contrast | Placeholders αναγνωρίσιμα | Passed · **Pending client content** (πορτρέτα) |
| 8 | Memory Wall | Θέσεις, captions, φράση, video toggle | Συνεπές | Passed |
| 9 | Personal Invitation | Atlantic Green, H2 scale, δυναμικό CTA | Συνεπές | Passed |
| 10 | Footer | 4 στήλες, placeholders ως κείμενο, credit | Συνεπές | Passed · **Pending client content** (email). Τηλέφωνο επιβεβαιωμένο (28/11) |

**Συνοχή:** χρώματα, gutters, κάθετος ρυθμός, H2 hierarchy και CTA είναι ενιαία. Ελέγχθηκαν με computed styles (§3) και οπτικά. Οι editorial ασυμμετρίες έμειναν ως είχαν (σκόπιμες, `DESIGN-SYSTEM.md` §18).

## 3. Typography
| Έλεγχος | Αποτέλεσμα | Κατάσταση |
| --- | --- | --- |
| Συνεπής H2 hierarchy | Και τα 5 section H2 έχουν ίδιο μέγεθος ανά πλάτος (28 / 29 / 36 / 47 / 57 / 64px) | Passed |
| Δυσανάλογα μεγάλοι τίτλοι | Μόνο τα display titles πάνω σε εικόνα, σκόπιμα (§18 του DS) | Passed |
| Ορφανές λέξεις / ανεπιθύμητα breaks | 3 περιπτώσεις στα 320–375 | **Fixed and retested** |
| Ελληνικοί χαρακτήρες και τόνοι | Σωστοί σε Didot και Manrope. Κεφαλαία meta χωρίς τόνους μέσω `lang="el"` | Passed |
| Πραγματικό italic | `GFS Didot 400 italic` φορτώνει (document.fonts) | Passed |
| Fallbacks | Metric-matched. CLS φόρτωσης 0 | Passed |
| Wrapping σε μικρές οθόνες | Κανένα κείμενο < 20px από την άκρη, σε 320–430 | Passed |

Πλήρης πίνακας tokens: `DESIGN-SYSTEM.md` §4.

## 4. Responsive visual QA
**15 viewports + landscape:** full page, sections και viewport states. Οπτική επιθεώρηση από contact sheets.

| Ομάδα | Viewports | Page overflow | Κείμενα < 20px από άκρη | Οπτικό | Κατάσταση |
| --- | --- | --- | --- | --- | --- |
| Desktop | 1920×1080, 1440×900, 1366×768, 1366×650, 1280×720 | 0 | 0 | Συνεπές. 2 pins σε όλα, χωρίς κενά από pin spacers | Passed |
| Tablet | 1024×768, 820×1180, 768×1024 | 0 | 0 * | Συνεπές | Passed |
| Mobile | 320×568, 360×640, 375×667, 390×844, 393×852, 412×915, 430×932 | 0 | 0 | Συνεπές, κανένα desktop motion artifact | Passed (μετά τα wrap fixes) |
| Landscape | 844×390 | 0 | — | Hero frame 844×250 | Passed |
| Mobile menu | 320, 360, 390, 430 | 0 | 0 | Linen, burger, contact row σε μία γραμμή | Passed |

\* Στα 1024 το script βρίσκει το κείμενο του hero στο −25px, γιατί κάνει snapshot **στη μέση της εισαγωγικής κίνησης**. Σε ηρεμία (screenshot μετά από 2.5″) η στήλη είναι στα 20–342px.

**Before / after:**
- `screenshots/stage-04/reference/` και `final/`.
- Desktop pixel diff: διαφορές **μόνο** στο τρέχον καρέ του video.
- Mobile: διαφορές μόνο στα σημεία αλλαγής γραμμής της §2.

## 5. Dynamic retreat scenarios
Fixtures: `tests/scenarios.mjs` → `tests/.out/<id>/`.
- Gitignored, εκτός `public/`, **δεν δημοσιεύονται**.
- Το ρολόι του επισκέπτη μετατοπίζεται με init script (κρατά το ρολόι σε κίνηση, για να τρέχει και το GSAP).
- Έλεγχος στα 1440×900 και 390×844.

| ID | Σενάριο | Build / ρολόι επισκέπτη | Destination | Collection (σειρά) | Invitation CTA | ScrollTriggers / pins / overflow / errors | Κατάσταση |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A | Ένα επερχόμενο | 28/11 / 28/11 | Τενερίφη → `/retreats/tenerife-2026/` | Μαρόκο, Φοινικούντα, Σλοβενία | «Έλα μαζί μας» → Τενερίφη | 28 / 2 / όχι / 0 | Passed |
| B | Τρία επερχόμενα | 28/11 / 28/11 | Τενερίφη (το πλησιέστερο, ενώ στο JSON δεν είναι πρώτο) | ίδια | → Τενερίφη | 28 / 2 / όχι / 0 | Passed |
| B2 | Τρία επερχόμενα, **παλιό build**, μετά την αναχώρηση της Τενερίφης | 28/11 / 11/12 | ΔΟΚΙΜΗ B3 (επόμενο σε χρόνο, όχι σε σειρά JSON) | ίδια | → B3 | 28 / 2 / όχι / 0 | Passed |
| C | Κανένα επερχόμενο | 28/11 / 28/11 | **Αφαιρείται** (κανένα κενό container) | ίδια | «Κράτησέ με ενήμερο» → `/epikoinonia/?retreat=next` | 25 / 2 / όχι / 0 | Passed |
| D | Σε εξέλιξη (παλιό build) | 28/11 / 12/12 | Αφαιρείται | **Χωρίς** Τενερίφη | Fallback | 25 / 2 / όχι / 0 | Passed |
| D2 | Σε εξέλιξη (νέο build) | 12/12 / 12/12 | Αφαιρείται | Χωρίς Τενερίφη | Fallback | 25 / 2 / όχι / 0 | Passed |
| E | Ολοκληρώθηκε | 20/12 / 20/12 | Αφαιρείται | **Τενερίφη πρώτη**, μετά Μαρόκο, Φοινικούντα, Σλοβενία (4) | Fallback | 25 / 2 / όχι / 0 | Passed |
| F | Draft, ακυρωμένο, unpublished (μελλοντικά και παρελθοντικά) | 28/11 / 28/11 | Πριν: «ΔΟΚΙΜΗ DRAFT». **Μετά: Τενερίφη** | Κανένα draft ή ακυρωμένο | Πριν: → draft. **Μετά: → Τενερίφη** | 28 / 2 / όχι / 0 | **Fixed and retested** |
| G | 5 ολοκληρωμένα | 28/11 / 28/11 | Τενερίφη | **4**: ΔΟΚΙΜΗ ΝΕΟ, Μαρόκο, Φοινικούντα, Σλοβενία (το παλαιότερο κόβεται) | → Τενερίφη | 28 / 2 / όχι / 0 | Passed |

**Επιβεβαιώσεις:**
- Επιλέγεται το **χρονικά** πλησιέστερο retreat.
- Τα timezones σέβονται τα offsets του JSON: `start` +02:00, `end` +00:00 για την Τενερίφη.
- Σε εξέλιξη σημαίνει **ούτε** επερχόμενο **ούτε** ολοκληρωμένο.
- Στο C/D/E η αρχική μένει αισθητικά πλήρης: hero → φιλοσοφία (`screenshots/stage-04/scenarios/viewport/`).
- Η αλλαγή κατάστασης με τον χρόνο γίνεται χωρίς νέο build (B2, D, E).
- **Ορφανά ScrollTriggers:** όχι. Ο αριθμός μειώνεται ακριβώς κατά τα 3 triggers του Destination.

## 6. Performance (lab, Chrome, PerformanceObserver, 3 runs ανά προφίλ)
**Συνθήκες:**
- τοπικός server, cold cache ανά run;
- «throttled»: 9 Mbps down, 1.5 Mbps up, RTT 60ms, CPU 4× slower (CDP);
- **δεν** είναι Lighthouse και **δεν** είναι field data.

| Προφίλ | FCP (ms) | LCP (ms) · στοιχείο | CLS φόρτωσης | CLS με πλήρη κύλιση (πριν → μετά το fix) | Transfer | Requests |
| --- | --- | --- | --- | --- | --- | --- |
| Desktop 1440, local | 1728 / 232 / 256 | 1828 / 632 / 588 · H1 hero | 0 / 0 / 0.016 ¹ | 0.075–0.081 → **0.017–0.032** | ≈ 3.8 MB | 36 |
| Mobile 390, local | 300 / 272 / 256 | 300 / 272 / 256 · hero poster | 0 | 0 → 0 | 3.3–3.9 MB | 37 |
| Desktop 1440, throttled | 1676 / 1056 / 940 | **3660 / 1056 / 3224** · hero video ² | 0 | 0.081–0.084 → **0.017–0.022** | 3.0–6.0 MB ³ | 36–38 |
| Mobile 390, throttled | 1004 / 880 / 912 | 1004 / 880 / 912 · hero poster | 0 | 0 → 0 | 2.5–3.5 MB | 37 |

1. Ένα από τα 3 runs. Σε 4 επιπλέον runs φόρτωσης χωρίς κύλιση: 0.
2. Στο desktop, όταν το hero video αποδίδει το πρώτο καρέ του (μεγαλύτερο από το poster), γίνεται το τελικό LCP. Με αυτό το προφίλ αυτό συμβαίνει στα ≈ 3.2–3.7″. Το poster εμφανίζεται νωρίτερα (FCP ≈ 1″). **Δεν άλλαξε** στο Stage 04 γιατί αφορά τη στρατηγική του hero video: πρόταση P-011.
3. Το μέγεθος εξαρτάται από το πόσο από το hero video κατεβαίνει πριν τελειώσει η μέτρηση (range requests).

**Έλεγχοι στρατηγικής:**
| Έλεγχος | Αποτέλεσμα | Κατάσταση |
| --- | --- | --- |
| Hero poster preload με σωστά `sizes` | Πριν: preload 1920w ενώ η εικόνα ζητούσε 960w (warning). Μετά: ίδια `sizes` | **Fixed and retested** |
| Poster images, AVIF/WebP, srcset, `width`/`height` | Όλα παρόντα. 0 εικόνες χωρίς διαστάσεις | Passed |
| Lazy loading κάτω από το fold | 12 lazy, 3 eager | Passed |
| Video preload / compression | hero `metadata` (1280 / 1920 με `media`), ambient `none` + poster. MP4 H.264 | Passed |
| Offscreen pause / ανενεργά video κεφαλαίων | Παύση εκτός οθόνης. Τα κεφάλαια είναι εικόνες, όχι video | Passed |
| Font loading | Self-hosted, swap, preload μόνο του Didot | Passed |
| Render-blocking | `main.css` + `v3.css` (συνολικά ≈ 100 KB uncompressed). JS όλα `defer` | Passed (σημείωση P-005) |
| Unused CSS | Coverage στην αρχική: main.css **8%**, v3.css **51%** | Pending approval (P-005) |
| Unused JS / duplicate listeners | Δεν μετρήθηκε αξιόπιστα (το JS coverage του εργαλείου δεν έδωσε τιμές). Static review: κανένα διπλό init (matchMedia contexts) | Not tested (μέτρηση) |
| Console errors / warnings | Πριν: 5 GSAP warnings + 1 preload warning. Μετά: **0** (1440, 1024, 390) | **Fixed and retested** |
| Layout shift στο scroll (desktop) | Scrim του hero σε `bottom/left/right` | **Fixed and retested** (D-127) |

## 7. Motion & interaction
| Έλεγχος | Αποτέλεσμα | Κατάσταση |
| --- | --- | --- |
| Reverse scroll (πάνω → κάτω → πάνω) | Ίδια κατάσταση στην κορυφή. Το pixel diff δείχνει μόνο το καρέ του video | Passed |
| Γρήγορο άλμα στη μέση του Living Canvas | Σωστό κεφάλαιο (02), HUD 02/03 | Passed |
| Pin lengths ανά ύψος | Hero 0.7vh, canvas 1.3vh σε 1366×650 / 1280×720 / 1440×900 / 1920×1080 | Passed |
| Breakpoint switch desktop → 390 → desktop | 390: 0 pins, page width 390. Πίσω: 2 pins, χωρίς overflow, 0 errors | Passed |
| Stale transforms / inline styles | Στην κορυφή όλα `translate(0,0)`, κανένα κολλημένο offset | Passed |
| Reduced motion (1440, 390) | 0 ScrollTriggers, 0 pins, βίντεο σε παύση, 0 αόρατα κείμενα | Passed |
| Mobile menu: rapid taps 1 / 2 / 5 / 7 | Η τελική κατάσταση συμφωνεί πάντα (aria, class, lock, label) | Passed |
| Menu: Escape | Κλείνει, το focus επιστρέφει στο toggle | Passed |
| Hero film: 9 γρήγορα clicks | Συνεπές `aria-pressed`, label και `paused` | Passed |
| Ambient video: 6 clicks, εκτός και πίσω στην οθόνη | Παύση εκτός οθόνης, συνέχεια όταν επιστρέφει. Η χειροκίνητη παύση γίνεται σεβαστή | Passed |
| Easing / timing | Καταγράφηκαν (DS §14). Καμία αλλαγή διάρκειας | Passed |

## 8. Accessibility (στόχος WCAG 2.2 AA · scripted + keyboard, όχι πλήρες audit)
| Έλεγχος | Αποτέλεσμα | Κατάσταση |
| --- | --- | --- |
| `lang="el"`, title | Ναι | Passed |
| Landmarks | header, nav ×3 με ονόματα (κύρια, κινητού, κεφάλαια) + 2 footer nav (`aria-labelledby`), 1 main, 1 footer | Passed |
| Ένα H1 / ιεραρχία | 1 H1 → H2 ανά ενότητα → H3 κεφάλαια | Passed |
| Skip link | «Μετάβαση στο περιεχόμενο» → `#main` (υπάρχει) | Passed |
| Keyboard / focus order / focus visible | 29 (desktop) και 26 (mobile) tab stops, **όλα** με ορατό outline, όλα στην οθόνη όταν έχουν focus | Passed |
| Accessible names | 0 controls χωρίς όνομα. Links καρτών: «036–11 Οκτωβρίου 2026 Μαρόκο» | **Fixed and retested** («Μαρόκο, 6–11 Οκτωβρίου 2026») |
| Alt text | 0 εικόνες χωρίς `alt`. Μόνο το poster του hero έχει `alt=""` (decorative, το video έχει `aria-label`) | Passed |
| Contrast σε συμπαγή φόντα | 0 αποτυχίες (υπολογισμός από computed colors) | Passed |
| Contrast πάνω σε εικόνες | Τοπική σκίαση, οπτικός έλεγχος | Not tested (μέτρηση) |
| Video controls | Και τα 3 video έχουν pause/play, `aria-label`, χωρίς ήχο, χωρίς autoplay με reduced motion | Passed |
| Mobile menu a11y | aria-expanded/label, focus loop, Escape, scroll lock | Passed στην κορυφή της σελίδας. **Μετά από κύλιση: bug** (το burger έφευγε από την οθόνη), που ο Μιχάλης βρήκε σε κινητό · **Fixed and retested** (§12) |
| Touch targets (2.5.8) | Όλα ≥ 24px. Το credit link (20px ύψος) είναι inline σε πρόταση, άρα εξαιρείται | Passed |
| Text zoom 200% | Πριν: στο desktop το κείμενο του hero ξεχείλιζε 160px. Μετά: το hero μεγαλώνει, χωρίς overflow | **Fixed and retested** |
| Reflow 320px | 0 overflow | Passed |
| Duplicate IDs | 0 | Passed |
| Screen reader (NVDA / VoiceOver) | — | Not tested |

**Δεν δηλώνεται πλήρης WCAG compliance.** Τα παραπάνω είναι scripted και keyboard έλεγχοι σε Chrome.

## 9. SEO & technical readiness
| Στοιχείο | Τρέχουσα τιμή | Κατάσταση | Στο launch |
| --- | --- | --- | --- |
| Title | «Soma Retreat Lab · Wellness retreats» | Passed | Ίσως με λέξη-κλειδί στα ελληνικά (πρόταση) |
| Meta description | Ελληνικό, 104 χαρακτήρες | Passed | — |
| **Robots** | `noindex, nofollow` (meta, όλες οι σελίδες) + `X-Robots-Tag` (netlify.toml) | **Fixed** (προστέθηκε). Επαλήθευση στο live: STAGE-04 §6 | **Αφαίρεση και των δύο** (`site.json → prototype: false`, block στο netlify.toml) |
| Canonical | `https://soma-retreat-lab.netlify.app/…` (`site.url`) | Passed για το prototype | Αλλαγή του `site.url` στο τελικό domain (WP: αυτόματο) |
| Open Graph | type, site_name, title, description, image (hero poster 1920), locale `el_GR` | Passed | Νέα OG εικόνα από το brand film / πραγματική φωτογραφία (1200×630) |
| Twitter cards | Καμία | — | Προαιρετικά `summary_large_image` |
| Favicon | SVG (`favicon.svg`) | Passed | + PNG / apple-touch-icon 180px |
| Headings / alt / links | Βλ. §8. Όλα τα internal links είναι `<a href>`, 11 μοναδικά, όλα 200 | Passed | — |
| `lang` | `el` | Passed | — |
| Structured data | Κανένα (σκόπιμα: δεν υπάρχουν επιβεβαιωμένα στοιχεία επιχείρησης) | Passed | Organization / Event μόνο με επιβεβαιωμένα στοιχεία |
| robots.txt / sitemap.xml | Δεν υπάρχουν (σκόπιμα για το prototype) | Passed | WordPress core sitemap (`wp-sitemap.xml`) + robots.txt με το sitemap |

## 10. Navigation & page architecture (πραγματική κατάσταση)
| Σελίδα | URL | Στην αρχική από | Κατάσταση |
| --- | --- | --- | --- |
| Αρχική | `/` | Logo | **v3, ολοκληρωμένη** (Stage 01–04) |
| Ταξίδια (archive) | `/retreats/` | Header, menu, hero CTA, Collection CTA, footer | Διάταξη v2 με header και footer v3. **Δεν είναι ολοκληρωμένη** |
| Single retreat | `/retreats/<slug>/` | Destination, Invitation, Collection | Διάταξη v2. Φόρμα ενδιαφέροντος. **Δεν είναι ολοκληρωμένη** |
| Το Soma | `/omada/` | Header, menu, Philosophy CTA, People CTA, footer | Διάταξη v2, χωρίς πορτρέτα. **Δεν είναι ολοκληρωμένη** |
| Συχνές ερωτήσεις | `/praktika/` (σελίδα «Πρακτικά») | Footer | Διάταξη v2, περιεχόμενο προς επιβεβαίωση. **Δεν είναι ολοκληρωμένη** |
| Επικοινωνία | `/epikoinonia/` | Header, menu, Invitation fallback, footer | Διάταξη v2, Netlify form. Το email έγινε απλό κείμενο. **Δεν είναι ολοκληρωμένη** |
| Όροι συμμετοχής | `/oroi-symmetochis/` | Footer | Πρότυπο κείμενο. **Pending client content** |
| Πολιτική απορρήτου | `/politiki-aporritou/` | Footer | Πρότυπο κείμενο με `[...]`. **Pending client content** |
| 404 | `/404.html` | — | v2 |

- Όλα τα links της αρχικής (header, menu, CTA, footer) οδηγούν σε σελίδες που υπάρχουν (HTTP 200).
- Εξωτερικά links: μόνο Instagram και michalismerkouris.com.
- **Καμία εσωτερική σελίδα δεν επανασχεδιάστηκε στο Stage 04.**

## 11. Εκκρεμότητες πριν από το production launch
1. Υλικό και κείμενα πελάτη: `CLIENT-ASSETS-REQUIREMENTS.md`.
2. Εσωτερικές σελίδες σε v3 (P-001).
3. WebKit/Safari, Firefox και πραγματικές συσκευές (P-002, P-006, P-010).
4. Lighthouse / PageSpeed στο live (P-007).
5. Hero video ως LCP στο desktop σε αργό δίκτυο (P-011).
6. Legacy CSS (P-005).
7. **Αφαίρεση noindex** (meta + header), αλλαγή canonical / `site.url`, sitemap, OG εικόνα, favicon PNG.
8. Ενεργοποίηση `tel:` / `mailto:` μόνο με επιβεβαιωμένα στοιχεία.
9. WordPress theme: CPT `retreat`, meta boxes, φόρμα με `wp_mail`, χωρίς paid plugins.

## 12. Διορθώσεις μετά το review του Μιχάλη (28/11)
| Θέμα | Αιτία / αλλαγή | Έλεγχος | Κατάσταση |
| --- | --- | --- | --- |
| **Burger «κολλάει» μετά από κύλιση στο κινητό** | Το scroll lock έβαζε `overflow: hidden` και στο `html` **και** στο `body`. Έτσι το `body` γινόταν δικό του scroll container και το sticky header ξαναγύριζε στην κορυφή του εγγράφου: σε scrollY 600 ήταν στο −600px. Το burger έβγαινε εκτός οθόνης, το menu άνοιγε χωρίς header από πάνω και δεν μπορούσε να κλείσει. **Fix:** lock μόνο στο root, `overscroll-behavior` στο overlay | Πραγματικά taps στη θέση του burger: 7 πλάτη (320, 360, 390, 412, 430, 768, 820) × 6 θέσεις κύλισης (0, 300, 1200, 2500, 5000, τέλος) = **42/42**. Το burger είναι ορατό (top 8px), το menu ανοίγει και κλείνει, η θέση κύλισης διατηρείται, wheel και touch-drag δεν κυλούν τη σελίδα. Επιπλέον: landscape 844×390, reduced motion, tap σε link → `/retreats/` (lock καθαρό), open/close σε εσωτερική σελίδα μετά από κύλιση | Fixed and retested |
| Φιλοσοφία: 2η παράγραφος σε άλλο χρώμα | Αφαιρέθηκε ο κανόνας `.phil__body p + p` (Wild Sage). Και οι δύο παράγραφοι είναι Deep Earth | Computed color: ίδιο (36, 44, 40) σε 1440 και 390 | Fixed and retested |
| Footer: «Soma Retreat Lab» αντί για το slogan | `site.json → footer.signature`. Ίδιο styling (Didot italic 16px, Warm Sand) | Screenshot 1440 / 390 | Fixed and retested |
| Τηλέφωνο +30 697 462 2417 | Επιβεβαιώθηκε → `tel:+306974622417` στο footer και στο mobile menu, όλες οι σελίδες. Email: ακόμα placeholder χωρίς `mailto:` | Menu row σε μία γραμμή στα 320–430. Χρώμα contact στο footer | Fixed and retested |

**Γιατί δεν το είχε πιάσει το QA του Stage 04:** όλοι οι έλεγχοι του menu (rapid taps, Escape, focus) έγιναν με τη σελίδα στην κορυφή, όπου το bug δεν εμφανίζεται. Επιπλέον, το `page.tap()` της Playwright κυλά μόνο του τη σελίδα πριν από το tap, κάτι που κρύβει τέτοια bugs. Από εδώ και πέρα το menu ελέγχεται **σε πολλές θέσεις κύλισης, με tap σε συντεταγμένες** (`menubug.cjs`).
