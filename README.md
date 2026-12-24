# אתר תיכון עירוני מקיף קריית חיים

אתר סטטי, ללא Wix וללא תלות בספריות. דרוש רק Node.

- בנייה: `node build.mjs` (הפלט נכתב לתיקייה `dist`; אפשר לשנות עם המשתנה `OUT`)
- עמודים: `src/pages` · כותרת ותפריט: `src/layout.html` ו-`MENU` בקובץ `build.mjs` · תחתית: `src/footer.html`
- שש הכרטיסיות בעמוד הבית: `CARDS` בקובץ `build.mjs`
- עיצוב: `src/site.css` · סגנונות טקסט: `src/css-text.css` · תמונות, סרטונים וגופנים: `src/static`

כל רכיב ממוקם לפי משתנים: `--x --y --w --h` במחשב, `--mx --my --mw --mh` בנייד (על בסיס רוחב 320).

הגופנים Poppins ו-Pinyon Script מופצים ברישיון SIL OFL.

## פרסום

ענף `main` הוא קוד המקור. ענף `gh-pages` הוא הפלט הבנוי, וממנו GitHub Pages מגיש את האתר.
לכתובת הזמנית בונים עם `BASE=/tikah-site NOINDEX=1`. לדומיין tikah.co.il בונים בלי המשתנים האלה.

## מקורות התמונות והסרטונים

יתר התמונות והסרטונים הועלו לאתר המקורי על ידי בית הספר. התמונות הבאות מחליפות תמונות מספריית Wix, שמותרות לשימוש רק באתר Wix:

| קובץ | רישיון | מקור |
|---|---|---|
| art-1.webp | Mixkit Stock Video Free License | https://mixkit.co/free-stock-video/a-couple-of-girls-during-a-pottery-class-40011/ |
| choose-1.webp + mountains.mp4 | Mixkit Stock Video Free License | https://mixkit.co/free-stock-video/swiss-alps-snow-time-lapse-4283/ |
| home-2.webp + clouds.mp4 | Mixkit Stock Video Free License | https://mixkit.co/free-stock-video/white-clouds-blue-sky-51102/ |
| lit-1.webp | Mixkit Stock Video Free License | https://mixkit.co/free-stock-video/boy-reading-a-book-in-a-library-4510/ |
| math-1.webp | Mixkit Stock Video Free License | https://mixkit.co/free-stock-video/student-makes-a-note-over-wooden-desk-filled-with-mathematical-50111/ |
| memorial-1.webp | CC0 1.0 | https://stocksnap.io/photo/candles-light-W1MD6OXURG (Nicola Fioravanti) |
| memorial-2.webp | CC0 1.0 | https://stocksnap.io/photo/dark-glass-4RYE263DJP (Pascal Müller) |
| pe-1.webp | Mixkit Stock Video Free License | https://mixkit.co/free-stock-video/person-swimming-in-a-pool-3173/ |
| science-1.webp | Mixkit Stock Video Free License | https://mixkit.co/free-stock-video/scientist-mixing-liquids-in-a-laboratory-4719/ |
| tracks-3.webp | CC0 1.0 | https://stocksnap.io/photo/beautiful-woman-BTFENA5E5V (Nick Demou) |
| tracks-4.webp | CC0 1.0 | https://stocksnap.io/photo/hiker-mountains-WESFMRUJB2 (Burst) |
| tracks-5.webp | CC0 1.0 | https://stocksnap.io/photo/woman-smartphone-MLEPUKHYUU (Icons8 team) |
| tracks-6.webp | CC0 1.0 | https://stocksnap.io/photo/building-apartment-HNR1252GQ6 (Steve Richey) |
| tracks-7.webp | איור מקורי שנוצר לאתר | — |
| tracks-8.webp | CC0 1.0 | https://stocksnap.io/photo/bills-money-11HX337XXR (Shopify) |
| upper-1.webp | איור מקורי שנוצר לאתר | — |
