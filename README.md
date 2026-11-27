# Soma Retreat Lab · website v1.0

Στατικό πρωτότυπο της αρχικής σελίδας (μόνο ελληνικά), γραμμένο ώστε να γίνει
αργότερα custom WordPress theme χωρίς πληρωμένα plugins.

## Τρέξιμο τοπικά

```bash
node build.mjs          # συναρμολογεί τα partials σε public/index.html
npx serve public        # ή οποιοσδήποτε static server
```

Δεν χρειάζεται `npm install` για το site. Το Netlify τρέχει μόνο `node build.mjs`
και δημοσιεύει τον φάκελο `public/` (δες `netlify.toml`). Η φόρμα χρησιμοποιεί
Netlify Forms (δωρεάν).

## Δομή (ονόματα = μελλοντικά αρχεία WordPress)

| Εδώ | WordPress |
| --- | --- |
| `src/partials/header.html` | `header.php` |
| `src/partials/footer.html` | `footer.php` |
| `src/templates/front-page.html` | `front-page.php` |
| `src/template-parts/front/*.html` | `template-parts/front/*.php` (`get_template_part()`) |
| `src/template-parts/retreat/chapter.html` | `template-parts/retreat/chapter.php` (μέσα σε loop) |
| `src/data/retreats.json` | custom post type `retreat` + custom fields |
| `src/data/site.json` | ρυθμίσεις θέματος (Customizer / options page) |
| `public/assets/css/main.css`, `public/assets/js/*.js` | ίδια αρχεία, `wp_enqueue_*` |

Η σύνταξη στα partials αντιστοιχεί 1 προς 1: `{{> file}}` → `get_template_part()`,
`{{#each past}}` → `WP_Query` loop, `{{title}}` → `esc_html( get_field() )`,
`{{img slug}}` → `wp_get_attachment_image()` (srcset + lazy + blur placeholder).

## Media

Τα αρχικά αρχεία (`images/`, `videos/`, `text/`) μένουν τοπικά και δεν ανεβαίνουν
στο git. Οι βελτιστοποιημένες κόπιες (AVIF + WebP σε 480/960/1600px, βίντεο H.264
χωρίς ήχο, 8s loop) βρίσκονται στο `public/assets/media/` και φτιάχνονται με:

```bash
npm i -D sharp ffmpeg-static
node tools/optimize-media.cjs
```

Για να προσθέσεις φωτογραφία: βάλε μια γραμμή στο `IMAGES` του
`tools/optimize-media.cjs`, τρέξε το script, και χρησιμοποίησε το slug στο JSON.

## Τι κάνει η σελίδα

- **Γραμμή του logo**: το σώμα-«S» ζωγραφίζεται στο φόρτωμα και συνεχίζει ως μία
  γραμμή («η διαδρομή») που ακολουθεί το scroll στα περιθώρια όλης της σελίδας.
- **Χρώμα ανά κεφάλαιο**: βασική ταυτότητα «Χέννα & Ατλαντικός». Η Τενερίφη παίρνει
  «Λάβα & Αφρό», η Σλοβενία «Ρόδο ερήμου», η Φοινικούντα τον Ατλαντικό, το Μαρόκο
  βαθιά χέννα. Το φόντο αλλάζει απαλά καθώς περνάς από ενότητα σε ενότητα.
- **3D σφαίρα που αναπνέει** (Three.js, φορτώνει μόνο όταν πλησιάσεις): 4″ εισπνοή,
  4″ εκπνοή. Χωρίς WebGL ή με reduced motion → CSS εκδοχή.
- Αντίστροφη μέτρηση για το επόμενο ταξίδι, οριζόντια gallery, word-by-word
  αποκάλυψη κειμένου, μάσκες στις εικόνες, κόκκος φιλμ, «αναπνέων» cursor.
- Χωρίς JavaScript ή CDN η σελίδα διαβάζεται κανονικά. Με `prefers-reduced-motion`
  σβήνουν όλα τα εφέ.

## Εκκρεμότητες / placeholders

- Logo: η γραμμή είναι σχεδιασμένη με το χέρι από το JPG. Θέλουμε το επίσημο SVG.
- Email, WhatsApp, Instagram link: placeholders στο `src/data/site.json`.
- Δεν υπάρχουν φωτογραφίες από Τενερίφη: χρησιμοποιούνται καρέ από βίντεο.
- Τιμή Τενερίφης, όροι, πολιτική απορρήτου.
- Οι γραμματοσειρές φορτώνουν από Google Fonts. Στο WordPress να γίνουν self-hosted (GDPR).
