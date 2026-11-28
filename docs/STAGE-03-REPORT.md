# Stage 03 Report · Journeys, People & Memories

*v3.0 · 28/11/2026 · branch `main` · review: https://soma-retreat-lab.netlify.app/*
*Κατάσταση: **Υλοποιημένο και ελεγμένο στον browser, αναμένει έγκριση του Μιχάλη***

---

## 0. Στόχοι
- **Δημιουργική κατεύθυνση:** «Collect Moments, Not Just Destinations», μέσα στο concept «The Art of Feeling Alive».
- **Έμφαση:** αυθεντικότητα, άνθρωποι, εμπιστοσύνη, πραγματικές εμπειρίες, συναισθηματική σύνδεση.
- **Λιγότερη κίνηση:** χωρίς νέα fullscreen chapters, χωρίς pins, χωρίς επανάληψη του Expanding Frame.
- **Τι φτιάχτηκε:**
  - τέσσερις νέες ενότητες: The Travel Collection, Human Portraits, The Memory Wall, A Personal Invitation,
  - νέο footer: The Final Signature.
- **Τι αντικαταστάθηκε:** οι ενότητες v2 της αρχικής (ημερολόγιο, gallery με pin, invite) και το παλιό footer.
- **Ανέγγιχτα:** Stage 01, Stage 02, Stage 02.1, header, design system.

## 0.1 Πώς δουλέψαμε
- Ενεργοποιήθηκε το skill «Advanced Web Design & Development». Η δουλειά βασίστηκε σε όλα τα modules του (SKILL, discovery, creative direction, UI/UX, frontend, QA, anti-generic, custom platform), που είχαν φορτωθεί στην ίδια συνεδρία.
- Ροή: Creative Director → Art Director → UI/UX → Motion → Frontend → QA.
- **Σειρά εργασίας:** πρώτα στατική σύνθεση κάθε ενότητας, μετά κίνηση. Στο τέλος έλεγχος όλης της αρχικής ως μίας εμπειρίας.
- Οι αποφάσεις, με εναλλακτικές και κατάσταση, βρίσκονται στο `DECISION-LOG.md` (D-080…D-099).

---

## 1. Ρυθμός της αρχικής (τελική σειρά)

| # | Ενότητα | Τυπολογία | Ένταση |
| --- | --- | --- | --- |
| 1 | Hero | Asymmetric split, video first | Υψηλή |
| 2 | Destination Takeover | Πανοραμικό εξώφυλλο | Υψηλή, στατική |
| 3 | More Than a Journey | Editorial collage | Ήρεμη |
| 4 | Living Canvas | Cinematic chapters (pin) | Κορύφωση |
| 5 | **The Travel Collection** | Σειρά από portrait frames σε 5 / 4 / 3 στήλες, με διαφορετικές κατακόρυφες ευθυγραμμίσεις | Ήρεμη, οργανωμένη |
| 6 | **Human Portraits** | Κεντρική σύνθεση σε Warm Sand, δύο ισότιμα πορτρέτα | Προσωπική |
| 7 | **The Memory Wall** | Ελεύθερο ημερολόγιο ταξιδιού σε 12 στήλες | Ζωντανή, αυθεντική |
| 8 | **A Personal Invitation** | Τυπογραφικό κλείσιμο σε Atlantic Green | Συναισθηματική |
| 9 | **The Final Signature** | Footer σε Deep Earth | Υπογραφή |

**Οπτικός ρυθμός:**
- Το δεύτερο μισό της σελίδας είναι πιο ανθρώπινο και λιγότερο animation-driven.
- Τα φόντα εναλλάσσονται με τη σειρά Linen → Warm Sand → Linen → Atlantic Green → Deep Earth. Είναι σταθερά ανά ενότητα, χωρίς global background transitions.
- Δεν υπάρχουν διαδοχικά fullscreen sections.

---

## 2. The Travel Collection
**Σύνθεση:**
- Eyebrow και H2 (η δεύτερη φράση σε italic Clay) αριστερά, και το «Όλα τα ταξίδια» δεξιά (Travelling Line → `/retreats/`).
- **Desktop:** τρία portrait frames σε 5 / 4 / 3 από τις 12 στήλες, με αναλογίες 4:5 / 3:4 / 4:5 και κατακόρυφες μετατοπίσεις 0 / 96 / 32px.
- **Κάθε ταξίδι** είναι ένας ενιαίος σύνδεσμος προς τη single σελίδα του. Περιέχει φωτογραφία, αριθμό κεφαλαίου σε Clay, ημερομηνίες, τίτλο σε Didot και βέλος.
- Χωρίς κάρτες, σκιές, badges και περιγραφές.

**Φωτογραφίες (αυθεντικές Soma):**
- Μαρόκο: γουρούνα στην αμμουδιά, στο ηλιοβασίλεμα.
- Φοινικούντα: SUP «λουλούδι» από ψηλά (φωτ. Nikos Tsiak).
- Σλοβενία: πράσινο φαράγγι με ποτάμι.

**Δυναμική λειτουργία:**
- Τα δεδομένα έρχονται από το `retreats.json` (νέα πεδία `end`, `collectionImage`, `published`). Η σειρά είναι αντίστροφα χρονολογική, βάσει του `end`.
- Επερχόμενα, draft (`status: draft`), ακυρωμένα (`status: cancelled`) και μη δημοσιευμένα retreats εξαιρούνται.
- Inline script ελέγχει την ώρα του επισκέπτη και κρατά μόνο όσα **έχουν πραγματικά τελειώσει**, έως 4 (`max`). Αν δεν υπάρχει κανένα, η ενότητα αφαιρείται.
- Η διάταξη προσαρμόζεται στον αριθμό των ταξιδιών. Τέσσερα ταξίδια στο desktop ξεπερνούν τις 12 στήλες, οπότε εμφανίζονται τα controls.

**Interaction:**
- Native οριζόντιο scroll με snap και swipe.
- Τα controls (προηγούμενο / επόμενο, με `aria-label`, `disabled` στα άκρα) και η γραμμή προόδου εμφανίζονται **μόνο όταν υπάρχει πραγματικό overflow**.
  - Desktop με 3 ταξίδια: χωρίς controls.
  - Tablet και mobile: με controls.
- Drag με το ποντίκι: μια κίνηση πάνω από 6px ακυρώνει το click, ώστε να μην ανοίγει κατά λάθος ο σύνδεσμος.
- Χωρίς pin. Το κάθετο scroll δεν μετατρέπεται σε οριζόντιο.

**Motion:**
- Τα frames ανοίγουν προς τα πάνω (clip-path) το ένα μετά το άλλο, μία φορά.
- Στο hover: zoom 1.04 στην εικόνα και βέλος +6px (μόνο σε συσκευές με hover).

## 3. Human Portraits
**Σύνθεση:**
- Κεντρική τυπογραφική εισαγωγή σε Warm Sand.
- Δύο ισότιμα πορτρέτα 4:5. Το δεύτερο είναι 96px χαμηλότερα στο desktop και 48px στο mobile.
- Τα ονόματα (Didot) είναι κάτω από τις εικόνες, ακολουθεί η κοινή φράση και το «Γνώρισέ μας καλύτερα» (→ `/omada/`).
- Δεν μπήκαν τίτλοι, ιδιότητες ή βιογραφικά.

**Φωτογραφίες:**
- Στο υλικό **δεν υπάρχουν επιβεβαιωμένα πορτρέτα** του Κωνσταντίνου και της Δέσποινας.
  - Στα βίντεο του Instagram μιλούν άνθρωποι, αλλά δεν έχουμε επιβεβαίωση ταυτότητας.
- Γι' αυτό μπήκε **σαφώς αναγνωρίσιμο προσωρινό placeholder**: αρχικό γράμμα σε italic Didot, διακεκομμένο πλαίσιο, «Φωτογραφία σύντομα» και `aria-label` που το δηλώνει.
- Όταν προστεθεί φωτογραφία στο `site.json → home.people.members[].photo`, μπαίνει αυτόματα στη θέση του placeholder, χωρίς αλλαγή στο template.

**Mobile:** δύο πορτρέτα δίπλα-δίπλα (compact). Και τα δύο έχουν την ίδια παρουσία, ακόμη και στα 360px.

**Motion:** απλό reveal των πορτρέτων (το δεύτερο ακολουθεί) και ήρεμο reveal της τυπογραφίας.

## 4. The Memory Wall
**Σύνθεση:**
- Ένα ενιαίο ημερολόγιο ταξιδιού στις 12 στήλες, με 8 media σε μεγέθη 6 / 4 / 3 / 3 / 6 / 3 / 4 / 3 στήλες.
- Αναλογίες: 3:2, 4:5 και 1:1, με διαφορετικές μετατοπίσεις.
- Περιλαμβάνει τη φράση «Η ομορφιά βρίσκεται κάπου ανάμεσα.» (italic Didot) και το «Ακολούθησε τις στιγμές μας» προς το Instagram του Soma (το επιβεβαιωμένο URL, σε νέα καρτέλα).
- Δεν μπήκε Flow Line: δεν βελτίωνε τη σύνθεση.

**Σε τι διαφέρει από τις άλλες ενότητες:**
- **Travel Collection:** μία σειρά, οργανωμένα «εξώφυλλα» προορισμών.
- **Φιλοσοφία:** 4 στοιχεία σε σταθερή δομή.
- **Memory Wall:** ελεύθερη ροή με πολλά διαφορετικά καρέ, σαν σελίδες ημερολογίου.

**Media (όλα αυθεντικά Soma):**
1. Ομάδα surf με τη σημαία και τον σκύλο (Μαρόκο).
2. Δείπνο της ομάδας (Σλοβενία).
3. **Video:** πεζοπορία στο μονοπάτι του Vintgar (6″ loop, 576×720, 835 KB).
4. Το βουνό μέσα από ένα κρύσταλλο (λεπτομέρεια).
5. Ιππασία στην παραλία (Μαρόκο).
6. Pilates στο λιβάδι.
7. Χέρια ανοιχτά πάνω στη γέφυρα (Σλοβενία).
8. Κύκνοι τη νύχτα.

**Κανόνες επιλογής:**
- **Κανένα generic stock.**
- Καμία επανάληψη media από άλλες ενότητες. Εξαιρέθηκαν οι φωτογραφίες του Travel Collection και το βίντεο της φιλοσοφίας. Εξαιρέθηκαν επίσης το selfie και η πίτσα, ως σχεδόν ίδια με άλλα καρέ.
- **Captions:** μόνο ο τόπος («Μαρόκο», «Σλοβενία»), όπου είναι βέβαιος. Χωρίς επινοημένα γεγονότα.
- **Ένα βίντεο αντί για δύο:**
  - Το βίντεο της Εσαουίρα (γουρούνα) θα επαναλάμβανε τη φωτογραφία του Μαρόκου στο Travel Collection.
  - Το βίντεο pilates έχει λεζάντα Instagram πάνω στους ανθρώπους.

**Mobile:** ξεχωριστό grid 4 στηλών, με εναλλαγή:
- ολόκληρο landscape,
- ζευγάρι portrait (με μετατόπιση),
- τετράγωνο με τη φράση δίπλα,
- landscape,
- ζευγάρι,
- τετράγωνο με το CTA.

Χωρίς εννέα διαδοχικά fullscreen frames.

**Motion:**
- Φυσική, κλιμακωτή εμφάνιση (batch, μία φορά).
- Επιλεκτικό parallax ±3% μόνο στα δύο landscape.
- Το βίντεο παίζει μόνο όταν είναι ορατό, με pause/play και σεβασμό στη χειροκίνητη παύση και το reduced motion.

## 5. A Personal Invitation
**Σύνθεση:**
- Atlantic Green, κεντρική τυπογραφία σε Linen.
- Η φράση «η επόμενη ιστορία.» σε italic Warm Sand. Το Clay δεν χρησιμοποιήθηκε, γιατί πάνω στο πράσινο δεν έχει αρκετό contrast.
- Compact κείμενο και Travelling Line (on-dark).
- **Οργανική γραμμή:** μία λεπτή κάθετη Flow Line, το ίδιο μοτίβο με τη φιλοσοφία. Δεν είναι νέο σύμβολο.
- Χωρίς φωτογραφία ή βίντεο. Ύψος περίπου 880px στο desktop, όχι fullscreen.

**Δυναμικό CTA:**
- Όσο υπάρχει δημοσιευμένο retreat που δεν έχει ξεκινήσει: «Έλα μαζί μας» → `/retreats/tenerife-2026/`.
- Αλλιώς: «Κράτησέ με ενήμερο» → `/epikoinonia/?retreat=next`. Η υπάρχουσα φόρμα (Netlify Forms) προεπιλέγει την επιλογή «Ενημέρωσέ με για τα επόμενα».
- Δεν υπάρχει ψεύτικο newsletter ή success message. Η επιλογή γίνεται με την ώρα του επισκέπτη, όπως στο Destination Takeover.

**Motion:** η γραμμή ζωγραφίζεται και ακολουθεί masked reveal του τίτλου.

## 6. The Final Signature (footer)
**Σύνθεση:**
- Deep Earth. Αριστερά (5/12): το αυθεντικό logo σε Linen και η φράση «The Art of Feeling Alive.» σε italic Didot (Warm Sand), ως τυπογραφική υπογραφή και όχι ως logo.
- Δεξιά (7/12): τρεις ομάδες διαφορετικού πλάτους:
  - Soma: Ταξίδια, Το Soma, Συχνές ερωτήσεις, Επικοινωνία
  - Ακολούθησέ μας: Instagram
  - Πληροφορίες: Πολιτική απορρήτου, Όροι συμμετοχής
- Λεπτή διαχωριστική γραμμή. Κάτω: © με δυναμικό έτος (από τον browser, με fallback από το build) και «Δημιουργία ιστοσελίδας: Μιχάλης Μερκούρης» (→ https://michalismerkouris.com/).

**Μόνο επιβεβαιωμένα στοιχεία:**
- Το email του `site.json` είναι ακόμη placeholder και **δεν** εμφανίζεται.
- Δεν υπάρχουν τηλέφωνο ή άλλα social, γιατί δεν έχουν επιβεβαιωθεί.

**Εμβέλεια:** το footer είναι κοινό σε όλες τις σελίδες. Οι εσωτερικές σελίδες το πήραν, χωρίς άλλη αλλαγή στη διάταξή τους.

---

## 7. Τεχνική αρχιτεκτονική
| Αρχείο | Ρόλος | WordPress |
| --- | --- | --- |
| `src/template-parts/front/travel-collection.html` | Collection + έλεγχος ημερομηνιών | WP_Query στο CPT retreat (meta `end`, `collection_image`) |
| `src/template-parts/front/people.html` | Πορτρέτα | Repeater-like native meta της αρχικής (όνομα, φωτογραφία) |
| `src/template-parts/front/moments.html` | Memory Wall | Λίστα media (attachment IDs + caption) σε meta της αρχικής |
| `src/template-parts/front/invitation.html` | Πρόσκληση + δυναμικό CTA | `get_template_part` με επόμενο retreat |
| `src/partials/footer.html` | Footer | `footer.php` + Customizer (credit, signature) |
| `src/data/site.json` | `home.collection/people/moments/invitation`, `footer` | Customizer / meta |
| `src/data/retreats.json` | `end`, `published`, `collectionImage` | Post meta |
| `public/assets/js/front-sections.js` §5–6 | Scroller, Stage 03 motion | Enqueue στην αρχική |
| `public/assets/css/v3.css` §13–17 | Styles | — |
| `tools/make-moment-loops.cjs` | Βίντεο του Memory Wall | — |

**Βιβλιοθήκες:** μόνο οι υπάρχουσες, GSAP + ScrollTrigger. Καμία νέα dependency.

**ScrollTriggers στην αρχική:** 12 στο desktop, 9 στο mobile. Από αυτά, pins υπάρχουν μόνο τα 2 των Stage 01/02. Το pin της παλιάς gallery αφαιρέθηκε.

**Κίνηση:**
- Όλη η κίνηση γράφεται μέσα σε `gsap.matchMedia('(prefers-reduced-motion: no-preference)')`.
- Τα controls του scroller δουλεύουν και χωρίς GSAP.

**Διορθώσεις κατά την υλοποίηση:**
- Το legacy `main.js` γράφει το `data-count` ως κείμενο, και έσβηνε την ενότητα. Το attribute μετονομάστηκε σε `data-trips-count`.
- Τα alt texts τριών φωτογραφιών της Σλοβενίας (`slovenia-walk`, `slovenia-lens`, `slovenia-alps`) ήταν μπερδεμένα μεταξύ τους από τη v1. Διορθώθηκαν ώστε να περιγράφουν τη σωστή εικόνα. Αυτό επηρεάζει και τη σελίδα της Σλοβενίας, μόνο στο alt.

---

## 8. QA
**Επίπεδο επαλήθευσης:** Browser tested σε Chrome (Chromium, headless, Playwright-core), τοπικά και στο live URL μετά το deploy. Κάθε ενότητα αξιολογήθηκε πρώτα στατικά (με reduced motion, χωρίς κίνηση) και μετά με την κίνηση.

### Viewports
| Viewport | Overflow | Travel Collection | Controls | Pins | ScrollTriggers |
| --- | --- | --- | --- | --- | --- |
| 1920×1080 | όχι | 3 ταξίδια | κρυφά (χωρούν) | 2 (Stage 01/02) | 13 |
| 1440×900 | όχι | 3 | κρυφά | 2 | 12 |
| 1366×650 | όχι | 3 | κρυφά | 2 | 12 |
| 1280×720 | όχι | 3 | κρυφά | 2 | 12 |
| 1024×768 | όχι | 3 | κρυφά | 2 | 12 |
| 768×1024 | όχι | 3 | ορατά (overflow) | 0 | 9 |
| 390×844 | όχι | 3 | ορατά | 0 | 9 |
| 360×640 | όχι | 3 | ορατά | 0 | 8 |
| 1440 / 390, reduced motion | όχι | 3 | κρυφά / ορατά | 0 | **0** |

- **Console:** κανένα error ή warning από το Stage 03, κανένα 4xx/5xx asset. Παραμένουν οι γνωστές προϋπάρχουσες προειδοποιήσεις: legacy GSAP target και preload notice του hero.
- **Νέα pins ή ScrollTriggers:** κανένα νέο pin. Το pin της παλιάς gallery αφαιρέθηκε.

### Dynamic states
- **Σήμερα:** Travel Collection με 3 ολοκληρωμένα (Μαρόκο, Φοινικούντα, Σλοβενία, με αυτή τη σειρά). Invitation: «Έλα μαζί μας → /retreats/tenerife-2026/».
- **Χωρίς επερχόμενο retreat** (ρολόι browser 20/12/2026, 1440 και 390):
  - Το Destination Takeover αφαιρείται.
  - Το Invitation δείχνει «Κράτησέ με ενήμερο → /epikoinonia/?retreat=next».
  - Η Τενερίφη δεν μπαίνει στη collection, γιατί δεν έχει ακόμη `collectionImage`.
  - Χωρίς overflow και χωρίς errors.
- **Έτος στο footer:** δυναμικό (2026).

### Interaction και accessibility
| Έλεγχος | Αποτέλεσμα |
| --- | --- |
| Πλοήγηση με Tab (desktop) | Μαρόκο → Φοινικούντα → Σλοβενία → «Γνώρισέ μας καλύτερα» → pause/play βίντεο → «Ακολούθησε τις στιγμές μας» → «Έλα μαζί μας» → footer (logo, 7 σύνδεσμοι, credit). Όλα με ορατό focus |
| Scroller (390) | next: 0 → 282 → 383px (τέλος, το next γίνεται disabled), prev: πίσω στο 282px. Η γραμμή προόδου ακολουθεί (πλάτος 50%, μετατόπιση 0 → 98%) |
| Focus μέσα στη σειρά | Το Tab σε ένα ταξίδι εκτός οθόνης το φέρνει στο viewport (native) |
| Drag | Mouse drag μόνο όταν υπάρχει overflow. Πάνω από 6px το click ακυρώνεται |
| Reduced motion | 0 ScrollTriggers, όλο το περιεχόμενο ορατό, το βίντεο δεν ξεκινά μόνο του |
| Fallback CTA | Το `/epikoinonia/?retreat=next` προεπιλέγει «Ενημέρωσέ με για τα επόμενα» στη φόρμα (1440 και 390) |
| Εσωτερικές σελίδες | Οι /omada/, /retreats/, /retreats/morocco-2026/, /epikoinonia/, /praktika/ και 404 με το νέο footer: χωρίς overflow και χωρίς errors (1440 και 390) |
| Video | Η ίδια διαχείριση με τη φιλοσοφία: play μόνο όταν είναι ορατό, χειροκίνητη παύση, poster, `preload="none"` |

- **Contrast** (υπολογισμένο από hex):
  - Deep Earth/Warm Sand 10.18:1.
  - Clay/Warm Sand 3.77:1, μόνο στο μεγάλο italic (AA large).
  - Linen/Atlantic 8.39:1 και Warm Sand/Atlantic 6.62:1.
  - Linen/Deep Earth 12.90:1.
  - **Διορθώθηκε στο QA:** το Wild Sage πάνω σε Warm Sand (4.29:1) δεν περνά AA για μικρό κείμενο, οπότε το eyebrow και η σημείωση του placeholder έγιναν Deep Earth.
- **Lazy loading και διαστάσεις:** όλα τα νέα media είναι `loading="lazy"` με `width`/`height` και aspect-ratio. Τα βίντεο έχουν `preload="none"`.

### Creative QA (Creative Director)
- **Διαφορετικές τυπολογίες:**
  - Collection: μία σειρά «εξώφυλλων» με κλιμακωτό ύψος.
  - Portraits: κεντρικά και συμμετρικά, με ήπια ασυμμετρία.
  - Wall: ελεύθερο ημερολόγιο, πολλά μεγέθη.
  - Invitation: μόνο τυπογραφία.
  - Footer: ασύμμετρο 5/7.
  - Δεν επαναλαμβάνεται split.
- **Διορθώσεις μετά από render:**
  - Το Memory Wall στο desktop είχε μεγάλα κενά (2575px). Ξαναστήθηκε σε πέντε ζώνες, περίπου 2300px.
  - Ο τίτλος του wall έσπαγε σε 3 γραμμές: ο χώρος του μεγάλωσε σε 6 στήλες.
  - Ο τίτλος της ενότητας ανθρώπων έσπαγε σε 3 γραμμές: φαρδύτερη στήλη.
  - Στο mobile, φράση και CTA τοποθετήθηκαν δίπλα σε media, ώστε να μη μένουν άδεια μισά.
  - Η κάτω σειρά του wall είχε τρία ίσα καρέ: έγινε 3 / 4 / 3 στήλες.
- **Η σελίδα στο σύνολο:**
  - Η ένταση πέφτει μετά το Living Canvas και ανεβαίνει συναισθηματικά στο Invitation.
  - Χωρίς διαδοχικά fullscreen, χωρίς νέα χρώματα ή γραμματοσειρές.

### Δεν ελέγχθηκαν
- Safari/WebKit και Firefox.
- Πραγματικές συσκευές (touch swipe σε iOS/Android).
- Screen reader.
- Lighthouse / Core Web Vitals.

## 9. Εκκρεμότητες
- **Πορτρέτα:** πραγματικές φωτογραφίες του Κωνσταντίνου και της Δέσποινας, κάθετες, φυσικό φως, υψηλή ανάλυση.
- **Δικαιώματα:** επιβεβαίωση για τη φωτογραφία της Φοινικούντας (Nikos Tsiak).
- **Footer:** επιβεβαιωμένο email / τηλέφωνο και άλλα social, αν υπάρχουν.
- **Memory Wall:** περισσότερο αυθεντικό υλικό υψηλής ανάλυσης. Οι φωτογραφίες είναι από κινητό (1440px) και το βίντεο του Vintgar είναι από Instagram (720px).
- **Newsletter:** παραμένει ξεχωριστή απόφαση.
- **Έλεγχοι που δεν έγιναν:** Safari, Firefox, πραγματικές συσκευές, screen reader, Lighthouse.

## 10. Screenshots και recording
`docs/screenshots/stage-03/`:
- **Full page:**
  - `1440x900-full.jpg`, `390x844-full.jpg`: με κίνηση. Τα κενά κάτω από hero και canvas είναι τα pin spacers που φαίνονται μόνο σε στατική λήψη.
  - `1440x900-reduced-full.jpg`, `390x844-reduced-full.jpg`: στατική σύνθεση.
- **Ενότητες** (`05` collection, `06` people, `07` memory wall, `08` invitation, `09` footer) σε 1920, 1440, 1366×650, 1280, 1024, 768, 390, 360.
- **`*-noupcoming-*`:** κατάσταση χωρίς επερχόμενο retreat (ρολόι browser 20/12/2026).
- **`*-reduced-*`:** reduced motion.
- **`stage-03-motion-1440.mp4`:** κύλιση στις νέες ενότητες και hover στα τρία ταξίδια.
- **Σημείωση:** σε μερικά mobile screenshots ενοτήτων, το sticky header και το «Μετάβαση στο περιεχόμενο» εμφανίζονται στη μέση της εικόνας. Είναι artifact της λήψης τμημάτων ψηλότερων από την οθόνη. Στη σελίδα ο σύνδεσμος παραλείψεων είναι κρυφός (ελέγχθηκε: `top −62px`) και εμφανίζεται μόνο με focus.

## 11. Git commits
- Το commit «v3 Stage 03: Journeys, People & Memories» στο `main` (βλ. `git log`).
