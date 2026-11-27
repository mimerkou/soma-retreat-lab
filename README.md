# Soma Retreat Lab · website v1.1

Στατικό site (μόνο ελληνικά), γραμμένο ώστε να γίνει αργότερα custom WordPress
theme **χωρίς πληρωμένα plugins**.

## Σελίδες

| URL | Template | WordPress |
| --- | --- | --- |
| `/` | `src/templates/front-page.html` | `front-page.php` |
| `/retreats/` | `src/templates/archive-retreat.html` | `archive-retreat.php` |
| `/retreats/<slug>/` | `src/templates/single-retreat.html` | `single-retreat.php` |
| `/omada/` | `src/templates/page-omada.html` | `page-omada.php` |
| `/epikoinonia/` | `src/templates/page-epikoinonia.html` | `page-epikoinonia.php` |
| `/politiki-aporritou/`, `/oroi-symmetochis/` | `src/templates/page.html` | `page.php` |
| `/404.html` | `src/templates/404.html` | `404.php` |

Κοινά κομμάτια: `src/partials/header.html` → `header.php`, `src/partials/footer.html` →
`footer.php`, `src/template-parts/**` → `get_template_part()`.

Δεδομένα: `src/data/retreats.json` = custom post type `retreat` με δικά μας πεδία
(`register_post_meta` + meta boxes μέσα στο theme), `src/data/site.json` = Customizer.
Νέο retreat = ένα νέο αντικείμενο στο JSON (στο WordPress: ένα νέο post). Η αρχική
δείχνει μόνο το επόμενο ταξίδι και τα 3 πιο πρόσφατα, το αρχείο τα δείχνει όλα με φίλτρα.

## Τρέξιμο τοπικά

```bash
node build.mjs          # φτιάχνει όλες τις σελίδες στο public/
npx serve public        # ή οποιοσδήποτε static server
```

Netlify: `node build.mjs`, publish `public/` (δες `netlify.toml`). Η φόρμα δουλεύει με
Netlify Forms (δωρεάν). Στο WordPress γίνεται μικρός handler στο theme (`wp_mail`).

## Logo

Το επίσημο `soma-logo.svg` αντιγράφεται αυτούσιο στο `public/assets/img/soma-logo.svg`.
Το build βγάζει από αυτό το `soma-logo-sprite.svg` με τα **ίδια ακριβώς path data**,
ώστε να φορτώνεται μία φορά. Αλλάζει μόνο το χρώμα (σκούρο σε ανοιχτό φόντο, άμμος σε
σκούρο). Στο φόρτωμα αποκαλύπτεται με μια προσωρινή μάσκα, που αφαιρείται στο τέλος.

## Χρώματα

Βάση «Χέννα & Ατλαντικός». Κάθε ταξίδι έχει μία απόχρωση από την ίδια οικογένεια:
Τενερίφη (βαθύς Ατλαντικός + ηφαιστειακή χέννα), Σλοβενία (ροζ-άμμος), Φοινικούντα
(θαλασσινή ομίχλη), Μαρόκο (βαθιά χέννα). Τα χρώματα «λιώνουν» σταδιακά με το scroll.

## Media

Τα αρχικά αρχεία (`images/`, `videos/`, `text/`) μένουν τοπικά. Οι κόπιες για web
(AVIF + WebP, βίντεο H.264 χωρίς ήχο) φτιάχνονται με:

```bash
npm i -D sharp ffmpeg-static
node tools/optimize-media.cjs      # μόνο τα νέα· --force για όλα
```

## Εκκρεμότητες

- Email, WhatsApp, Instagram: placeholders στο `src/data/site.json`.
- Τενερίφη: τιμή, αναλυτικό πρόγραμμα, φωτογραφίες (τώρα καρέ από βίντεο).
- Η ομάδα: κείμενα και φωτογραφίες για Κωνσταντίνο και Δέσποινα.
- Νομικά: πρότυπα κείμενα προς έλεγχο.
- Γραμματοσειρές: στο WordPress να γίνουν self-hosted (GDPR).
