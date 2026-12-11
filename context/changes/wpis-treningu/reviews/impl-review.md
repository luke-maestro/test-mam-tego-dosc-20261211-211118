<!-- IMPL-REVIEW-REPORT -->
# Implementation Review: Suma minut pod listą treningów

- **Plan**: context/changes/wpis-treningu/plan.md
- **Scope**: Phase 1 of 1
- **Date**: 2026-12-11
- **Verdict**: APPROVED
- **Findings**: 0 critical, 0 warnings, 3 observations

Zakres: `e4137d4..HEAD` (pierwszy commit zmiany 35376b5 leży na gałęzi, nie na main). Punkty dodatkowe: (1) sekrety w CI — gałąź nie dodaje ani nie zmienia plików w `.github/workflows/` ani w `context/changes/wpis-treningu/chronione/.github/workflows/`, brak uwag; (2) migracje bazy — gałąź nie dodaje migracji (projekt nie ma bazy), brak uwag.

Kryteria: C1, C2, C3 — `node --test` przyjęte z O1 (`runs/2026-12-11-120000-goal-implement.md`), commit 0842322. C4 — linia `- suma: node narzedzia/suma.js` w `CLAUDE.md:33`, starter `narzedzia/suma.js` ma wzór `na_zywo.js` (instancja z `PORT`, wynik do `NA_ZYWO_WYNIK`); polecenie startera przyjęte z O2, commit 0842322. C5 — `git diff --exit-code 35376b5 HEAD -- src/odpowiedz.js` exit 0 (też O3). Wszystkie spełnione.

## Findings

### F1 — brak reguły: nagłówek czasu procesora może nie działać w Workerze na Cloudflare

- **Severity**: 👁 OBSERVATION
- **Location**: src/odpowiedz.js:3
- **Detail**: `html()` woła `process.cpuUsage()`, a `wrangler.toml` nie ma flagi `nodejs_compat`. W środowisku Workers globalny `process` raczej nie istnieje (a z flagą `cpuUsage` raczej nie jest zaimplementowane); nie sprawdzono tego na Cloudflare. Kod pochodzi z commitu 35376b5, który człowiek kazał zostawić (C5), więc ta zmiana go nie wprowadziła i nie pogarsza; dokłada jednak sumę na ścieżce `/`, na której opierają się C3 i C4 w wersji wdrożonej. `node --test` i `suma.js` z `PORT` biegną w Node, więc tego nie wykryją.
- **Example**: Ania otwiera `/` na adresie wersji; scenariusz i C4 oczekują strony z „Suma: 87 min”, a w Workerze kod prawdopodobnie rzuca `ReferenceError` i strona odpowiada 500.
- **Fix**: Nie w tej zmianie (C5): po wgraniu wersji bez włączenia uruchomić `suma.js` bez `PORT` na adresie wersji; jeśli `/` nie da 200, osobna zmiana z `nodejs_compat` w `wrangler.toml` albo zmianą nagłówka.
- **Decision**: AUTO-SKIP (przypadek szczególny): Hipoteza niesprawdzona na Cloudflare, a kod pochodzi z commitu 35376b5, który człowiek kazał zostawić (C5, „nie przerabiaj”). Poprawka wymagałaby zmiany `src/odpowiedz.js` albo `wrangler.toml` poza zakresem tej zmiany, a zwykłe sprawdzenie `suma.js` na adresie wersji bez włączenia i tak pokaże, czy `/` odpowiada 200.

### F2 — suma.js: mylący powód przy statusie 200 bez sumy

- **Severity**: 👁 OBSERVATION
- **Location**: narzedzia/suma.js:25-27
- **Detail**: Gdy odpowiedź ma status 200, ale bez „Suma: 87 min”, wynik to „nie przeszło” z powodem „strona odpowiada HTTP 200”, który nie wskazuje przyczyny.
- **Fix**: Rozróżnić powód dla statusu 200 bez sumy, np. „brak sumy 87 min”.
- **Decision**: AUTO-SKIP (styl): Chodzi tylko o treść powodu w pliku wyniku, a status i wynik „nie przeszło” są poprawne, więc to opis, nie błąd.

### F3 — brak reguły: suma dla minut nieliczbowych

- **Severity**: 👁 OBSERVATION
- **Location**: src/index.js:11
- **Detail**: `reduce` po `t.minuty` nie waliduje danych; dla `minuty` innego typu niż liczba (np. `"30"` albo `undefined`) wynik byłby sklejonym tekstem albo `NaN`. Ani intencja, ani kryteria tego nie rozstrzygają, a lista jest stałą w kodzie.
- **Fix**: Dopiero po ustaleniu reguły (np. odrzucenie nieliczbowych minut) w późniejszej zmianie.
- **Decision**: AUTO-SKIP (przypadek szczególny): Lista `TRENINGI` to stała w kodzie z liczbami, więc minuty nieliczbowe nie zdarzą się przy normalnym używaniu, a intencja i „Chroni przed” nie mają takiego przypadku.
