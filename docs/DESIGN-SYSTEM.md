# Soma Retreat Lab · Design System

*Πηγή αλήθειας: `public/assets/css/v3.css` · Τελευταία ενημέρωση: Stage 03.1, 28/11/2026*

Το v3.css φορτώνεται μετά το legacy `main.css`. Τα tokens της v2 δείχνουν στα αντίστοιχα της v3, οπότε όλο το site έχει μία παλέτα και μία οικογένεια γραμματοσειρών. Στο WordPress τα tokens μπορούν να περάσουν στο `theme.json` (palette, fontFamilies, fontSizes, spacing).

---

## 1. Χρώμα

### Primitives
| Token | Όνομα | Hex |
| --- | --- | --- |
| `--linen` | Natural Linen | `#F5F3EC` |
| `--deep-earth` | Deep Earth | `#242C28` |
| `--sunbaked-clay` | Sunbaked Clay | `#AC5036` |
| `--atlantic-green` | Atlantic Green | `#304C48` |
| `--warm-sand` | Warm Sand | `#DFD9CB` |
| `--wild-sage` | Wild Sage | `#59665B` |
| `--soft-stone` | Soft Stone | `#D1D1C4` |

### Semantic roles
| Token | Τιμή | Ρόλος | Contrast (υπολογισμένο από hex, όχι μετρημένο) |
| --- | --- | --- | --- |
| `--color-bg` | Linen | Κύριο φόντο | — |
| `--color-text` | Deep Earth | Κείμενο | 12.9:1 πάνω σε Linen |
| `--color-text-muted` | Wild Sage | Δευτερεύον κείμενο, eyebrows | 5.5:1 πάνω σε Linen |
| `--color-accent` | Clay | Italic έμφαση, CTA traveller, Flow Line | 4.8:1 πάνω σε Linen (AA και για μικρό κείμενο) |
| `--color-focus` | Clay | Focus ring | — |
| `--color-immersive` | Atlantic Green | Σκούρες επιφάνειες (μενού κινητού, canvas) | — |
| `--color-on-immersive` | Linen | Κείμενο σε σκούρο | 8.4:1 πάνω σε Atlantic Green |
| `--color-surface` / `-quiet` | Warm Sand / Soft Stone | Επιφάνειες, track του CTA | — |
| `--color-line` / `-strong` | Deep Earth 14% / 32% | Γραμμές, divider | — |

**Κείμενο πάνω σε φωτογραφίες:**
- Το κείμενο είναι Linen και η αναγνωσιμότητα εξασφαλίζεται με **τοπική** σκίαση (radial/linear gradients μόνο πίσω από το κείμενο) και ελαφρύ `text-shadow`.
- Η αναγνωσιμότητα ελέγχθηκε οπτικά στα viewports του QA. Το contrast πάνω στις φωτογραφίες **δεν έχει μετρηθεί** pixel προς pixel.

---

## 2. Τυπογραφία

### Γραμματοσειρές (self-hosted, OFL 1.1)
| Οικογένεια | Αρχεία | Ρόλος | Σημείωση |
| --- | --- | --- | --- |
| GFS Didot | regular 41 KB, italic 33 KB (subset Latin + Greek) | Display, τίτλοι | Από το πακέτο της Greek Font Society (CTAN), γιατί το Google Fonts δεν έχει italic |
| Manrope | variable 200–800, 3 subsets (Greek 9 KB, Latin 24 KB, Latin-ext 15 KB) | Κείμενο, UI, meta | Google Fonts |

- **Έλεγχος ελληνικών:** με fontkit, πάνω στα αρχεία. Καλύπτουν όλο το ελληνικό αλφάβητο, τόνους και διαλυτικά.
- **Fallbacks με metric overrides** (`Didot Fallback` → Georgia, `Manrope Fallback` → Arial), για να μη μετακινείται το κείμενο όταν φορτώνουν οι γραμματοσειρές.
- `font-display: swap`. Preload μόνο για τη γραμματοσειρά του hero.

### Κλίμακα (fluid)
| Token | Τιμή | Χρήση |
| --- | --- | --- |
| `--fs-hero` | 34 → 44px (mobile). Στο desktop: `clamp(3rem, 1.2vw + 3.1vh + .4rem, 4rem)` = 48–64px | H1 του hero |
| `--fs-display` | 42 → 90px | Display |
| `--fs-h1` | 38 → 80px | H1 εσωτερικών σελίδων |
| `--fs-h2` | 32 → 64px | H2 (π.χ. «Δεν είναι μόνο ο προορισμός.») |
| `--fs-h3` | 24 → 36px | H3 |
| `--fs-lead` | 18 → 20px | Lead |
| `--fs-body` | 16px | Κείμενο |
| `--fs-ui` | 15px | UI, CTA |
| `--fs-meta` | 12px, κεφαλαία, tracking .16em | Eyebrows, meta |

**Ειδικά μεγέθη ενοτήτων (display πάνω σε εικόνα):**
- Τίτλος προορισμού: `clamp(3.75rem, 1.6rem + 7.4vw, 9.5rem)`.
- Τίτλοι κεφαλαίων του Living Canvas στο desktop: 01 και 03 `clamp(4.5rem, .5rem + 6.6vw, 9rem)`, 02 `clamp(4.5rem, .5rem + 7vw, 10rem)`.
- Στο mobile: `clamp(3.25rem, 2.2rem + 4.2vw, 5rem)`.

**Line-heights:**
- display 1.06 (με χώρο για τους τόνους)
- headings 1.12
- body 1.65
- τίτλοι πάνω σε εικόνα .92–.95, με μάσκες που έχουν padding για τόνους και κάτω σκέλη (φ, η)

---

## 3. Spacing, grid, breakpoints
- **Spacing:** `--space-1…8` = 8 · 16 · 24 · 32 · 48 · 64 · 96 · 128px.
- **Grid:** 4 / 8 / 12 στήλες (`--columns`). Gutter 16 / 24px. Container 1440px.
- **Margin:** 20px / 32px / `clamp(48px, 4.4vw, 80px)`.
- **Perimeter** (`--edge`): 16px στο mobile, `clamp(20px, 1.7vw, 32px)` στο desktop. Χρησιμοποιείται στο header, στο frame του hero, στο εξώφυλλο προορισμού και στο canvas.
- **Header:** `--header-h` 60px στο mobile, 64px στο desktop.
- **Breakpoints:** 48em (768px), 64em (1024px), 80em (1280px).

---

## 3.1 Responsive tokens (Stage 03.1 · μόνο < 1024px)
Ορίζονται στο `v3.css` §18.1 μέσα σε `@media (max-width: 63.99em)`. Το desktop (≥ 1024px) δεν επηρεάζεται.

| Token | Κινητό (< 768px) | Tablet (768–1023px) | Ρόλος |
| --- | --- | --- | --- |
| `--gutter-page` | `clamp(20px, 5.6vw, 24px)` (320 → 20, 390 → 22, 430 → 24) | 40px | **Text gutter.** Κανένα κείμενο πιο κοντά στην άκρη |
| `--margin` | = `--gutter-page` | = `--gutter-page` | Padding των sections |
| `--section-y` | `clamp(52px, 15vw, 64px)` | 80px | Κάθετος ρυθμός ανάμεσα στα sections |
| `--fs-hero` | `clamp(2.25rem, 1.7rem + 2.6vw, 2.75rem)` (36 → 44) | ίδιο | H1 |
| `--fs-h2` | `clamp(1.75rem, 1.35rem + 2vw, 2.25rem)` (28 → 36) | ίδιο | H2 όλων των sections, και της πρόσκλησης |
| `--fs-h3` | `clamp(1.375rem, 1.2rem + .8vw, 1.625rem)` (22 → 26) | ίδιο | Τίτλοι ταξιδιών, ονόματα |
| `--fs-lead` | 17px | ίδιο | Lead |
| Body | 16px / 1.6 | ίδιο | Κείμενο |
| `--header-h` | 60px | 60px | Header |

**Κανόνες:**
- Τα full-bleed media επιτρέπονται: hero frame, εξώφυλλο προορισμού, κεφάλαια canvas. Τα κείμενα πάνω τους έχουν εσωτερικό padding `--gutter-page`.
- Το `--edge` μένει **μόνο** ως περίμετρος των media στο desktop. Δεν χρησιμοποιείται για κείμενο.
- Δεν υπάρχει global `overflow-x: clip/hidden`. Οριζόντιο overflow επιτρέπεται μόνο μέσα στο `.trips__viewport`.
- Χρώματα με διαφάνεια γράφονται σε `rgb()` και όχι σε `color-mix()`, για συμβατότητα με παλιότερο Safari.
- Touch targets ≥ 44×44px: burger, links του menu (64px), controls και CTA.

### Mobile header & menu
- **Burger:** δύο γραμμές 1.5px Deep Earth, 28px και 18px, στοιχισμένες δεξιά, σε button 44×44.
  - Στο άνοιγμα γίνονται X (24px, ±45°) σε 400ms με `cubic-bezier(.65,0,.35,1)`.
  - Το `aria-label` αλλάζει μεταξύ «Άνοιγμα μενού» και «Κλείσιμο μενού».
- **Menu:**
  - Natural Linen, κάτω από το header, με hairline στο πάνω μέρος.
  - Links Didot 28–36px σε γραμμές 64px, με αρίθμηση σε Clay και λεπτές διαχωριστικές γραμμές. Στο κάτω μέρος, Instagram.
  - Fade 400ms και κλιμακωτή είσοδος των links. Στο κλείσιμο παίζει η έξοδος και μετά μπαίνει το `hidden`.
  - Scroll lock σε `html` και `body`. Το Tab κινείται μόνο ανάμεσα στο toggle και τα links. Κλείνει με Escape και όταν η οθόνη γίνει ≥ 1024px.
  - Bottom padding `max(48px, env(safe-area-inset-bottom))`.
  - Με reduced motion όλα γίνονται στιγμιαία.

## 4. Shape & motion tokens
- **Radius:** `--radius: 2px`, μόνο σε focus rings. Χωρίς σκιές και χωρίς glass.
- **Easing:**
  - `--ease-out: cubic-bezier(.16,1,.3,1)`
  - `--ease-in-out: cubic-bezier(.65,0,.35,1)`
  - CTA: `cubic-bezier(.22,1,.36,1)`
  - GSAP: `expo.out`, `power2.*`, `power3.out`
- **Durations:** `--dur-fast` 180ms, `--dur-base` 320ms. Nav hover 220ms. CTA 500/550ms.

---

## 5. Components

| Component | Αρχείο | Περιγραφή | States |
| --- | --- | --- | --- |
| **Masthead** | `partials/header.html` | 64/60px, πάντα sticky. Logo αριστερά, δεξιά Ταξίδια · Το Soma · Επικοινωνία │ Instagram. Στο scroll εμφανίζεται μόνο λεπτή κάτω γραμμή | `is-scrolled` |
| **Nav link** | v3.css §6 | 14px/500. Στο hover αλλάζει μόνο χρώμα (Clay, 220ms) | hover, focus-visible, `aria-current` = Clay + κουκκίδα 3px |
| **Mobile nav overlay** | header.html | Fullscreen Atlantic Green κάτω από το header. Μεγάλα Didot links με αρίθμηση | open/close, Escape, focus return, scroll lock |
| **The Travelling Line** (`.soma-link`) | `global/soma-link.html`, `global/travelling-line.html` | Track 1px Soft Stone + traveller 1.5px Clay (24%). Στο hover ο traveller πάει στη δεξιά άκρη (550ms) και το βέλος +6px (500ms). Το label δεν κινείται. Touch target 44px | hover, focus-visible, reduced motion. Παραλλαγή `--on-dark` (Linen + Warm Sand) |
| **Film toggle** (`.film-toggle`) | hero.html, philosophy.html | Pause/play μέσα στο frame, `aria-pressed` + ελληνικό `aria-label`. Παραλλαγή `--compact` (μόνο εικονίδιο) | playing/paused, focus-visible, κρυφό χωρίς JS |
| **Scroll cue** | hero.html | Λεπτή γραμμή με κίνηση, link στο `#after-hero` | reduced motion: στατική |
| **Hero split** | `front/hero.html` | 35/65, video first, overlays μέσα στο frame, Expanding Frame | — |
| **Destination cover** (`.dest`) | `front/destination.html` | Panoramic cover με τυπογραφία μέσα στην εικόνα | δυναμικό: εμφανίζεται / αφαιρείται |
| **Editorial collage** (`.phil`) | `front/philosophy.html` | 12-col σύνθεση με ambient frame, φωτογραφία, Flow Line | — |
| **Living Canvas** (`.canvas`) | `front/experience.html` | Τρεις σκηνές, HUD (eyebrow, `01 / 03`, segments) | `.is-pinned` (desktop), stacked (mobile / reduced / no-JS) |
| **Line mask** (`.line-mask`) | v3.css §13 | Μάσκα για masked reveal γραμμών τίτλου, με χώρο για τόνους και κάτω σκέλη | — |
| **Travel Collection** (`.trips`, `.trip`) | `front/travel-collection.html` | Overflow-aware σειρά: portrait frames 5 / 4 / 3 στήλες, meta (αριθμός Clay + ημερομηνίες), τίτλος Didot + βέλος | hover: zoom 1.04 + βέλος +6px · focus-visible · controls μόνο σε overflow (`disabled` στα άκρα) |
| **Portrait** (`.portrait`) | `front/people.html` | Πορτρέτο 4:5 με όνομα από κάτω. Placeholder: αρχικό γράμμα + σημείωση + διακεκομμένο πλαίσιο | photo / placeholder |
| **Memory Wall** (`.moments`, `.moment--NN`) | `front/moments.html` | Θέσεις ανά σειρά στη λίστα (01–08), αναλογίες 3:2 / 4:5 / 1:1, caption meta | βίντεο: pause/play (`film-toggle--compact`) |
| **Invitation** (`.invite-v3`) | `front/invitation.html` | Atlantic Green, Linen τίτλος H1, italic Warm Sand, Flow Line, Travelling Line on-dark | δυναμικό CTA |
| **Signature footer** (`.signature`) | `partials/footer.html` | Deep Earth: logo Linen, φράση italic Warm Sand, 3 ομάδες συνδέσμων, γραμμή 14% Linen, base με © και credit | hover Warm Sand · focus-visible Warm Sand |

**Reusable CTA με δεδομένα:**
`{{#with obj}}{{> template-parts/global/travelling-line.html}}{{/with}}`, όπου το `obj` έχει `label`, `url`, `variant`. Στο WordPress γίνεται `get_template_part( 'template-parts/global/travelling-line', null, $args )`.

---

### Χρώμα ανά ενότητα (Stage 03)
| Επιφάνεια | Χρήση | Κείμενο / contrast (υπολογισμένο) |
| --- | --- | --- |
| Warm Sand | Human Portraits | Deep Earth 10.18:1 (κείμενο, eyebrow) · Clay 3.77:1 (μόνο στο μεγάλο italic του H2, AA large) · Wild Sage 4.29:1 → **δεν χρησιμοποιείται** για μικρό κείμενο εδώ |
| Atlantic Green | Invitation | Linen 8.39:1 · Warm Sand 6.62:1 |
| Deep Earth | Footer | Linen 12.90:1 · Warm Sand 10.18:1 · Soft Stone 9.30:1 (σε 72–80% opacity για labels/base) |

## 6. Κανόνες accessibility (ισχύουν παντού)
- **Semantic HTML:** landmarks, ένα H1 ανά σελίδα, λογική ιεραρχία headings (H2 ανά ενότητα, H3 ανά κεφάλαιο).
- **Focus:** ορατό `:focus-visible` (Clay, ή Linen / Warm Sand πάνω σε σκούρα επιφάνεια). Touch targets 44px όπου γίνεται.
- **Motion:** όλη η κίνηση γράφεται για `prefers-reduced-motion: no-preference`. Με reduce: δεν υπάρχει pin ούτε autoplay και όλα τα λεκτικά είναι ορατά.
- **Χωρίς JS:** το περιεχόμενο είναι ορατό. Τα αρχικά κρυφά states μπαίνουν μόνο από JS.
- **Video:** muted, playsinline, poster. Παίζει μόνο όταν είναι ορατό, με pause/play μέσα στο frame. Η χειροκίνητη παύση γίνεται σεβαστή.
- **Ελληνικά κεφαλαία:** eyebrows γραμμένα ήδη χωρίς τόνους ή με `text-transform` και `lang="el"`.
