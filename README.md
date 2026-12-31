# Solo Bagpacker Portfolio — Angular

Amandeep ka one-page portfolio, Angular standalone components mein.
Har section ek component hai, taaki code asaani se samajh aaye.

## Chalao (Run)

```bash
npm install
ng serve
```

Phir browser mein http://localhost:4200 kholo.

## Build (live karne ke liye)

```bash
ng build
```

Output `dist/portfolio/browser/` mein milega — wahi folder Netlify / GitHub Pages par daalo.

## Structure

```
src/
  index.html          <- page shell, fonts, title
  main.ts             <- app start
  styles.css          <- poora design system (global CSS)
  assets/             <- photos (img-01.jpg ... img-24.jpg)
  app/
    app.component.*   <- saare sections jodta hai + interactions (JS)
    hero/             <- first banner (Version 10)
    socials/          <- social links tiles
    journeys/         <- My Journeys, 12 places
    beyond-twelve/    <- Beyond the Twelve, 19 chips
    group-trip/       <- Akele aao, dost bana ke jao
    camera-roll/      <- From my camera roll
    about/            <- Weekdays I build software
    footer/
```

Har component mein 3 files hain: `.component.html` (design),
`.component.css` (us section ki style note), `.component.ts` (logic).
Social links badalne hain to `src/app/app.component.ts` mein
`SOCIAL_LINKS` list edit karo.
