# Hair Diamond Beauty

Website van kapsalon Hair Diamond Beauty in Antwerpen: [hairdiamondbeauty.be](https://hairdiamondbeauty.be/). Gewone HTML, CSS en een klein beetje JavaScript, zonder build-stap. GitHub Pages publiceert de branch `main`.

## Structuur
- `index.html`, `balayage.html`, `privacy.html`, `404.html`: de pagina's
- `assets/css/site.css`: opmaak
- `assets/js/site.js`: menu op gsm, groepen bij de prijzen, regel "Vandaag"
- `images/`, `fonts/`: foto's en lettertypes

## Aanpassen
- Een prijs of uur staat op de pagina en in het JSON-LD-blok bovenaan die pagina. Pas beide aan.
- De regel "Vandaag" leest de urentabel in `index.html`. `data-dagen` zegt voor welke dagen een rij geldt (0 is zondag).

## Lokaal bekijken
`python3 -m http.server` in deze map, daarna `http://localhost:8000`.
