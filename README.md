# Trinova – Platformë për mësim online

Projekt përfundimtar për lëndën **Programimi në WWW 2026**.

## Tema dhe qëllimi

**Tema:** platformë imagjinare për mësim online (EdTech).

**Qëllimi:** Trinova u mundëson studentëve të shfletojnë kurse online, t'i kërkojnë sipas titullit ose kategorisë, t'i ruajnë kurset e preferuara dhe të regjistrohen për një kurs përmes një formulari. Website-i është ndërtuar vetëm me **HTML5, CSS3 dhe JavaScript të thjeshtë (Vanilla JS)**, pa librari, framework ose backend.

**Autorët:**
- Yllka Dedinca
- Glauk Rraci
- Melos Klaiqi

## Si hapet projekti

1. Shkarkoni ose klononi repository-n.
2. Hapni skedarin `index.html` me dy klikime në çfarëdo shfletuesi modern (Chrome, Edge, Firefox).

Nuk nevojitet instalim, server ose internet: të gjitha imazhet janë lokale dhe përdoren vetëm fontet e sistemit.

## Struktura e projektit

```text
ProgramimiNeWWW2026_GrTrinova/
├── index.html       ballina
├── courses.html     katalogu i kurseve dhe lista e të preferuarave
├── register.html    formulari i regjistrimit
├── css/
│   └── style.css    stili i përbashkët për të gjitha faqet
├── js/
│   └── script.js    tri funksionalitetet JavaScript (A, B, C)
├── images/          ilustrime SVG (hero + 6 kurse)
└── README.md
```

## Funksionalitetet JavaScript

Të gjitha funksionalitetet janë në `js/script.js`. Në krye të skedarit janë konstantet (kufijtë dhe mesazhet). Çdo funksionalitet kontrollon fillimisht nëse elementet e tij ekzistojnë në faqe, prandaj i njëjti skedar ngarkohet në të tria faqet pa gabime në konsolë.

### A. Kërkimi dhe filtrimi i kurseve (`courses.html`)

- Kërkim sipas titullit gjatë shkrimit (pa dallim shkronjash të mëdha/vogla, me `trim()`) **dhe** filtrim sipas kategorisë.
- Kur asnjë kurs nuk përputhet, shfaqet mesazhi "No courses found".
- Butoni **Reset Filters** i shfaq përsëri të gjitha 6 kartelat.

| Funksioni | Çfarë bën |
|---|---|
| `filterCourses()` | Fsheh ose shfaq secilën kartelë sipas tekstit të kërkimit dhe kategorisë |
| `showNoResultsMessage(show)` | Shfaq ose fsheh mesazhin "No courses found" |
| `resetFilters()` | Zbraz kërkimin, zgjedh "All categories" dhe shfaq të gjitha kartelat |

### B. Formulari interaktiv i regjistrimit (`register.html`)

- Dërgimi real ndalohet me `event.preventDefault()`.
- Kontrolle shtesë përtej HTML-së: emri duhet të ketë të paktën `MIN_NAME_LENGTH` (3) karaktere pas `trim()`, emaili duhet të përputhet me një shprehje të rregullt (`EMAIL_PATTERN`), dhe kursi e niveli duhet të jenë zgjedhur.
- Për të dhëna të pavlefshme shfaqet mesazh i qartë nën fushë dhe fusha shënohet me ngjyrë të kuqe.
- Për të dhëna të sakta shfaqet një përmbledhje në faqe, me shënimin se është **vetëm demonstrim**: nuk dërgohet email dhe asgjë nuk ruhet në server. Pastaj formulari zbrazet.

| Funksioni | Çfarë bën |
|---|---|
| `handleRegisterSubmit(event)` | Ndalon dërgimin, pastron gabimet e vjetra, validon dhe shfaq përmbledhjen |
| `validateForm()` | Kontrollon fushat dhe kthen `true` vetëm nëse të gjitha janë të sakta |
| `showError(field, message)` | Shfaq mesazhin e gabimit nën fushë dhe e shënon fushën si të pavlefshme |
| `clearErrors()` | Heq të gjitha mesazhet e gabimit dhe shënimet e kuqe |
| `showConfirmation()` | Ndërton përmbledhjen e të dhënave me `createElement` dhe `textContent` |
| `addSummaryItem(list, label, value)` | Shton një rresht "Etiketa: vlera" në përmbledhje |

### C. Lista e kurseve të preferuara (`courses.html`)

- Butoni **Add to Favorites** e shton kursin në listë. Klikimi i dytë e heq atë (ndryshojnë teksti i butonit dhe `aria-pressed`).
- Çdo kurs në listë ka butonin **Remove**.
- Numëruesi dhe lista përditësohen menjëherë. Kur lista është bosh, shfaqet "You have no favorite courses yet."
- Lista ruhet vetëm në memorie (në një varg JavaScript), pa `localStorage`, prandaj zbrazet pas rifreskimit të faqes.

| Funksioni | Çfarë bën |
|---|---|
| `toggleFavorite(event)` | Shton ose heq kursin e klikuar |
| `removeFavorite(title)` | Heq një kurs nga vargu `favorites` |
| `getCourseTitle(button)` | Gjen titullin e kartelës ku ndodhet butoni |
| `createFavoriteItem(title)` | Krijon një `<li>` me titullin dhe butonin "Remove" |
| `updateFavoriteButtons()` | Përditëson tekstin dhe `aria-pressed` të butonave në kartela |
| `renderFavorites()` | Rindërton listën, numëruesin dhe mesazhin për listë bosh |

## Ndarja e punës

| Pjesa | Studenti | Përmbajtja | Commit |
|---|---|---|---|
| Turn 1 | Yllka Dedinca | `index.html`; header, nav dhe footer i përbashkët; skeletet e `courses.html` dhe `register.html`; imazhet SVG; baza e `style.css` (variablat, header/nav, hero, statistikat, kartelat e ballinës, fokusi, media query); konstantet në `script.js` | `0482542` |
| Turn 2 | Glauk Rraci | Përmbajtja e `courses.html` (kontrollet, 6 kartelat, të preferuarat); CSS për kontrollet, kartelat e katalogut dhe të preferuarat; JavaScript A dhe C | `7a42613` |
| Turn 3 | Melos Klaiqi | Formulari në `register.html`; CSS për formularin, gabimet dhe konfirmimin; JavaScript B; `README.md` | `[commit SHA]` |
| Punë e përbashkët | Të tre | Testimi përfundimtar (360px dhe 1000px, tasti Tab, konsola), korrigjimet e fundit | `[commit SHA]` |

## Burimet dhe licencat

- **Imazhet:** të gjitha ilustrimet SVG në `images/` (`hero.svg` dhe 6 imazhet e kurseve) janë krijuar posaçërisht për këtë projekt **me ndihmën e AI-së (Claude Code)**, dhe janë kontrolluar e përshtatur nga grupi. Nuk janë përdorur imazhe nga burime të jashtme, prandaj nuk ka licenca të palëve të treta.
- **Fontet:** përdoren vetëm fontet e sistemit (`system-ui`, `Segoe UI`, `Roboto`, `Arial`). Nuk përdoren Google Fonts ose burime të jashtme.
- **Të dhënat:** emrat e instruktorëve, çmimet dhe statistikat janë të trilluara dhe shënohen në faqe si të dhëna demonstruese.
- **Kodi ose materialet e përshtatura:** `[shënoni këtu burimet që keni përdorur, p.sh. MDN Web Docs, ose shkruani "Nuk kemi përshtatur kod nga burime të jashtme"]`

## Deklarimi i përdorimit të AI-së

**Mjeti:** Claude Code (Anthropic), modeli Claude Opus 5.5.

**Pjesët ku është përdorur AI:**
- gjenerimi i strukturës HTML të tri faqeve,
- gjenerimi i stileve CSS,
- gjenerimi i kodit JavaScript për funksionalitetet A, B dhe C,
- krijimi i ilustrimeve SVG,
- shkrimi i këtij README,
- testimi automatik në shfletues (kërkimi, filtri, të preferuarat, formulari, gabimet në konsolë).

Secili student e ka punuar pjesën e vet me ndihmën e AI-së, e ka rishikuar dhe e ka bërë commit me llogarinë e vet.

**Çfarë kemi verifikuar:** `[p.sh. faqet në 360px dhe 1000px, navigimin me Tab, funksionimin e kërkimit, të preferuarave dhe formularit]`

**Çfarë kemi ndryshuar manualisht:** `[shënoni ndryshimet që keni bërë vetë në kod ose tekst]`
