# Soma Retreat Lab · Design System

*Πηγή αλήθειας: `public/assets/css/v3.css` (+ `hero.js`, `front-sections.js`, `archive.js`, `main.js`) · Κλείδωμα: **Stage 04, 28/11/2026** · Επέκταση: **Stage 05 / 05.1** (σελίδα Ταξίδια §10.15–10.20, Motion Language §14)*

Το έγγραφο περιγράφει την **πραγματική, εγκεκριμένη υλοποίηση** της αρχικής σελίδας. Είναι η βασική αναφορά για τις εσωτερικές σελίδες και για το custom WordPress theme.
- Οι τιμές τυπογραφίας της §4 είναι **μετρημένες** (computed styles σε Chrome, 320 → 1920px).
- Τα contrast ratios της §3 είναι **υπολογισμένα** από τα hex.
- Το `v3.css` φορτώνεται μετά το legacy `main.css`. Τα tokens της v2 δείχνουν στα αντίστοιχα της v3, άρα όλο το site έχει μία παλέτα και μία οικογένεια γραμματοσειρών.
- Στο WordPress τα tokens περνούν στο `theme.json` (palette, fontFamilies, fontSizes, spacing). Τα sections γίνονται `template-parts/*.php`, όπως ήδη ονομάζονται.

**Ενότητες:**
1. Brand concept
2. Creative direction
3. Color palette
4. Typography scale
5. Responsive typography
6. Spacing system
7. Grid system
8. Breakpoints
9. Desktop & mobile art direction
10. Reusable components
11. Interactive states
12. The Travelling Line
13. Mobile navigation
14. Motion language
15. Media treatment
16. Accessibility guidelines
17. Performance guidelines
18. Intentional design exceptions
19. Κανόνες για τις εσωτερικές σελίδες

---

## 1. Brand concept
**«The Art of Feeling Alive.»** Το Soma δεν πουλά προορισμούς αλλά το πώς νιώθεις όταν κινείσαι, εξερευνάς και μοιράζεσαι μαζί με άλλους.

Το site λειτουργεί σαν **ταξιδιωτικό περιοδικό με κινηματογραφικές στιγμές**:
- ήρεμες σελίδες Linen με editorial τυπογραφία,
- που ανοίγουν σε μεγάλες εικόνες και ξανακλείνουν σε κείμενο.

Τρία ρήματα οργανώνουν το περιεχόμενο: **Κινήσου · Ανακάλυψε · Μοιράσου**. Οι άνθρωποι είναι το κέντρο. Το τοπίο είναι το σκηνικό.

## 2. Creative direction
- **Editorial ποικιλία, όχι επανάληψη.** Κάθε ενότητα έχει δική της σύνθεση: split, panoramic cover, collage, pinned chapters, scroller, πορτρέτα, ασύμμετρο τοίχος, κεντραρισμένη πρόσκληση. Η ποικιλία είναι **σκόπιμη** και δεν ομογενοποιείται.
- **Δύο ρυθμοί:**
  - «Αναπνοή»: Linen, πολύ κενό, τυπογραφία.
  - «Βύθιση»: full-bleed media με τυπογραφία μέσα στην εικόνα.
  Εναλλάσσονται: Hero (βύθιση) → Destination (βύθιση, με ανάσα Linen πριν) → Philosophy (αναπνοή) → Living Canvas (βύθιση) → Collection / People / Moments (αναπνοή) → Invitation (σκούρο κλείσιμο) → Footer.
- **Ήπια πολυτέλεια:** χωρίς σκιές, χωρίς glassmorphism, χωρίς gradients ως διακόσμηση, χωρίς badges. Ακτίνα 2px μόνο σε focus rings.
- **Χρώμα με φειδώ:** το Clay είναι το μόνο accent (italic έμφαση, traveller, αριθμοί). Οι σκούρες επιφάνειες (Atlantic Green, Deep Earth) εμφανίζονται μόνο στο κλείσιμο.
- **Αυθεντικότητα:** οι πραγματικές φωτογραφίες Soma δεν αναμειγνύονται με generic σε ενότητες που υπονοούν πραγματικούς συμμετέχοντες (Collection, People, Moments).

Αναλυτικά: `docs/CREATIVE-DIRECTION.md`.

---

## 3. Color palette
### Primitives (κλειδωμένα, κανένα νέο χρώμα)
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
| Token | Τιμή | Ρόλος | Contrast (υπολογισμένο από hex) |
| --- | --- | --- | --- |
| `--color-bg` | Linen | Κύριο φόντο | — |
| `--color-text` | Deep Earth | Κείμενο | 12.9:1 σε Linen |
| `--color-text-muted` | Wild Sage | Eyebrows, meta, δευτερεύον κείμενο | 5.5:1 σε Linen |
| `--color-accent` | Clay | Italic έμφαση, traveller, αριθμοί κεφαλαίων | 4.8:1 σε Linen |
| `--color-focus` | Clay | Focus ring | — |
| `--color-immersive` | Atlantic Green | Invitation, φόντο media πριν φορτώσουν | — |
| `--color-on-immersive` | Linen | Κείμενο σε σκούρο | 8.4:1 σε Atlantic Green |
| `--color-surface` / `-quiet` | Warm Sand / Soft Stone | People, track του CTA | — |
| `--color-line` / `-strong` | Deep Earth 14% / 32% | Hairlines, divider | — |

### Επιφάνειες ανά ενότητα
| Επιφάνεια | Ενότητα | Επιτρεπτά κείμενα (υπολογισμένο contrast) |
| --- | --- | --- |
| Linen | Hero, Philosophy, Collection, Moments, mobile menu | Deep Earth 12.9 · Wild Sage 5.5 · Clay 4.8 |
| Warm Sand | Human Portraits | Deep Earth 10.18 · Clay 3.77 **μόνο σε μεγάλο italic** · Wild Sage 4.29 → **όχι** σε μικρό κείμενο |
| Atlantic Green | Invitation | Linen 8.39 · Warm Sand 6.62 |
| Deep Earth | Footer | Linen 12.90 · Warm Sand 10.18 · Soft Stone 9.30 (labels στο 72–80%) |
| Φωτογραφία / video | Hero, Destination, Canvas | Linen με **τοπική** σκίαση πίσω από το κείμενο και ελαφρύ `text-shadow`. Δεν μετριέται pixel προς pixel (§16) |

**Κανόνας:** διαφάνειες γράφονται ως `rgb(r g b / a)`, ποτέ `color-mix()` (συμβατότητα με παλιότερο Safari).

---

## 4. Typography scale
### Γραμματοσειρές (self-hosted, OFL 1.1, κλειδωμένες)
| Οικογένεια | Αρχεία | Ρόλος |
| --- | --- | --- |
| **GFS Didot** | regular 41 KB, **πραγματικό italic** 33 KB (subset Latin + Greek, από Greek Font Society / CTAN) | Display, τίτλοι, italic έμφαση |
| **Manrope** | variable 200–800, subsets Greek / Latin / Latin-ext | Κείμενο, UI, meta |

- **Επαλήθευση (Stage 04, Chrome):** φορτώνουν `GFS Didot 400 normal`, `GFS Didot 400 italic` και Manrope 200–800. Το italic είναι **αληθινό**, όχι συνθετικό.
- **Ελληνικά:** πλήρες αλφάβητο, τόνοι και διαλυτικά (fontkit στα αρχεία). Οπτικά ελέγχθηκαν τόνοι σε κεφαλαία και μικρά, π.χ. «Άνθρωποι», «Όλα», «Ανακάλυψε».
- **Κεφαλαία meta:** `text-transform: uppercase` με `lang="el"`, άρα οι τόνοι πέφτουν σωστά («ΤΑΞΙΔΙΑ ΠΟΥ ΕΧΟΥΜΕ ΖΗΣΕΙ»).
- **Fallbacks με metric overrides:** `Didot Fallback` → Georgia, `Manrope Fallback` → Arial. Το κείμενο δεν μετακινείται όταν φορτώνει η γραμματοσειρά (CLS φόρτωσης = 0, §17).
- `font-display: swap`. Preload μόνο το GFS Didot regular (H1 του hero).

### Tokens
| Token | Τιμή |
| --- | --- |
| `--font-display` | `"GFS Didot", "Didot Fallback", Georgia, serif` |
| `--font-body` | `"Manrope", "Manrope Fallback", Arial, system-ui, sans-serif` |
| `--fs-hero` | mobile/tablet `clamp(2.25rem, 1.7rem + 2.6vw, 2.75rem)` · desktop `clamp(3rem, 1.2vw + 3.1vh + .4rem, 4rem)` |
| `--fs-h1` | `clamp(2.375rem, 1.5rem + 3.6vw, 5rem)`: H1 εσωτερικών σελίδων (38 → 80) |
| `--fs-display` | `clamp(2.625rem, 1.55rem + 4.3vw, 5.625rem)` |
| `--fs-h2` | desktop `clamp(2rem, 1.4rem + 2.4vw, 4rem)` · < 1024 `clamp(1.75rem, 1.35rem + 2vw, 2.25rem)` |
| `--fs-h3` | desktop `clamp(1.5rem, 1.3rem + .6vw, 2.25rem)` · < 1024 `clamp(1.375rem, 1.2rem + .8vw, 1.625rem)` |
| `--fs-lead` | desktop `clamp(1.125rem, 1.05rem + .3vw, 1.25rem)` · < 1024 `1.0625rem` |
| `--fs-body` / `--fs-ui` / `--fs-meta` | 16 / 15 / 12px |
| `--lh-display` / `--lh-heading` / `--lh-body` | 1.06 / 1.12 / 1.65 (1.6 < 1024) |
| `--tracking-meta` | .16em |

### Ρόλοι (μετρημένα μεγέθη σε px: 320 / 390 / 768 / 1024 / 1440 / 1920)
| Ρόλος | Family · weight · style | Μέγεθος | Line-height | Tracking | Χρήση |
| --- | --- | --- | --- | --- | --- |
| **H1** hero | Didot 400, έμφαση italic Clay | 36 / 37 / 44 / 48 / 52 / 63 | 1.08 | −.01em | Μόνο ένα H1 ανά σελίδα. `text-wrap: balance` |
| **H2** section | Didot 400, 2η γραμμή italic Clay | 28 / 29 / 36 / 47 / 57 / 64 | 1.12 | −.01em | Philosophy, Collection, People, Moments, Invitation. **Ίδιο token σε όλα** |
| **H2 display** (προορισμός) | Didot 400 | 50 / 53 / 64 / 101 / 132 / 152 | .92 | −.02em | Μόνο πάνω σε εικόνα. Εξαίρεση §18 |
| **H3 display** (κεφάλαια canvas) | Didot 400 (03: italic) | 45 / 48 / 63 / 77 / 102 / 131 | .95 | −.02em | Μόνο πάνω σε εικόνα. Εξαίρεση §18 |
| **H3** (τίτλος ταξιδιού, όνομα πορτρέτου) | Didot 400 | 22 / 22 / 25 / 27 / 29 / 32 | 1.1 | 0 | Κάρτες και πορτρέτα |
| **H4** | — | — | — | — | **Δεν χρειάζεται** στην αρχική. Για εσωτερικές: Manrope 600, 18px, 1.3 (πρόταση) |
| **Body large** (lead) | Manrope 400 | 16 / 16 / 16 / 20 / 20 / 20 | 1.55 | 0 | People, Invitation, κείμενο κεφαλαίων. `text-wrap: pretty` |
| **Body regular** | Manrope 400 | 16 / 16 / 16 / 17 / 17 / 17 | 1.65 (1.6 mobile) | 0 | Philosophy, εσωτερικές σελίδες |
| **Body small** | Manrope 400 | 15 / 15 / 15 / 16 / 16 / 16 | 1.55 | 0 | Κείμενο προορισμού, hero text (16 σταθερό) |
| **Display subtitle** | Didot 400 italic | 22 / 23 / 26 / 28 / 32 / 34 | 1.12 | 0 | Υπότιτλος προορισμού |
| **Pull phrase** | Didot 400 italic | 20 / 20 / 28 / 31 / 36 / 36 | 1.2 | 0 | Φράση του Memory Wall |
| **Eyebrow** | Manrope 600, uppercase | 12 | 1.65 | .16em | Wild Sage σε Linen, Deep Earth σε Warm Sand |
| **Meta** | Manrope 600, uppercase | 12 | 1.65 | .16em | Ημερομηνίες, αριθμός (Clay), meta κεφαλαίων |
| **Caption** | Manrope 600, uppercase | 12 | 1.65 | .16em | Λεζάντες Memory Wall, label του hero frame |
| **Navigation** desktop | Manrope 500 | 14 | 1.65 | .01em | Masthead |
| **Navigation** mobile menu | Didot 400 | 28 → 36 | 1.15 | 0 | Links του Linen menu |
| **Menu contact row** | Manrope 500 | 14 | 1.2 | .01em | Instagram │ τηλέφωνο |
| **CTA** (Travelling Line) | Manrope 500 | 15 | 1.2 | .01em | Όλα τα CTA |
| **Video control** | Manrope 600, uppercase | 12 | 1 | .16em | «Παύση / Αναπαραγωγή» |
| **Footer phrase** | Didot 400 italic | 16 | 1.4 | .01em | «Soma Retreat Lab» (από 28/11, αντί για το slogan) |
| **Footer heading** | Manrope 600, uppercase | 12 | 1.65 | .16em | Εξερεύνησε, Πληροφορίες, Επικοινωνία |
| **Footer link / text** | Manrope 400 | 16 | 1.65 | 0 | Links, τηλέφωνο, email |
| **Footer base** | Manrope 400 | 13 | 1.5 | 0 | ©, credit |

### Line breaking (Stage 04)
- `text-wrap: balance`: όλοι οι τίτλοι, eyebrows, meta lines, υπότιτλοι, κείμενο κεφαλαίων, φράση footer.
- `text-wrap: pretty`: όλο το running text.
- **Διαχωριστικά meta** (« · ») δένονται με non-breaking space στην προηγούμενη λέξη. Η γραμμή δεν αρχίζει ποτέ με «·».
- Οι τίτλοι με `line-mask` σπάνε **χειροκίνητα** ανά γραμμή (data: `title`, `titleEm`). Δεν προστίθενται `<br>` στο HTML.

## 5. Responsive typography
- Όλα τα μεγέθη είναι fluid (`clamp`). Το H1 του hero στο desktop εξαρτάται και από το **ύψος** (`vh`), ώστε η στήλη να μη χρειάζεται ποτέ scroll στα 1366×650.
- Στα < 1024px τα `--fs-h2` / `--fs-h3` / `--fs-lead` ορίζονται ξανά στο v3.css §18.1. Μικραίνουν, ώστε οι τίτλοι να μην κυριαρχούν στην οθόνη.
- Το body δεν πέφτει ποτέ κάτω από 16px. Τα meta μένουν 12px σε όλα τα πλάτη.
- Τα display titles (προορισμός, κεφάλαια) μικραίνουν αναλογικά με το πλάτος και δεν κόβονται στα 320px (μάσκες με padding για τόνους και κάτω σκέλη).
- **Text zoom 200%:** χωρίς οριζόντιο overflow. Το hero μεγαλώνει ώστε να χωρά το κείμενο (Stage 04).

---

## 6. Spacing system
**Κλίμακα:** `--space-1…8` = 8 · 16 · 24 · 32 · 48 · 64 · 96 · 128px.

| Token / τιμή | Mobile < 768 | Tablet 768–1023 | Desktop ≥ 1024 | Ρόλος |
| --- | --- | --- | --- | --- |
| `--gutter-page` / `--margin` | `clamp(20px, 5.6vw, 24px)` | 40px | `clamp(48px, 4.4vw, 80px)` | **Text gutter**: κανένα κείμενο πιο κοντά στην άκρη |
| `--edge` | — (μόνο full-bleed) | — | `clamp(20px, 1.7vw, 32px)` | Περίμετρος των media (header, hero frame, cover, canvas). **Όχι για κείμενο** |
| `--section-y` | `clamp(52px, 15vw, 64px)` | 80px | 96–128 (`--space-7/8`) | Κάθετος ρυθμός ανάμεσα σε sections |
| Hero → Destination | 32–40 | 48–56 | 64–80 | «Ανάσα» Linen (Stage 02.1) |
| Heading → body | 16–24 (`--space-2/3`) | 24 | 24–32 | |
| Body → CTA | 8–24 | 24 | 24–32 | Το CTA έχει επιπλέον 18px εσωτερικό padding-top (touch target) |
| Media → caption | 8–16 | 12–16 | 16 (`.trip__meta` margin-top 16) | Captions κάτω από τα media |
| Nav | gap 28px (desktop links) · menu rows 64px · contact row 28px κάτω από τα links | | | |
| Footer | padding 64 / 24 · column gap `--gutter` · row gap 48 | | | |

**Κανόνες:**
- Τα sections δεν «κολλάνε»: κάθε μετάβαση έχει είτε `--section-y` είτε αλλαγή επιφάνειας (Warm Sand, Atlantic Green, Deep Earth) που λειτουργεί ως όριο.
- Τα pin spacers (hero, canvas) δεν αφήνουν κενά. Επαληθεύτηκε σε 5 desktop μεγέθη (§HOMEPAGE-QA).
- Δεν υπάρχει global `overflow-x: hidden/clip`. Οριζόντιο scroll επιτρέπεται μόνο μέσα στο `.trips__viewport`.

## 7. Grid system
- **Στήλες:** 4 (mobile) / 8 (≥ 768) / 12 (≥ 1024) μέσω `--columns`. Gutter 16 / 24 / 24px (`--gutter`).
- **Container:** `--container: 1440px`, `margin-inline: auto`, padding `--margin`. Πάνω από 1440 + margins μεγαλώνει μόνο το κενό στα πλάγια.
- **Full-bleed:** hero, destination, canvas δεν έχουν container. Ορίζονται από την περίμετρο `--edge`.
- **Editorial συνθέσεις (σκόπιμα ασύμμετρες):**
  - Hero 35 / 65.
  - Philosophy 12-col collage.
  - Collection frames 5 / 4 / 3 στήλες σε διαφορετικά ύψη.
  - Moments: θέσεις 01–08 σε 12 στήλες.
  - People: 2 στήλες, max 880px, κεντραρισμένα.

## 8. Breakpoints
| Όνομα | Τιμή | Τι αλλάζει |
| --- | --- | --- |
| Mobile | < 48em (768px) | 4 στήλες, burger + Linen menu, stacked sections, κανένα pin |
| Tablet | 48em–63.99em | 8 στήλες, gutter 40, ίδια λογική με mobile (burger, χωρίς pin) |
| Desktop | ≥ 64em (1024px) | 12 στήλες, masthead links, **pins** (hero Expanding Frame, Living Canvas), parallax |
| Wide | ≥ 80em (1280px) | Μόνο λεπτές προσαρμογές (π.χ. collection) |

Όλα τα mobile overrides ζουν στο v3.css §18 μέσα σε `@media (max-width: 63.99em)`. Το desktop δεν τα βλέπει.

---

## 9. Desktop & mobile art direction
| Ενότητα | Desktop | Mobile |
| --- | --- | --- |
| Header | 64px, logo · links · │ · Instagram | 60px, logo · animated burger |
| Hero | 35/65 split, video frame, Expanding Frame στο scroll | Κείμενο πάνω, frame 4:5 (max 72svh) από κάτω, χωρίς pin, χωρίς scroll cue |
| Destination | Panoramic cover μέσα στην περίμετρο, τίτλος κάτω αριστερά, aside δεξιά | Full-bleed portrait cover, focus `focusMobile`, τυπογραφία στο κάτω μέρος |
| Philosophy | 12-col collage με parallax | Τίτλος, φωτογραφία + μικρό ambient frame που επικαλύπτει, κείμενο |
| Living Canvas | Pinned, 3 σκηνές με clip transitions, HUD | 3 στοιβαγμένες κάρτες με αρίθμηση `01 / 03` |
| Collection | Overflow-aware σειρά (controls μόνο αν ξεχειλίζει) | Horizontal swipe στο viewport, με controls και progress |
| People | 2 πορτρέτα σε Warm Sand | Ίδιο, μικρότερη κλίμακα, κάτω αλλαγή ύψους (offset) |
| Moments | Ασύμμετρος τοίχος 8 θέσεων | 2 στήλες με offsets, φράση ανάμεσα |
| Invitation | Κεντραρισμένη σε Atlantic Green | Ίδια |
| Footer | 4 στήλες | Brand, μετά 2 στήλες nav, μετά επικοινωνία |

**Κανόνας:** το mobile δεν είναι συμπιεσμένο desktop. Έχει δικές του συνθέσεις (Stage 03.1) και **δεν** παίρνει desktop motion (pins, parallax frames).

---

## 10. Reusable components
Κάθε component: HTML → CSS classes → tokens → παραλλαγές → states → a11y → JS.

### 10.1 Desktop header (`.masthead`)
- **HTML:** `partials/header.html` → `header.masthead[data-header] > .masthead__inner > a.masthead__logo + nav.masthead__nav[aria-label="Κύρια πλοήγηση"] > ul.masthead__links > li > a.nav-link` + διαχωριστικό + Instagram icon link.
- **Tokens:** `--header-h` 64, `--edge`, `--nav-fg`, `--nav-fg-hover`.
- **States:** `is-scrolled` (μόνο hairline κάτω). Hover: μόνο χρώμα Clay, 220ms. `aria-current="page"`: Clay + κουκκίδα 3px. Focus: ring Clay 2px.
- **JS:** `main.js` (scroll class).

### 10.2 Mobile header + animated burger (`.masthead__toggle`, `.burger`)
- **HTML:** `button.masthead__toggle[data-menu-toggle][aria-expanded][aria-controls="nav-overlay"][aria-label="Άνοιγμα μενού"] > span.burger > span.burger__line ×2`.
- **Spec:** δύο γραμμές 1.5px Deep Earth (28px και 18px, στοιχισμένες δεξιά). Button 44×44. Στο άνοιγμα γίνονται X 24px (±45°) σε 400ms `cubic-bezier(.65,0,.35,1)`.
- **A11y:** το `aria-label` αλλάζει σε «Κλείσιμο μενού» και το `aria-expanded` ενημερώνεται.
- **JS:** `main.js` (menu controller).

### 10.3 Mobile navigation (`#nav-overlay`)
Βλ. §13.

### 10.4 The Travelling Line CTA (`.soma-link`)
Βλ. §12.

### 10.5 Standard text links
- Στο κείμενο: υπογράμμιση 1px, offset .3em, χρώμα κειμένου, hover Clay.
- Στο footer: Linen, hover Warm Sand.
- Focus: ring 2px (Clay σε ανοιχτό, Warm Sand σε σκούρο).
- Εξωτερικά links: `target="_blank" rel="noopener"` + sr-only «(ανοίγει σε νέα καρτέλα)».

### 10.6 Retreat destination cover (`.dest`)
- **HTML:** `section.dest[data-dest] > article.dest__item[data-dest-item][data-starts]` (ένα ανά επερχόμενο retreat, όλα εκτός του πρώτου `hidden`) `> .dest__media(img) + .dest__shade + .dest__content(.dest__top, h2.dest__title > .dest__mask > .dest__title-i, .dest__aside)`.
- **Δεδομένα:** `retreats.json → cover {image, focus, focusMobile, region, subtitle, text}`, `start` με offset.
- **Δυναμικό:** inline script μετά το section. Κρατά το πρώτο retreat με `start > now` (ρολόι επισκέπτη). Αν δεν υπάρχει, **αφαιρεί όλο το section** πριν το paint (χωρίς κενό, χωρίς ScrollTrigger).
- **JS:** `front-sections.js` (scale reveal, title mask, fades).

### 10.7 Retreat collection item (`.trip`)
- **HTML:** `li.trip[data-trip][data-ends] > a.trip__link[aria-label="Τίτλος, ημερομηνίες"] > span.trip__frame(img) + span.trip__meta(.trip__num Clay, .trip__dates) + span.trip__title(Didot + βέλος)`.
- **States:** hover zoom 1.04 της εικόνας + βέλος +6px. Focus ring.
- **Section:** `.trips[data-max="4"]`. Κρατά μόνο όσα έχουν `end < now`, έως 4, νεότερο πρώτο. Αν κανένα, αφαιρείται.
- **Controls** (`.trips__controls`): εμφανίζονται μόνο αν η σειρά ξεχειλίζει. `disabled` στα άκρα.
- **JS:** `front-sections.js` (scroller: buttons, progress bar, mouse drag με κατώφλι 6px, keyboard).

### 10.8 Team portrait (`.portrait`)
- **HTML:** `li > figure.portrait > (picture | .portrait__ph) + figcaption`.
- **Αναλογία:** 4:5.
- **Placeholder** (όσο `photo: null`): αρχικό γράμμα Didot σε Soft Stone + «ΦΩΤΟΓΡΑΦΙΑ ΣΥΝΤΟΜΑ» (Deep Earth). Δεν μπαίνει ποτέ generic φωτογραφία.

### 10.9 Editorial media frame (`.media`, `picture`)
- Παράγεται από `{{img slug sizes class loading}}` → `picture.media` με AVIF + WebP srcset, `width` / `height`, `aspect-ratio` και LQIP (`--lqip`) ως φόντο μέχρι να φορτώσει.
- Μετά τη φόρτωση: class `is-loaded`.
- Τα decorative frames έχουν `alt=""`. Όλα τα υπόλοιπα έχουν περιγραφικό ελληνικό alt.

### 10.10 Video player controls (`.film-toggle`)
- **HTML:** `button.film-toggle[data-film-toggle][aria-pressed]` με κείμενο «Παύση / Αναπαραγωγή» + εικονίδιο.
- **Παραλλαγή `--compact`:** μόνο εικονίδιο, με `aria-label`. Χρησιμοποιείται σε ambient και moments.
- **Κανόνες:**
  - Παίζει μόνο όταν είναι ορατό (IntersectionObserver).
  - Η χειροκίνητη παύση γίνεται σεβαστή όταν το video ξαναμπεί στην οθόνη.
  - Με reduced motion: χωρίς autoplay.
  - Χωρίς JS το control είναι κρυφό.
- **JS:** `hero.js` (hero film), `front-sections.js` (`[data-ambient]`).

### 10.11 Gallery navigation & progress indicators
- **Collection:** `.trips__btn` (44×44, `aria-label` «Προηγούμενα / Επόμενα ταξίδια») + `.trips__progress-bar` (scaleX).
- **Living Canvas HUD:** `nav[aria-label="Κεφάλαια"]` με links `#chapter-*`, `01 / 03` και segments (`.canvas__segs`).

### 10.12 Section heading (`.line-mask`)
- **HTML:** `h2 > span.line-mask > span.line-mask__i[data-line]` ανά γραμμή. Η 2η γραμμή είναι `em` (italic Clay).
- Eyebrow `p.t-meta` πάνω από τον τίτλο.
- Η μάσκα έχει padding .04em / .12em, για τόνους και κάτω σκέλη.

### 10.13 Footer (`.signature`)
- **HTML:** `footer.signature > .signature__grid` με 4 στήλες:
  - brand: logo, φράση, Instagram;
  - `nav[aria-labelledby]` «Εξερεύνησε»;
  - `nav[aria-labelledby]` «Πληροφορίες»;
  - Επικοινωνία: τηλέφωνο **+30 697 462 2417** ως `tel:` link (επιβεβαιωμένο, χρώμα του contact, hover Warm Sand), email ακόμα placeholder ως **απλό κείμενο**.
- Από κάτω, `.signature__base` με © (`data-year`) και credit.
- **States:** hover Warm Sand, focus ring Warm Sand.

### 10.14 Dynamic invitation CTA (`.invite-v3`)
- Για κάθε επερχόμενο retreat αποδίδεται `div[data-invite-cta][data-starts]` με Travelling Line «Έλα μαζί μας» → σελίδα retreat. Υπάρχει και fallback `[data-fallback]` «Κράτησέ με ενήμερο» → `/epikoinonia/?retreat=next`.
- Το inline script κρατά το σωστό CTA με βάση το ρολόι του επισκέπτη.

### 10.15 Editorial page introduction (`.arc-intro`) · Stage 05
- **HTML:** `section > .arc-intro__grid(p.t-meta eyebrow, h1 > .line-mask ×2, .arc-intro__aside(body, signature))` + `nav.arc-intro__anchors > ul > li[data-anchor] > a.arc-anchor`.
- **Typography:** H1 `--fs-h1`, desktop `clamp(3.5rem, 1.6rem + 3.4vw, 5rem)`, 2η γραμμή italic Clay. Body `--fs-lead`. Υπογραφή: `t-meta` σε Clay.
- **Anchors:** Manrope 15/500, βέλος προς τα κάτω (+3px στο hover). Ύψος 52px, ανάμεσα σε hairlines. Smooth scroll μόνο χωρίς reduced motion. Τα sections έχουν `scroll-margin-top: 24px` (+ `scroll-padding-top` του html = header + 16).
- **Δυναμικό:** κάθε anchor αφαιρείται όταν λείπει η ενότητά του. Το nav αφαιρείται αν δεν μείνει κανένα.
- **Χρήση στις εσωτερικές σελίδες:** το βασικό opening κάθε σελίδας λίστας (χωρίς hero φωτογραφία).

### 10.16 Featured retreat · «The Departure Ticket» (`.arc-ticket[data-variant="featured"]`)
- **HTML:** `article.arc-ticket[data-ticket][data-starts][data-ends] > .arc-ticket__media(img) + .arc-ticket__body(h3.arc-ticket__title > a, .arc-ticket__when(label, dates <time>, meta), .arc-ticket__story(subtitle, text, CTA), .arc-ticket__highlights(label, ul > li(svg.arc-icon <use>, span)))`.
- **Desktop:** φωτογραφία ύψους `clamp(320px, 52vh, 560px)`, μετά 12-col spread: τίτλος `--fs-display` (1–7) │ ημερομηνίες με κάθετη hairline (8–12) · hairline · story (1–6) │ highlights (8–12).
- **Mobile:** φωτογραφία 4:5 (max 72svh), τίτλος, ημερομηνίες ανάμεσα σε hairlines, story, highlights, CTA (σειρά μέσω `display: contents` + `order`).
- **Κανόνες:** κανένα κείμενο πάνω στη φωτογραφία, καμία κάρτα, σκιά ή rounded corner, κανένα γραφικό εισιτηρίου. Τα highlights εμφανίζονται μόνο όταν υπάρχουν δεδομένα. Ποτέ τιμές ή θέσεις χωρίς επιβεβαίωση.
- **Icons:** `/assets/img/arc-icons.svg` (symbols `mountain`, `wave`, `pilates`, `spa`). Outline 1.2px, 22px, Clay.

### 10.17 Additional upcoming retreat (`data-variant="second"` / `"index"`)
- **2 επερχόμενα:** το δεύτερο σε μικρότερη κλίμακα: εικόνα 4:3 (1–5) και κείμενο (7–12). Τίτλος `--fs-h2`, χωρίς μακρύ κείμενο και highlights.
- **3+ επερχόμενα:** compact index rows (ημερομηνίες │ τίτλος │ τοποθεσία │ βέλος). Το link του τίτλου καλύπτει όλη τη γραμμή με `::after`. Βέλος +6px στο hover και focus.
- Ο ίδιος markup για όλες τις παραλλαγές. Το `data-variant` μπαίνει από το date-state script.

### 10.18 Library entry · «The Editorial Travel Library» (`.arc-entry`) · Stage 05.1
*(Αντικατέστησε την κατακόρυφη λίστα του Stage 05, που απορρίφθηκε.)*
- **HTML:** `li.arc-entry[data-past][data-ends][data-retreat-year] > a.arc-entry__link`, που περιέχει media 4:5, μια γραμμή meta (ημερομηνίες `<time>` και διαγώνιο βέλος), `h3` και τοποθεσία. **Ένα** link, χωρίς nested interactive στοιχεία, χωρίς φόντο, σκιές, γωνίες, badges ή περιγραφές.
- **Grid** (`ol.arc-grid`):
  - 1 στήλη < 360px;
  - 2 στήλες 360–767px (gap 12–16px, τίτλος 20–24px, ημερομηνίες με tracking .1em);
  - 3 στήλες ≥ 768px (gap `--gutter`, row gap 64 / 96px).

  Με 1–2 εγγραφές το grid μένει 3 στηλών (καμία μεγέθυνση).
- **The Editorial Shift** (hover σε fine pointer και `:focus-visible`, transitions στα default states):
  - img `scale(1.075)` σε 760ms;
  - τίτλος +5px και Clay σε 560ms;
  - βέλος (3px, −3px) και Clay σε 460ms;
  - easing `--ease-soma`.

  Σταθερό frame και σταθερό ύψος εγγραφής.
- **Reduced motion:** μόνο χρώμα, βέλος 2px, χωρίς zoom και χωρίς μετατόπιση τίτλου.
- **Gotcha:** το legacy `.js .media img` (main.css) ορίζει transition opacity. Χρειάζεται selector `.arc-entry__media .media img` για να μη χαθεί το transform transition.

### 10.18a Pagination (`.arc-pager`) και φίλτρο έτους (`.arc-years`) · Stage 05.1
- **Pagination:** 9 ανά σελίδα, crawlable `/retreats/page/N/` (στατικά αρχεία · WP `paginate_links()`).
  - Prev · αριθμοί condensed (1 … n−1 n n+1 … last) · next.
  - `aria-current="page"` με γραμμή Clay 1px. Ανενεργά βέλη στα άκρα.
  - «Σελίδα X από Y · N ταξίδια» (`aria-live`).
  - Manrope 15/500, targets 44×44, χωρίς φόντο.
  - Αλλαγή στη θέση της: fade 320ms → εναλλαγή → fade in 400ms (power3.out, y 10px), `pushState`, back / forward, ομαλή επιστροφή στον τίτλο και focus σε αυτόν. Τα entry animations δεν ξαναπαίζουν.
- **Φίλτρο έτους:** μόνο όταν υπάρχουν 2+ έτη έναρξης. «Όλα τα έτη» + έτη σε φθίνουσα σειρά, ως links με `?year=` και `aria-current`, με υπογράμμιση Clay που «ανοίγει» (scaleX, 450ms).
  - Η αλλαγή έτους γυρίζει πάντα στη σελίδα 1.
- **Data attributes:** `data-retreat-year` / `data-filter-year` / `data-countlabel`. **Όχι** `data-year` ή `data-count`: το footer script και το legacy main.js γράφουν πάνω τους.

### 10.19 Empty state (`.arc-empty`)
- Warm Sand, compact: eyebrow (Deep Earth), H2 `--fs-h2` με italic Clay (AA large), κείμενο `--fs-lead`, Travelling Line.
- **Κανόνες:** χωρίς φόρμα newsletter. Το CTA οδηγεί στην Επικοινωνία με `?retreat=next`.

### 10.20 Closing note (`.arc-note`) και «Σε εξέλιξη» (`.arc-now`)
- **Closing note:** Linen, hairline μέσα στο gutter (background line), eyebrow, H2 με italic Clay (1–7), κείμενο και CTA (9–12). Κανένα Atlantic Green, καμία φωτογραφία.
- **Σε εξέλιξη:** γραμμή με κουκκίδα και «ΣΕ ΕΞΕΛΙΞΗ» σε Clay, τίτλο Didot, meta και υπογραμμισμένο ενημερωτικό link. **Ποτέ** CTA συμμετοχής.

**Reusable CTA με δεδομένα:**
`{{#with obj}}{{> template-parts/global/travelling-line.html}}{{/with}}`, όπου το `obj` έχει `{label, url, variant}`. Στο WordPress γίνεται `get_template_part( 'template-parts/global/travelling-line', null, $args )`.

## 11. Interactive states
| State | Κανόνας |
| --- | --- |
| Hover | Μόνο χρώμα (links), κίνηση traveller + βέλος (CTA), zoom 1.04 (εικόνες collection). Ποτέ αλλαγή layout ή μεγέθους κειμένου |
| Focus-visible | Ring 2px, offset 4–6px, radius 2px. Clay σε ανοιχτό φόντο, Linen / Warm Sand σε σκούρο. Το focus ενεργοποιεί και το hover state του CTA |
| Active / current | `aria-current="page"` → Clay + κουκκίδα. Burger: X. Toggle: `aria-pressed` |
| Disabled | Collection controls στα άκρα: `disabled`, opacity .3, χωρίς pointer |
| Loading | LQIP blur → `is-loaded`. Video: poster μέχρι να υπάρξουν δεδομένα |
| Touch | Targets ≥ 44×44 για controls, burger, CTA. Menu rows 64px |

## 12. The Travelling Line (`.soma-link`) · κλειδωμένο interaction
- **HTML:** `a.soma-link[.soma-link--on-dark] > span.soma-link__label + svg.soma-link__arrow + span.soma-link__track > span.soma-link__traveller`.
- **Spec:**
  - Track 1px Soft Stone σε όλο το πλάτος.
  - Traveller 1.5px Clay στο 24% του πλάτους, στην αρχή.
  - Label Manrope 500 / 15px.
  - Padding-block 18 / 8 → touch target 44px.
- **Hover / focus:** ο traveller ταξιδεύει στη δεξιά άκρη (`translateX(316.67%)`, 550ms `cubic-bezier(.22,1,.36,1)`). Το βέλος +6px (500ms). Το label **δεν** κινείται.
- **On-dark:** label Linen, track Linen 28%, traveller Warm Sand.
- **Reduced motion:** μεταβάσεις 1ms (το state αλλάζει, η κίνηση όχι).
- **Χρήση:** **όλα** τα CTA του site. Δεν υπάρχουν κουμπιά-κουτιά.

## 13. Mobile navigation (`#nav-overlay`) · κλειδωμένο
- **Επιφάνεια:** Natural Linen κάτω από το header (60px), hairline στο πάνω μέρος. Fade 400ms.
- **Links:**
  - `ol` με Didot 28–36px, γραμμές 64px, αρίθμηση Clay, λεπτές διαχωριστικές γραμμές.
  - Κλιμακωτή είσοδος στο άνοιγμα. Στο κλείσιμο παίζει η έξοδος και μετά μπαίνει το `hidden` (420ms).
- **Contact row** (28px κάτω από τα links):
  - `ul.nav-overlay__contact`: Instagram (outline icon 17px, link) │ τηλέφωνο (outline icon, `tel:+306974622417` link, hover Clay).
  - Manrope 14 / 500, Deep Earth, divider 1×16px. Fade με καθυστέρηση 320ms.
- **Συμπεριφορά:**
  - Scroll lock **μόνο** στο root (`html.menu-open { overflow: hidden }`). **Ποτέ** `overflow: hidden` και στο `body`: γίνεται δικό του scroll container και το sticky header «φεύγει» από την οθόνη όταν η σελίδα έχει κυλήσει (bug που διορθώθηκε στις 28/11). Το overlay έχει `overscroll-behavior: contain`.
  - Το Tab κινείται μόνο ανάμεσα στο toggle και τα links.
  - Το Escape κλείνει το menu και επιστρέφει το focus στο toggle.
  - Κλείνει αυτόματα στα ≥ 1024px.
  - Safe-area padding.
- **Reduced motion:** όλα στιγμιαία.
- **28/11 (bug fix):** open/close ελέγχθηκε σε 7 πλάτη (320–820) × 6 θέσεις κύλισης (κορυφή → τέλος), landscape, reduced motion και εσωτερική σελίδα. Το burger μένει ορατό, το menu ανοίγει και κλείνει, η θέση κύλισης διατηρείται, η σελίδα δεν κυλά από πίσω.
- **Stage 04:** ελέγχθηκε με γρήγορα διαδοχικά taps (1, 2, 5, 7). Η τελική κατάσταση συμφωνεί πάντα: `aria-expanded`, class, scroll lock, label.

---

## 14. Motion language · «Soma Motion Language»
**Αρχή:** η κίνηση **αποκαλύπτει**, δεν διακοσμεί. Είναι αργή στην είσοδο, σταθερή στην ανάγνωση και δεν επαναλαμβάνεται χωρίς λόγο. Κανένα νέο animation μετά το Stage 04.

| Οικογένεια | Easing | Διάρκεια | Πού |
| --- | --- | --- | --- |
| **Reveal τίτλου** (mask γραμμής) | `expo.out` (αρχική) · **`power3.out` (εσωτερικές σελίδες, από Stage 05.1)** | 1.2–1.4s (αρχική) · **0.9s, stagger .09** (εσωτερικές) | Section titles, destination title |
| **Fade-up υποστηρικτικών** | `power2.out` | .8–1.1s, y 10–18px, stagger .08–.12 | Eyebrows, κείμενο, CTA |
| **Clip reveal media** | `expo.inOut` (αρχική) · **`power2.inOut` + scale 1.06 → 1 (εσωτερικές)** | 1.3s · **1.05s** | Hero frame (από κάτω), Moments, People · featured retreat |
| **Scrubbed** (ακολουθεί το scroll) | `none`, scrub .6–1 | Μήκος σε vh | Expanding Frame (0.7vh), Living Canvas (1.3vh), parallax |
| **Living Canvas transitions** | `power3.inOut` (clip), `power2.in/out` (κείμενα), `power1.in` (dim) | Timeline 2.7 μονάδες | Κεφάλαια 01 → 03 |
| **UI** | `--ease-out` `cubic-bezier(.16,1,.3,1)`, `--ease-in-out` `cubic-bezier(.65,0,.35,1)`, **`--ease-soma` `cubic-bezier(.22,1,.36,1)`** (CTA και όλα τα νέα components) | χρώμα 250–300ms · βέλη 400–500ms · CTA 550ms · zoom 650–800ms · pagination 300–400ms | Nav hover, burger, menu, CTA, archive |

**Κανόνες:**
1. **Pins μόνο στο desktop** (≥ 64em): hero Expanding Frame και Living Canvas. Κανένα άλλο pin.
2. **`gsap.matchMedia()`** για κάθε responsive animation. Στην αλλαγή breakpoint καθαρίζουν triggers και inline styles. Επαληθεύτηκε με desktop → mobile → desktop στην ίδια σελίδα.
3. **Reverse scroll** επιστρέφει ακριβώς στην αρχική κατάσταση (pixel-compared, εκτός του frame του video).
4. **Reveals `once: true`** για κείμενα. Τα scrubbed εφέ είναι αμφίδρομα.
5. **Reduced motion, ανά interaction (Stage 05.1, όχι γενικός διακόπτης):**
   - Μένουν: χρώμα, opacity, υπογραμμίσεις, **The Travelling Line**, μικρά βέλη, fade του menu (260ms).
   - Γίνονται ηπιότερα: τα reveals γίνονται fades χωρίς μετατόπιση. Κανένα zoom, κανένα clip, κανένα pin, κανένα autoplay, κανένα parallax.
   - Οι cinematic ενότητες της αρχικής μένουν στατικές με reduce, όπως εγκρίθηκαν.
   - **Απαγορεύεται** γενικός κανόνας τύπου `* { transition-duration: .01ms !important }`.
6. **Χωρίς JS / χωρίς GSAP:** το περιεχόμενο είναι ορατό (fail-open). Τα αρχικά κρυφά states μπαίνουν μόνο από JS.
7. **Layout stability:** animations σε `transform`, `opacity`, `clip-path`. Όχι σε `top/left/width/height` (Stage 04: το scrim του hero πέρασε σε transform).
8. **Video:** παίζει μόνο όταν είναι ορατό. Η χειροκίνητη παύση κερδίζει.
9. **Καμία αρχική κατάσταση μετά το πρώτο paint** (Stage 05.1). Ό,τι είναι ορατό στην πρώτη οθόνη το κρύβει ένα pre-paint guard (CSS + inline class, fail-open). Τα υπόλοιπα κρύβονται εκτός οθόνης και αποκαλύπτονται με `gsap.to`. **Όχι** `gsap.from()` σε deferred script για στοιχεία της πρώτης οθόνης, **όχι** `batch` + `from`.
10. **Transitions στα default states**, ποτέ μόνο στο `:hover`. Μόνο custom properties που ορίζονται στο `:root` (όχι component-scoped όπως το `--sl-ease`).
11. **Motion Quality Pass, υποχρεωτικό για κάθε σελίδα:**
    - δείγματα computed τιμών για enter / leave / rapid hover / reverse scroll / reduced motion;
    - recording;
    - 0 console messages.

## 15. Media treatment
- **Formats:**
  - εικόνες AVIF + WebP σε 3–4 πλάτη, LQIP, `width` / `height`, `loading="lazy"` εκτός του hero;
  - video H.264 MP4, muted, `playsinline`, poster, `preload="none"` (ambient) ή `metadata` (hero).
- **Αναλογίες:**
  - hero 16:9 (desktop) / 4:5 (mobile);
  - destination panoramic (desktop) / portrait (mobile);
  - canvas 16:9;
  - collection portrait;
  - portraits 4:5;
  - moments 3:2 / 4:5 / 1:1.
- **Focus points:** κάθε cover έχει `focus` / `focusMobile` (object-position) στα δεδομένα.
- **Κείμενο πάνω σε εικόνα:** μόνο Linen, με τοπική σκίαση (gradient) και ελαφρύ `text-shadow`. Ποτέ σε «καθαρή» φωτεινή περιοχή.
- **Originals:** δεν τροποποιούνται ποτέ. Οι web κόπιες παράγονται από `tools/*.cjs`.
- **Generic υλικό:** μόνο σε ατμοσφαιρικές ενότητες (hero film, destination, canvas, philosophy). **Ποτέ** σε ενότητες που υπονοούν πραγματικούς ανθρώπους ή ταξίδια του Soma.

---

## 16. Accessibility guidelines (στόχος WCAG 2.2 AA)
- **Semantic HTML:**
  - landmarks (`header`, `nav` με label, `main#main`, `footer`);
  - **ένα H1**;
  - H2 ανά ενότητα, H3 ανά κεφάλαιο ή κάρτα;
  - `lang="el"`.
- **Skip link** «Μετάβαση στο περιεχόμενο» → `#main`.
- **Focus:** ορατό `:focus-visible` σε όλα τα interactive. Λογική σειρά Tab. Focus trap και Escape στο mobile menu, με επιστροφή focus.
- **Ονόματα:**
  - κάθε link και control έχει accessible name;
  - εξωτερικά links: «(ανοίγει σε νέα καρτέλα)»;
  - links καρτών: σύντομο `aria-label` «Τίτλος, ημερομηνίες».
- **Εικόνες:** περιγραφικό ελληνικό alt. Decorative (poster του hero, διακοσμητικά SVG) `alt=""` / `aria-hidden`.
- **Video:** `aria-label` με περιγραφή, χωρίς ήχο, ορατό pause/play.
- **Contrast:**
  - σε συμπαγή φόντα όλα ≥ 4.5:1 (μικρό) ή ≥ 3:1 (μεγάλο). Scripted έλεγχος Stage 04: 0 αποτυχίες.
  - Κείμενο πάνω σε εικόνα: τοπική σκίαση, **δεν μετριέται** αυτόματα.
- **Touch targets:** ≥ 44×44 όπου γίνεται. Ελάχιστο WCAG 2.2: 24×24. Εξαίρεση: inline links μέσα σε πρόταση.
- **Reduced motion:** βλ. §14.5.
- **Text zoom 200% / reflow 320px:** χωρίς οριζόντιο scroll και χωρίς κομμένο περιεχόμενο.
- **Placeholders:**
  - μη επιβεβαιωμένα τηλέφωνα και emails είναι **απλό κείμενο**, ποτέ `tel:` / `mailto:`;
  - χωρίς accessibility overlays.

## 17. Performance guidelines
- **Hero:**
  - preload του poster με τα **ίδια** `sizes` με το `<img>`;
  - `fetchpriority="high"`;
  - video `preload="metadata"`, δύο πηγές (1280 / 1920) με `media`.
- **Below the fold:** όλες οι εικόνες `lazy`, όλα τα video `preload="none"` με poster. Τα ambient ξεκινούν μόνο όταν είναι ορατά και σταματούν εκτός οθόνης.
- **Fonts:** self-hosted WOFF2, subsets, `swap`, metric-matched fallbacks, preload μόνο της display γραμματοσειράς του H1.
- **CSS:**
  - `main.css` (legacy) + `v3.css`, render-blocking, σύνολο περίπου 100 KB uncompressed;
  - coverage στην αρχική: main.css 8%, v3.css 51% (μετρημένο).
  - Βλ. HOMEPAGE-QA, πρόταση P-04.
- **JS:** GSAP + ScrollTrigger από cdnjs και 3 τοπικά scripts, όλα `defer`.
- **Stability:** CLS φόρτωσης 0. Animations μόνο σε transform / opacity / clip-path.
- **Lab τιμές (Stage 04, Chrome):** βλ. `HOMEPAGE-QA-REPORT.md §6`. Lighthouse δεν εκτελέστηκε.

---

## 18. Intentional design exceptions
| Εξαίρεση | Γιατί |
| --- | --- |
| Display titles (προορισμός 50–152px, κεφάλαια 45–131px) εκτός της κλίμακας H2/H3 | Είναι **cinematic typography** μέσα σε full-bleed εικόνα, όχι section headings. Δεν εξισώνονται με το `--fs-h2` |
| Line-height .92–.95 στα display | Οπτικά σφιχτό στο μεγάλο μέγεθος. Οι μάσκες έχουν padding για τόνους |
| H1 hero με ύψος στο clamp (`vh`) | Η στήλη 35% πρέπει να χωρά χωρίς scroll σε κοντές οθόνες laptop |
| Hero text 16px σε όλα τα πλάτη (όχι lead 20) | Ήρεμη ιεραρχία δίπλα στο video. Ο τίτλος κυριαρχεί |
| Eyebrow canvas ως **H2** («Η ΕΜΠΕΙΡΙΑ SOMA») | Δίνει όνομα στην ενότητα για screen readers. Οι τρεις σκηνές είναι H3 |
| Κεφάλαιο 03 «Μοιράσου.» σε italic, στοιχισμένο δεξιά | Ρυθμική αλλαγή στο τρίτο κεφάλαιο (Stage 02) |
| Clay σε Warm Sand (3.77:1) | Μόνο στο μεγάλο italic H2 της People (AA large) |
| Λεζάντες Memory Wall με ονόματα χωρών, όχι περιγραφές | Editorial ύφος. Η περιγραφή βρίσκεται στο alt |
| `--edge` (16–32px) μικρότερο από το text gutter | Η περίμετρος αφορά **μόνο** media, για να «αναπνέουν» τα κάδρα |

## 19. Κανόνες για τις εσωτερικές σελίδες
1. **Ίδια tokens, κανένα νέο χρώμα ή γραμματοσειρά.** H1 εσωτερικών: `--fs-h1` (38 → 80px), Didot 400, με προαιρετική 2η γραμμή italic Clay.
2. **Ένα H1 ανά σελίδα.** H2 με το ίδιο `--fs-h2` και το pattern `line-mask` + eyebrow `t-meta`.
3. **Header και footer** ως partials, αμετάβλητα. Το `aria-current` στο σωστό link.
4. **CTA μόνο ως Travelling Line.** Σε σκούρο φόντο, παραλλαγή `--on-dark`.
5. **Container 1440 + `--margin`.** Text gutter ≥ 20px στο mobile. Χωρίς global overflow hacks.
6. **Ρυθμός αναπνοή / βύθιση:** κάθε σελίδα ανοίγει με μία ήρεμη τυπογραφική ή media σύνθεση. Χωρίς δεύτερο «hero» μέσα στη σελίδα.
7. **Pins:** καμία νέα pinned ενότητα χωρίς έγκριση. Για reveals χρησιμοποιούνται οι οικογένειες της §14.
8. **Ενιαίος κανόνας ημερομηνιών** σε όλο το site: επερχόμενο `start > now` · σε εξέλιξη `start ≤ now ≤ end` · ολοκληρωμένο `end < now`. Το build αποδίδει υποψήφιους και ένα inline script αποφασίζει με το ρολόι του επισκέπτη (αρχική, Ταξίδια).
9. **Δεδομένα από `retreats.json` / `site.json`** (WP: CPT `retreat` + meta, Customizer). Τα draft, cancelled και unpublished δεν αποδίδονται πουθενά (Stage 04).
9. **Placeholders αναγνωρίσιμα:** email και πορτρέτα όπως στην αρχική (το τηλέφωνο είναι πλέον επιβεβαιωμένο, `site.json → footer.phone / phoneHref`). Καμία λειτουργική `tel:` / `mailto:` πριν από επιβεβαίωση.
10. **Φόρμες** (Επικοινωνία): labels, μηνύματα σφάλματος στα ελληνικά, honeypot, χωρίς paid plugin. Το `?retreat=next` προεπιλέγει «μελλοντικά ταξίδια».
11. **Πριν από κάθε σελίδα:** reference screenshots, QA στα 15 viewports, reduced motion, keyboard και **Motion Quality Pass** (§14.11).
12. **Λίστες που μεγαλώνουν** (archive, journal): grid ίδιου component, 9 ανά σελίδα, crawlable `/…/page/N/`, φίλτρα μόνο όταν βοηθούν πραγματικά (π.χ. έτος με 2+ έτη). Όχι infinite scroll, όχι slider για ολόκληρο το archive.

## 20. Stage 05.2: συμπληρώσεις
- **Κοινή typography scale (υποχρεωτική):**
  - H1 κάθε σελίδας = `--fs-hero` (mobile) / `--fs-hero-desk` (desktop), line-height 1.08;
  - H2 = `--fs-h2`;
  - H3 / τίτλοι καρτών / ημερομηνίες σε σύνθεση = `--fs-h3`;
  - lead = `--fs-lead`, body = `--fs-body`, meta = `--fs-meta`.

  Display μεγέθη μόνο πάνω σε εικόνα (αρχική).
- **Νέα components:**
  - `.arc-way` (editorial δύο φωτογραφιών);
  - `.arc-world` (χάρτης: `.arc-pin` buttons 44×44 με ring και label, `.arc-world__opt` selector, `.arc-stop` panel με cross-fade σε σταθερό grid cell);
  - `.arc-acc` (accordion με `grid-template-rows`, +/−).
- **Χάρτης:** `tools/make-world-map.cjs` → `world-of-soma.svg` + `map.json`. Χρώματα: γη Soft Stone, σύνορα Linen, φόντο Warm Sand, markers Atlantic Green / Clay.
- **Client Preview Mode:** `site.json → preview` (βλ. STAGE-05.2 §6).
