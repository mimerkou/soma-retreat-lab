# Stage 05.2 Report · Travel Experience Enrichment, Typography Consistency & Client Demo

*28/11/2026 · Κατάσταση: **έτοιμο για το client demo** (αρχική + Ταξίδια). Αναμένει αξιολόγηση του Μιχάλη.*
*Αφετηρία: `bb9efa7`. Commit: «Stage 05.2: Ταξίδια enrichment, shared type scale, client preview mode» (§9).*

## 1. Typography: η αρχική είναι το master
**Μετρήθηκε** στην αρχική (computed): H1 hero 36–44px (mobile) / 48–64px (desktop), H2 `--fs-h2` 28–64px, H3 `--fs-h3` 22–36px, lead `--fs-lead`, meta 12px.

**Τι ήταν δυσανάλογο στα Ταξίδια και άλλαξε** (μόνο tokens, κανένα page-specific μέγεθος):
| Στοιχείο | Πριν | Μετά (κοινό token) |
| --- | --- | --- |
| H1 «Ο κόσμος είναι…» | `--fs-h1` / έως 80px | **ίδιο με το H1 της αρχικής**: `--fs-hero` (mobile) / νέο token `--fs-hero-desk` (desktop, η ίδια τιμή που είχε ήδη το hero) |
| Τίτλος featured retreat | `--fs-display` (42–90px) | `--fs-h2` |
| Ημερομηνίες, υπότιτλος featured | ad-hoc clamps | `--fs-h3` |
| Τίτλος 2ου επερχόμενου | `--fs-h2` | `--fs-h3` |
| Τίτλοι εγγραφών βιβλιοθήκης | ad-hoc clamp | `--fs-h3` (= τίτλος ταξιδιού στην αρχική) |

- **Η αρχική δεν άλλαξε:** το hero διαβάζει πλέον το ίδιο token, με την ίδια τιμή. Pixel diff 1440: 0.00% σε όλα τα sections, εκτός από τα καρέ των video.
- **Κανόνας από εδώ και πέρα:** κάθε σελίδα χρησιμοποιεί μόνο `--fs-hero`/`--fs-hero-desk` (H1), `--fs-h2`, `--fs-h3`, `--fs-lead`, `--fs-body`, `--fs-meta` (DESIGN-SYSTEM §4).

## 2. Νέα αρχιτεκτονική της σελίδας Ταξίδια
1. Εισαγωγή
2. Επερχόμενα (αμετάβλητο, μόνο typography)
3. **The Soma Way of Travelling** (νέο)
4. **The World of Soma** (νέο, interactive map)
5. Editorial Travel Library (05.1, μόνο typography)
6. **Before We Go** (νέο)
7. Μια μικρή σημείωση
8. Footer

## 3. The Soma Way of Travelling (Linen)
- **Desktop:** μεγάλη landscape φωτογραφία (στήλες 1–7) και δίπλα Experience και Connection (9–12). Μετά Balance (2–6) και κάθετη φωτογραφία (8–11), ανεβασμένη ώστε να «δένει» με την πρώτη σειρά.
- **Mobile:** φωτογραφία, 01, 02, και στο τέλος Balance δίπλα σε κάθετο crop (όχι σκέτη στοίβαξη).
- **Φωτογραφίες:** **αυθεντικές Soma** (Instagram). Μαρόκο: η παρέα με τις γουρούνες στην παραλία. Σλοβενία: savasana στο λιβάδι. Καμία generic.
- **Motion:** clip reveal των φωτογραφιών (power2.inOut 1.05s) και reveal των τίτλων (power3.out).

## 4. The World of Soma (Warm Sand) · interactive map
- **Γεωγραφία:** **Natural Earth 1:50m** (public domain), μέσω `world-atlas@2.0.2` (TopoJSON, `tools/data/`).
  - Χωρίς mapping library: το `tools/make-world-map.cjs` αποκωδικοποιεί το TopoJSON και προβάλλει με **Lambert conformal conic** (κεντρικός μεσημβρινός 4°E, παράλληλοι 30°/46°). Πλαίσιο: Ευρώπη, Μεσόγειος, Βόρεια Αφρική, Κανάριες.
  - Έξοδος: `public/assets/img/world-of-soma.svg` (172 KB, 59 KB gzip, cached) και `src/data/map.json`.
- **Δεδομένα:** νέο πεδίο `geo {lat, lon, precision}` στο `retreats.json`. Το build προβάλλει κάθε retreat. Ένα marker ανά τοποθεσία, ένα στοιχείο στο panel ανά retreat.
  - Σλοβενία: Bled. Φοινικούντα: η πόλη. Μαρόκο: Εσαουίρα (από τα επίσημα κείμενα).
  - Τενερίφη: **ενδεικτικό** σημείο στο κέντρο του νησιού, με σημείωση «Ενδεικτικό σημείο στον χάρτη».
- **Κατάσταση** (ίδιος κανόνας ημερομηνιών με όλο το site):
  - ολοκληρωμένο: Atlantic Green, συμπαγής κουκκίδα;
  - επερχόμενο: Clay με **μόνιμο εξωτερικό δαχτυλίδι**;
  - σε εξέλιξη: Clay με διακεκομμένο δαχτυλίδι.

  Η κατάσταση **δεν** δείχνεται μόνο με χρώμα. Υπάρχει και legend.
- **Χρονολογική γραμμή:** λεπτή διακεκομμένη γραμμή με τη σειρά των ταξιδιών (legend «Με χρονολογική σειρά»). Δεν είναι πτήσεις.
- **Interaction:**
  - Προεπιλογή: το πλησιέστερο επερχόμενο, μετά αυτό που είναι σε εξέλιξη, μετά το πιο πρόσφατο ολοκληρωμένο. Σήμερα: Τενερίφη.
  - Markers (buttons 44×44, `aria-pressed`) και selector με ονόματα (επίσης ο εναλλακτικός τρόπος επιλογής στο mobile).
  - Hover / focus: μεγαλύτερο dot, δαχτυλίδι που «ανοίγει», label.
  - Αλλαγή: cross-fade του panel (450 / 550ms) και ήπιο zoom-out της φωτογραφίας. **Σταθερό ύψος panel** (μετρημένο: 508px desktop, 465px mobile, ίδιο σε κάθε επιλογή).
  - Πολλά retreats στην ίδια τοποθεσία: ένα marker, και ένα δεύτερο tap περνά στο επόμενο.
  - Retreat χωρίς `geo` ή εκτός πλαισίου: μένει στον selector, χωρίς marker.
- **Mobile:** full-bleed χάρτης, panel κάτω από αυτόν, selector, labels προς τα μέσα στις άκρες. Τίποτα δεν απαιτεί hover και ο χάρτης δεν εμποδίζει το scroll.
- **CTA:** «Ανακάλυψε το retreat» (preview: ανενεργό).

## 5. Before We Go (Warm Sand)
- Accordion με 4 ερωτήσεις:
  - buttons με `aria-expanded` / `aria-controls`;
  - ομαλό άνοιγμα και κλείσιμο (`grid-template-rows`, 480ms), μετρημένο 0 → 29 → 42 → 46 → 48px;
  - το + γίνεται −;
  - targets ≥ 64px.
- **Απαντήσεις:**
  - Μόνο το «Πώς μπορώ να δηλώσω ενδιαφέρον;» έχει απάντηση από επιβεβαιωμένα στοιχεία (τηλέφωνο, Instagram).
  - Τα υπόλοιπα γράφουν ρητά «Η απάντηση εκκρεμεί προς επιβεβαίωση από την ομάδα του Soma.» Καμία πολιτική ή παροχή δεν επινοήθηκε.
- «Όλες οι συχνές ερωτήσεις»: Travelling Line, preview `#`.

## 6. Client Preview Mode
**Ρύθμιση:** `site.json → preview { enabled: true, live: ['/', '/retreats/'], livePrefix: ['/retreats/page/'], pages: ['/', '/retreats/'] }`.

**Πώς δουλεύει:**
- Στην αρχική και στα Ταξίδια (και `/retreats/page/N/`), το build γράφει κάθε εσωτερικό link προς μη έτοιμη σελίδα ως `href="#"`. Ο πραγματικός προορισμός μένει στο `data-preview-href`, μαζί με `aria-disabled="true"`.
- Το `main.js` κάνει `preventDefault` **μόνο** σε αυτά. Δεν γίνεται scroll, δεν αλλάζει το hash και δεν ξαναφορτώνει η σελίδα.
- Το mobile menu δεν κλείνει σε placeholder.
- Τα anchors της σελίδας (#epomena κ.λπ.) δεν επηρεάζονται.

**Λειτουργούν κανονικά:**
- logo;
- Ταξίδια;
- Instagram;
- credit;
- τηλέφωνο (επιβεβαιωμένο, `tel:`);
- pagination;
- anchors;
- map, selector, accordion.

**Placeholder** (ορατά, με το ίδιο hover): Το Soma, Επικοινωνία, Συχνές ερωτήσεις, νομικά, όλες οι single retreat pages (cards, CTA, map CTA), «Κράτησέ με ενήμερο».

**Οπτικά:** καμία αλλαγή σε header, menu ή footer. Καμία overlay, popup ή νέα σελίδα.

**Απενεργοποίηση:** `"enabled": false` στο `site.json` → `node build.mjs` → push. Όλα τα links επανέρχονται αυτόματα.

## 7. QA (Chrome · Playwright)
| Έλεγχος | Αποτέλεσμα | Κατάσταση |
| --- | --- | --- |
| Ταξίδια σε 9 viewports (1920 / 1440 / 1366 / 1024 / 768 / 430 / 390 / 360 / 320) | 0 overflow, 0 κείμενα < 20px από την άκρη, 1 H1, 0 κρυμμένα κείμενα, 0 console messages | Passed |
| Οπτική επιθεώρηση | 3 διορθώσεις: H2 του Before We Go σε 4 γραμμές (→ στήλες 1–6) · legend στο mobile χωρίς gutter · κανένα κενό ανάμεσα στη βιβλιοθήκη και το Before We Go | Fixed and retested |
| Map: tap, click, keyboard (Enter), selector | Σωστή αλλαγή panel, `aria-pressed`, σταθερό ύψος · mobile tap OK | Passed |
| Map: zoom στο mobile | Δοκιμάστηκε zoom 1.15. Οι Κανάριες έβγαιναν από το πλαίσιο, οπότε αφαιρέθηκε (full-bleed χωρίς zoom) | Fixed and retested |
| Accordion | Άνοιγμα και κλείσιμο ομαλά, `aria-expanded` σωστό | Passed |
| Placeholder links | Ίδιο URL, 0px scroll, `aria-disabled`, αληθινός προορισμός στο data attribute | Passed |
| Logo → αρχική, Ταξίδια → `/retreats/` | Πλοήγηση OK | Passed |
| Mobile menu μετά από κύλιση (Ταξίδια) | 3/3 | Passed |
| Αρχική, pixel diff 1440 (05.1 → 05.2) | 0.00% παντού, εκτός από τα καρέ των video (hero, ambient) | Passed |
| Αρχική 390 / 320 | 0 overflow, 0 κείμενα κοντά στην άκρη, 0 logs | Passed |
| Safari / WebKit, Firefox, πραγματικές συσκευές | — | Not tested |

**Screenshots:** `docs/screenshots/stage-05.2/full/` (Ταξίδια σε 9 viewports, αρχική 1440 / 390), `map-and-faq/`.

## 8. Εκκρεμότητες
- Απαντήσεις για 3 ερωτήσεις του Before We Go, από τον Κωνσταντίνο.
- Επιβεβαίωση συγκεκριμένης τοποθεσίας της Τενερίφης (σήμερα ενδεικτική).
- Πριν από το launch: `preview.enabled = false`, και ολοκλήρωση των εσωτερικών σελίδων.
- Safari / πραγματικές συσκευές.

## 9. Git
«Stage 05.2: Ταξίδια enrichment, shared type scale, client preview mode» (βλ. `git log`).
