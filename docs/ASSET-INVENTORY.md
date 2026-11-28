# Soma Retreat Lab · Asset Inventory

*Τελευταία ενημέρωση: Stage 04, 28/11/2026*

> **Stage 04:** κανένα asset δεν άλλαξε, προστέθηκε ή αφαιρέθηκε. Τα originals έμειναν ανέγγιχτα. Η λίστα με ό,τι χρειάζεται από τον πελάτη (filename, ενότητα, προέλευση, δικαιώματα, προτεινόμενη αναλογία) είναι πλέον στο **`CLIENT-ASSETS-REQUIREMENTS.md`**.

## Κανόνες
- **Originals:** τα αρχικά αρχεία στα `images/`, `videos/`, `text/`, `images-generic/` **δεν τροποποιούνται ποτέ** και είναι gitignored.
- **Web κόπιες:** παράγονται με scripts στο `public/assets/media/` και καταγράφονται στο `manifest.json`. Τα scripts είναι:
  - `tools/optimize-media.cjs`: AVIF + WebP σε 3–4 πλάτη και LQIP.
  - `tools/make-hero-film.cjs`
  - `tools/make-ambient-loop.cjs`
- **Generic φωτογραφίες** (`images-generic/`): είναι **προσωρινό υλικό**.
  - Άγνωστη προέλευση και άδεια, χωρίς metadata ή credits.
  - Δεν παρουσιάζονται ποτέ ως πραγματικοί συμμετέχοντες ή πραγματικά retreats του Soma.
  - Πριν από δημόσια κυκλοφορία χρειάζονται άδεια ή αντικατάσταση.
- **Επανάληψη:** η ίδια φωτογραφία δεν επαναλαμβάνεται σε διαφορετικές ενότητες της αρχικής.

**Κατάσταση ανά asset:**
- **Αυθεντικό:** υλικό του Soma, από το Instagram.
- **Generic · προσωρινό:** πρέπει να αντικατασταθεί ή να αδειοδοτηθεί.
- **Παράγωγο:** φτιάχτηκε από άλλα assets.

---

## 1. Ταυτότητα

| Asset | Αρχείο | Πηγή | Κατάσταση |
| --- | --- | --- | --- |
| Logo | `public/assets/img/soma-logo.svg` (byte-identical με `images/soma-logo.svg`) και `soma-logo-sprite.svg` (ίδια path data, παράγεται από το build) | Πελάτης | Αυθεντικό, οριστικό |
| GFS Didot regular/italic | `public/assets/fonts/gfs-didot-*.woff2` | Greek Font Society, CTAN, OFL 1.1 (`OFL-GFS-Didot.txt`) | Οριστικό |
| Manrope variable | `public/assets/fonts/manrope-*.woff2` | Google Fonts, OFL 1.1 | Οριστικό |

## 2. Αρχική σελίδα · v3

| Ενότητα | Slug / αρχείο | Πηγή (original) | Περιεχόμενο | Κατάσταση | Ενέργεια |
| --- | --- | --- | --- | --- | --- |
| Hero film | `hero-film-1920.mp4` (3.6 MB), `hero-film-1280.mp4` (1.7 MB), posters | Montage 17″ από 8 generic φωτογραφίες (§2.1) | Λίμνες, θάλασσα, κίνηση, παρέα, ηφαίστειο | Παράγωγο από generic · προσωρινό | Αντικατάσταση με πραγματικό brand film: οριζόντιο, 16:9, 1080p/4K, χωρίς κείμενα |
| Destination | `tenerife-teide-cover` | `images-generic/Concept C-04.jpg` (2048×1151) | Teide και πευκοδάση, δραματικός ουρανός | Generic · προσωρινό | Πραγματική πανοραμική φωτογραφία Τενερίφης |
| Philosophy (μεγάλη) | `phil-friends-meadow` (Stage 02.1) | `images-generic/Section 02 - The Soma Experience.jpg` (1280×1920, crop 3:2 στα πρόσωπα: top 22%, bottom 33.6%) | Φίλες αγκαλιάζονται και γελούν στο γρασίδι ενός λιβαδιού | Generic · προσωρινό | Πραγματική στιγμή από retreat, ή άδεια |
| Philosophy (ambient) | `ambient-together.mp4` (360×450, 6″, ~513 KB) + poster (Stage 02.1) | `videos/1795814020415.publer.com.mp4` (Instagram Soma, retreat Σλοβενίας, 360×480) | Η ομάδα περπατά και γελά σε δασικό δρόμο. Crop 4:5 στη φυσική ανάλυση, seamless loop (cross-fade 0.6″) | **Αυθεντικό** | Η ανάλυση είναι χαμηλή (360px). Σε οθόνες retina φαίνεται λίγο μαλακό. Αντικατάσταση όταν υπάρξει πρωτότυπο υψηλότερης ανάλυσης |
| Κεφ. 01 Κινήσου | `chapter-move` | `images-generic/Concept A-02.jpg` (2048×1365) | Διάταση σε βράχια, ηλιοβασίλεμα | Generic · προσωρινό | Πραγματικό yoga/pilates/surf |
| Κεφ. 02 Ανακάλυψε | `chapter-explore` | `images-generic/Concept C-08.jpg` (1800×1200) | Πεζοπόροι σε κορυφογραμμή | Generic · προσωρινό | Πραγματική εξερεύνηση |
| Κεφ. 03 Μοιράσου | `chapter-share` | `images-generic/Photography & Video Direction_03-The People.jpg` (1410×940, trim 4px δεξιά λόγω φωτεινής γραμμής στην άκρη) | Γέλια γύρω από τραπέζι | Generic · προσωρινό | Πραγματικό δείπνο/παρέα από retreat |

### 2.0 Αρχική · Stage 03 (όλα αυθεντικά Soma, από το Instagram)
| Ενότητα | Slug | Original | Περιεχόμενο | Σημείωση |
| --- | --- | --- | --- | --- |
| Travel Collection · Μαρόκο | `morocco-sunset-quad` | `images/snapgram.io_download-file-9346a9ug.jpg` (3492×4096) | Γουρούνα στην αμμουδιά, στο ηλιοβασίλεμα | — |
| Travel Collection · Φοινικούντα | `mavrovouni-sup` | `images/snapgram.io_download-file-0xf8d7us.jpg` (1126×1268, crop κάτω 10%) | SUP «λουλούδι» από ψηλά | **Φωτ. Nikos Tsiak: επιβεβαίωση δικαιωμάτων** |
| Travel Collection · Σλοβενία | `slovenia-river` | `images/1795813853260.publer.com.jpg` (1440×1918) | Πράσινο φαράγγι με ποτάμι | — |
| Memory Wall 01 | `morocco-surf-crew` | `images/snapgram.io_abk6xjy5olps.jpg` | Ομάδα surf με σημαία και σκύλο | caption «Μαρόκο» |
| Memory Wall 02 | `slovenia-dinner` | `images/1795814021241.publer.com.jpg` | Δείπνο της ομάδας | caption «Σλοβενία» |
| Memory Wall 03 | `moment-vintgar.mp4` (576×720, 6″, 835 KB) | `videos/1795813857019.publer.com.mp4` (4″–10″) | Πεζοπορία στο μονοπάτι του Vintgar | `tools/make-moment-loops.cjs` |
| Memory Wall 04 | `slovenia-walk` | `images/1795813860272.publer.com.jpg` | Το βουνό μέσα από ένα κρύσταλλο | Το alt διορθώθηκε (ήταν ανακατεμένο από τη v1) |
| Memory Wall 05 | `morocco-horses` | `images/snapgram.io_ggizheldgofl.jpg` | Ιππασία στην παραλία | caption «Μαρόκο» |
| Memory Wall 06 | `slovenia-pilates` | `images/1795814015223.publer.com.jpg` | Pilates στο λιβάδι | — |
| Memory Wall 07 | `slovenia-bridge` | `images/1795813851276.publer.com.jpg` | Χέρια ανοιχτά στη γέφυρα | caption «Σλοβενία» |
| Memory Wall 08 | `slovenia-swans` | `images/1795813953229.publer.com.jpg` | Κύκνοι τη νύχτα | — |
| Human Portraits | — | — | **Placeholder** (αρχικό γράμμα, «Φωτογραφία σύντομα») | **Λείπουν πορτρέτα του Κωνσταντίνου και της Δέσποινας** |

### 2.1 Φωτογραφίες του hero film (montage, `tools/make-hero-film.cjs`)
Όλες από `images-generic/`, με αυτή τη σειρά:
1. `Section 05 - Places We've Been_01-Σλοβενία.jpg` (Bled)
2. `Concept A-05.jpg` (yoga σε βράχια)
3. `Photography & Video Direction_01-The Place.jpg` (ακτογραμμή)
4. `Concept A-01.jpg` (surfers)
5. `Section 07 - Real Moments_05.jpg` (SUP από ψηλά)
6. `04-connect.jpg` (τραπέζι)
7. `Photography & Video Direction_03-The Details.jpg` (πόδια στην άμμο)
8. `Concept C-01.jpg` (Teide πάνω από τα σύννεφα)

Αυτές οι 8 φωτογραφίες δεν χρησιμοποιούνται σε άλλη ενότητα της αρχικής.

## 3. Αυθεντικό υλικό Soma (Instagram) σε χρήση

**Σελίδες retreat και legacy ενότητες:**
- **Σλοβενία:** `slovenia-*`, 17 slugs από `images/*.publer.com.jpg`. Vintgar, Bled, Άλπεις, pilates, δείπνο, κύκνοι, κρύσταλλο.
- **Μαρόκο:** `morocco-*`, 6 slugs από `images/snapgram.io_*.jpg`. Εσαουίρα, γουρούνες, άλογα, surf crew.
- **Φοινικούντα:** `mavrovouni-sup` (φωτ. **Nikos Tsiak**: χρειάζεται επιβεβαίωση δικαιωμάτων) και `mavrovouni-flower`. Το `mavrovouni-flower` είναι καρέ από βίντεο.
- **Τενερίφη:** `tenerife-gigantes`, `tenerife-teresitas`, `tenerife-palms`. Καρέ από βίντεο του Instagram, χαμηλής ανάλυσης.
- **Γενικά:** `garden-mats`.

**Βίντεο σε χρήση:**
- `essaouira-beach.mp4`
- `vintgar-water.mp4` (σελίδες retreat)

**Αξιολόγηση των αυθεντικών βίντεο:**
- Υπάρχουν 41 αρχεία, 24 μοναδικά. Όλα είναι **κάθετα 9:16, ως 720p**, και τα περισσότερα έχουν κείμενα Instagram πάνω στην εικόνα.
- Είναι ακατάλληλα για οριζόντια cinematic frames. Γι' αυτό δεν μπήκαν στο hero ούτε στο Living Canvas.

## 4. Δεν χρησιμοποιούνται
| Αρχείο | Λόγος |
| --- | --- |
| `images-generic/Concept A-13.jpg` (πρώην `phil-lake-jump`) | Αντικαταστάθηκε στο Stage 02.1: λιγότερο νερό στην αρχική, περισσότερη ανθρώπινη εμπειρία |
| `videos/1795813269786.publer.com.mp4` (πρώην `ambient-water`, λίμνη Bled) | Αντικαταστάθηκε στο Stage 02.1: έδειχνε μόνο νερό |
| `videos/1795813695190.publer.com.mp4` (pilates στο λιβάδι) | Εξετάστηκε για το 02.1. Η λεζάντα Instagram πιάνει το κάτω 35% του κάδρου, δίπλα στους ανθρώπους, και κάθε πλάνο κρατά 2–3″ |
| `images-generic/Section 07 - Real Moments_01.jpg` | Ορατό brand τρίτου («SURF CASCAIS») |
| `images-generic/Concept A-07.jpg` | 414px, πολύ μικρή |
| `images-generic/Section 03 - Your Next Escape.jpg` (Los Gigantes) | 1400px, αρκετά μικρή για full-bleed. Υποψήφια για σελίδα Τενερίφης |

## 5. Τι χρειάζεται από τον πελάτη (σύνοψη · αναλυτικά στο `CLIENT-ASSETS-REQUIREMENTS.md`)
1. **Πορτρέτα Κωνσταντίνου και Δέσποινας:** κάθετα (4:5), φυσικό φως, υψηλή ανάλυση, με επιβεβαίωση ότι μπορούν να δημοσιευτούν.
2. **Brand film:** οριζόντιο, 16:9, 1080p/4K, χωρίς κείμενα. Ιδανικά πλάνα από όλα τα retreats.
3. **Φωτογραφίες υψηλής ανάλυσης** για αντικατάσταση των generic της αρχικής:
   - Τενερίφη (πανοραμική)
   - κίνηση (yoga/pilates/surf/SUP)
   - εξερεύνηση
   - παρέα / τραπέζι
   - φιλοσοφία
4. **Originals (όχι από Instagram)** των φωτογραφιών και του βίντεο του Memory Wall και του Travel Collection. Τα τωρινά είναι από κινητό (1440px) ή Instagram (720p).
5. **Επιβεβαίωση δικαιωμάτων** για τη φωτογραφία του Nikos Tsiak (Φοινικούντα).
6. **Οριζόντια βίντεο** (προαιρετικά), για τις σκηνές του Living Canvas.

## 6. Stage 04: έλεγχοι media
| Έλεγχος | Αποτέλεσμα | Κατάσταση |
| --- | --- | --- |
| Όλες οι `<img>` έχουν `width`/`height` | 0 χωρίς διαστάσεις (Chrome, αρχική) | Passed |
| AVIF + WebP με srcset | Ναι, σε όλες τις εικόνες της αρχικής | Passed |
| Lazy loading κάτω από το fold | 12 lazy, 3 eager (hero poster, LCP) | Passed |
| Video preload | hero `metadata` · ambient και moments `none` + poster | Passed |
| Video μόνο όταν είναι ορατό | Παύση εκτός οθόνης, σεβασμός χειροκίνητης παύσης | Passed |
| Η ίδια φωτογραφία σε δύο ενότητες | Καμία | Passed |
| Generic σε ενότητες «πραγματικών ανθρώπων» (Collection, People, Moments) | Καμία | Passed |

## 7. Stage 05: σελίδα Ταξίδια
| Slug | Αρχείο (original) | Ενότητα | Κατάσταση |
| --- | --- | --- | --- |
| `tenerife-teide-roques` (νέο, 640–2048, AVIF/WebP) | `images-generic/Retreat-Tenerife-01_Teide-National-Park.jpg` (2048×1272, προστέθηκε 28/11) | Featured επερχόμενο (Τενερίφη) | **Προσωρινό**, άγνωστη προέλευση και άδεια. Δείχνει τον πραγματικό προορισμό (Roques de García, Teide) |
| `morocco-horses-beach` | `images/snapgram.io_al2bleyr9cdl.jpg` | Archive · Μαρόκο | Αυθεντικό (δεν χρησιμοποιείται στην αρχική) |
| `mavrovouni-sup` | `images/snapgram.io_download-file-0xf8d7us.jpg` | Archive · Φοινικούντα (crop 1:1 / 4:3) | Αυθεντικό, **φωτ. Nikos Tsiak: επιβεβαίωση δικαιωμάτων**. Ίδια φωτογραφία με την Collection της αρχικής (δεν υπάρχει άλλη κατάλληλη) |
| `slovenia-lake` | `images/1795813945413.publer.com.jpg` | Archive · Σλοβενία (crop 1:1 / 4:3) | Αυθεντικό (δεν χρησιμοποιείται στην αρχική) |

**Νέα αρχεία στο `images-generic/` (28/11) που δεν χρησιμοποιήθηκαν:**
- `Retreat-Tenerife-02_Whale-Watching.jpg` (2048×1365)
- `Retreat-Tenerife-03_Pilates&Wellness.jpg` (592×488, πολύ μικρό)
- `Retreat-Tenerife-04_Stay&Relax.jpg` (1024×768). Μοιάζει με ψηφιακή απόδοση (render). **Να μη χρησιμοποιηθεί ως πραγματικός χώρος διαμονής** χωρίς επιβεβαίωση.

Είναι διαθέσιμα για τη σελίδα της Τενερίφης, αν επιβεβαιωθούν προέλευση και δικαιώματα.

**Icons:** `public/assets/img/arc-icons.svg`, outline icons σχεδιασμένα για το project (mountain, wave, pilates, spa). Χωρίς τρίτους.

## 8. Stage 05.2
- **The Soma Way:** `morocco-beach-quads` (αυθεντικό, Μαρόκο) και `slovenia-savasana` (αυθεντικό, Σλοβενία). Δεν χρησιμοποιούνται στην αρχική.
- **The World of Soma:** `public/assets/img/world-of-soma.svg`, από Natural Earth 1:50m (public domain) μέσω world-atlas@2.0.2 (`tools/data/`). Παράγεται με `tools/make-world-map.cjs`. Οι φωτογραφίες του panel είναι τα `archiveImage` των retreats.
