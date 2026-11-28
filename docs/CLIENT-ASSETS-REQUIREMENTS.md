# Soma Retreat Lab · Client Assets Requirements

*Stage 04 · 28/11/2026 · Τι χρειάζεται από τον πελάτη (Κωνσταντίνο / Δέσποινα) πριν από το production launch.*

Ό,τι δεν είναι επιβεβαιωμένο μένει **αναγνωρίσιμο development placeholder**:
- email `hello@example.com`, ως απλό κείμενο, χωρίς `mailto:` (το τηλέφωνο **+30 697 462 2417** επιβεβαιώθηκε στις 28/11 και είναι πλέον `tel:` link);
- πορτρέτα με αρχικό γράμμα και «Φωτογραφία σύντομα».

Οι generic φωτογραφίες **δεν** παρουσιάζονται ως πραγματικοί συμμετέχοντες.

**Κατάσταση:** Pending client content σε όλα τα παρακάτω, εκτός αν γράφει αλλιώς.

---

## 1. Προτεραιότητες
| # | Τι | Γιατί | Προτεραιότητα |
| --- | --- | --- | --- |
| 1 | **Πορτρέτα Κωνσταντίνου και Δέσποινας** | Η ενότητα «Όλα ξεκινούν από τους ανθρώπους» δείχνει placeholders | Υψηλή |
| 2 | **Επιβεβαιωμένο email** (το τηλέφωνο ✓ 28/11) | Footer, Επικοινωνία. Μέχρι τότε δεν ενεργοποιείται `mailto:` | Υψηλή |
| 3 | **Brand film** | Το hero film είναι montage από generic φωτογραφίες | Υψηλή |
| 4 | **Δικαιώματα χρήσης** για όλο το υλικό Soma (Instagram) και τη φωτογραφία του Nikos Tsiak | Νομική ασφάλεια πριν από δημόσια κυκλοφορία | Υψηλή |
| 5 | **Όροι συμμετοχής, Πολιτική απορρήτου** (κείμενα που έχουν ελεγχθεί νομικά) | Τώρα είναι πρότυπα κείμενα με σημείωση «προς συμπλήρωση» | Υψηλή (πριν το launch) |
| 6 | **Στοιχεία υπεύθυνου επεξεργασίας** (επωνυμία, ΑΦΜ, διεύθυνση) | Η Πολιτική απορρήτου έχει `[επωνυμία, ΑΦΜ, διεύθυνση, email]` | Υψηλή (πριν το launch) |
| 7 | Φωτογραφίες υψηλής ανάλυσης από retreats (κίνηση, εξερεύνηση, παρέα, Τενερίφη) | Αντικατάσταση των generic στο Destination, Philosophy, Living Canvas | Μεσαία |
| 8 | Βιογραφικά και πραγματικοί ρόλοι Κωνσταντίνου και Δέσποινας | Για τη σελίδα «Το Soma» | Μεσαία |
| 9 | Περιεχόμενο Συχνών ερωτήσεων | Η σελίδα `/praktika/` έχει κείμενα v1/v2 που δεν έχουν επιβεβαιωθεί | Μεσαία |
| 10 | Πλήρη στοιχεία επερχόμενων retreats (τιμή, πρόγραμμα, τι περιλαμβάνεται) | Η Τενερίφη έχει «Σύντομα» | Μεσαία |
| 11 | Originals (όχι από Instagram) των φωτογραφιών και βίντεο του Memory Wall και της Collection | Τα τωρινά είναι 720p / 1440px | Χαμηλή |
| 12 | Social media URLs πέρα από το Instagram (αν υπάρχουν) | Επιβεβαίωση. Σήμερα υπάρχει μόνο `instagram.com/soma.retreatlab` | Χαμηλή |

## 2. Προσωρινά assets της αρχικής (ανά αρχείο)
| Filename (web) | Ενότητα | Προέλευση | Δικαιώματα | Γιατί αντικαθίσταται | Προτεινόμενο τελικό asset |
| --- | --- | --- | --- | --- | --- |
| `hero-film-1920.mp4`, `hero-film-1280.mp4`, `hero-film-poster-*` | Hero | Montage από 8 φωτογραφίες του `images-generic/` (`tools/make-hero-film.cjs`) | **Άγνωστα** (generic, χωρίς metadata ή credits) | Δεν είναι Soma | Brand film **16:9**, 1080p ή 4K, 12–20″, χωρίς κείμενα ή logos, ήπια κίνηση κάμερας, χωρίς ήχο. Poster 16:9 ≥ 1920px |
| `tenerife-teide-cover` | Destination Takeover | `images-generic/Concept C-04.jpg` | Άγνωστα | Generic τοπίο | Πανοραμική Τενερίφης **≈ 21:9 ή 16:9**, ≥ 2400px, με ελεύθερο ουρανό ή χώρο κάτω αριστερά για τον τίτλο. Και μια portrait εκδοχή (4:5) για mobile, ή ένα κάδρο που αντέχει κεντρικό crop |
| `phil-friends-meadow` | More Than a Journey (μεγάλη φωτογραφία) | `images-generic/Section 02 - The Soma Experience.jpg` | Άγνωστα | Generic άνθρωποι σε ενότητα για την εμπειρία Soma | Πραγματική στιγμή παρέας από retreat, **3:2**, ≥ 1800px |
| `chapter-move` | Living Canvas 01 «Κινήσου.» | `images-generic/Concept A-02.jpg` | Άγνωστα | Generic | Yoga, pilates, surf ή SUP από retreat, **16:9**, ≥ 2000px, χώρος κάτω αριστερά για τίτλο |
| `chapter-explore` | Living Canvas 02 «Ανακάλυψε.» | `images-generic/Concept C-08.jpg` | Άγνωστα | Generic | Εξερεύνηση ή πεζοπορία από retreat, **16:9**, ≥ 2000px, χώρος στο κέντρο-κάτω |
| `chapter-share` | Living Canvas 03 «Μοιράσου.» | `images-generic/Photography & Video Direction_03-The People.jpg` | Άγνωστα | Generic άνθρωποι | Δείπνο ή παρέα από retreat, **16:9**, ≥ 2000px, χώρος κάτω δεξιά |
| `ambient-together.mp4` | More Than a Journey (μικρό frame) | Instagram Soma (Σλοβενία), 360×480 | Δικό σας υλικό, **επιβεβαίωση** για τα πρόσωπα | Χαμηλή ανάλυση | Ίδιο πλάνο σε original, **4:5**, ≥ 720×900, 6–8″ |
| Πορτρέτα (placeholders) | Human Portraits | — | — | Λείπουν | 2 πορτρέτα **4:5**, ≥ 1600px ύψος, φυσικό φως, ίδιο ύφος και φόντο, συναίνεση δημοσίευσης |

## 3. Αυθεντικό υλικό Soma σε χρήση (θέλει μόνο επιβεβαίωση)
| Filename | Ενότητα | Προέλευση | Δικαιώματα | Σημείωση |
| --- | --- | --- | --- | --- |
| `morocco-sunset-quad` | Travel Collection | Instagram Soma | Επιβεβαίωση | Τελικό αν υπάρχει original (portrait 4:5, ≥ 1600px) |
| `mavrovouni-sup` | Travel Collection | Instagram, **φωτ. Nikos Tsiak** | **Απαιτείται άδεια του φωτογράφου** | — |
| `slovenia-river` | Travel Collection | Instagram Soma (1440×1918) | Επιβεβαίωση | — |
| `morocco-surf-crew`, `slovenia-dinner`, `slovenia-walk`, `morocco-horses`, `slovenia-pilates`, `slovenia-bridge`, `slovenia-swans` | Memory Wall | Instagram Soma | Επιβεβαίωση, και για τα **αναγνωρίσιμα πρόσωπα** | Originals προτιμώνται (3:2, 4:5, 1:1) |
| `moment-vintgar.mp4` | Memory Wall | Instagram Soma, 576×720 | Επιβεβαίωση | Original προτιμάται, 4:5, ≥ 720×900 |
| `tenerife-gigantes`, `tenerife-teresitas`, `tenerife-palms` | Σελίδα Τενερίφης | Καρέ από βίντεο Instagram, χαμηλή ανάλυση | Επιβεβαίωση | Χρειάζονται φωτογραφίες |

## 4. Κείμενα και στοιχεία
| Στοιχείο | Πού | Τρέχουσα κατάσταση | Τι χρειάζεται |
| --- | --- | --- | --- |
| Τηλέφωνο | Footer, mobile menu (`site.json → footer.phone`, `phoneHref`) | **+30 697 462 2417**, `tel:` link | ✓ Επιβεβαιώθηκε (28/11) |
| Email | Footer (`footer.emailText`), Επικοινωνία (`site.email`) | `hello@example.com` (κείμενο) | Επιβεβαιωμένο email. Μετά ενεργοποιείται `mailto:` |
| Instagram | Header, menu, Moments, footer | `https://www.instagram.com/soma.retreatlab/` | Επιβεβαίωση ότι είναι το επίσημο |
| WhatsApp | Επικοινωνία (legacy) | Δείχνει στο `/epikoinonia/` (χωρίς αριθμό) | Αριθμός, ή αφαίρεση |
| Όροι συμμετοχής | `/oroi-symmetochis/` | Πρότυπο κείμενο | Τελικό κείμενο με νομικό έλεγχο |
| Πολιτική απορρήτου | `/politiki-aporritou/` | Πρότυπο κείμενο με `[...]` | Τελικό κείμενο, στοιχεία υπευθύνου επεξεργασίας |
| Συχνές ερωτήσεις | `/praktika/` | Κείμενα προηγούμενης έκδοσης | Επιβεβαίωση ή νέες ερωτήσεις |
| Ρόλοι και βιογραφικά | `/omada/`, People | Μόνο μικρά ονόματα | Ρόλοι, σύντομο βιογραφικό, πιστοποιήσεις (αν υπάρχουν) |
| Τενερίφη | Destination, σελίδα retreat | Τιμή «Σύντομα», πρόγραμμα «σύντομα» | Τιμή, πρόγραμμα, παροχές, ημερομηνίες |
| Brand film credits | Hero | — | Δημιουργός και άδεια |

## 5. Τεχνικές προδιαγραφές παράδοσης
- **Φωτογραφίες:** JPG ή TIFF original, ≥ 2400px στη μεγάλη πλευρά, sRGB, χωρίς φίλτρα Instagram ή κείμενα. Τα crops γίνονται από εμάς (κρατάμε τα originals ανέγγιχτα).
- **Βίντεο:** MP4 / MOV original, ≥ 1080p, οριζόντιο για hero και canvas, χωρίς κείμενα ή μουσική πάνω στο πλάνο.
- **Ονόματα αρχείων:** `retreat-τοποθεσία-περιγραφή.jpg`, π.χ. `tenerife-teide-sunrise.jpg`.
- **Μαζί με κάθε παράδοση:** δημιουργός, άδεια χρήσης, συναίνεση για αναγνωρίσιμα πρόσωπα.
