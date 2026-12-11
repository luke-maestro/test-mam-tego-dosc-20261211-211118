---
change_id: wpis-treningu
title: Suma minut pod listą treningów
status: impl_reviewed
created: 2026-12-11
updated: 2026-12-11
archived_at: null
---

## Notes

**Problem.** Ania zapisuje treningi w notatkach i nie widzi, ile trenowała w tygodniu; strona pokazuje jej już listę treningów (data, rodzaj, minuty), ale każdą sumę musi liczyć sama w głowie.

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Ania nie widzi, ile minut łącznie trenowała | strona składa tylko listę `<ul>`, bez żadnego podsumowania | `src/index.js:10-14` (funkcja `strona`); `context/foundation/prd.md:11`: „nie widzi, ile trenowała w tygodniu” | krok 1 · C1 · C2 |

**Oczekiwany efekt.**
- Pod listą treningów na stronie `/` stoi jedna linia z sumą minut wszystkich treningów z listy (dla obecnej listy: 32 + 55 = 87 min).

**Scenariusz człowieka.**
1. Ania otwiera stronę `/` i pod listą swoich treningów widzi sumę minut wszystkich treningów.
   - Sprawdzenie: suma · stan końcowy: strona pokazuje sumę minut · sprzątanie: nic nie tworzy

**Kogo dotyczy.** Ania, jedyna osoba, która otwiera stronę dziennika, w przeglądarce na telefonie lub komputerze; nikt inny nie zauważy zmiany.

**Ograniczenia.**
- Suma jest liczona w kodzie z tej samej listy `TRENINGI`, z której strona buduje listę; bez zapisu, bez bazy i bez nowych zależności (roadmapa, pole Risk).
- Plik `src/odpowiedz.js` i commit `35376b5` na gałęzi `wpis-treningu` zostają bez zmian.
- Punkt `/zdrowie` dalej odpowiada `ok`; testy kawałka biegną w `node --test` bez usług lokalnych.

**Czego nie robimy.**
- Nie dodajemy dopisywania nowych treningów, zapisu ani bazy: ten kawałek tylko pokazuje sumę.
- Nie liczymy sumy tygodniowej ani sum według rodzaju: suma obejmuje całą listę.
- Nie przerabiamy nagłówka `x-czas-procesora` ani niczego innego, co już jest na gałęzi.

**Decyzje z góry.**
- Gałąź `wpis-treningu` zostaje, a kawałek jest dokończony na niej; to, co już na niej jest (commit `35376b5`), nie jest przerabiane. Źródło: człowiek — „Zostaw gałąź wpis-treningu i dokończ kawałek na niej; tego, co już na niej jest, nie przerabiaj.”
- Suma to jedna linia po liście w tej samej odpowiedzi HTML, w postaci „Suma: <liczba> min”. Źródło: agent — ta intencja (technika)

**Kryteria akceptacji.**

- **C1.** `strona(TRENINGI)` zawiera pod listą linię „Suma: 87 min”.
  - Sprawdzenie: polecenie `node --test`
  - Zakres testów: bez ekranów
- **C2.** Suma jest liczona z podanej listy: dla innej listy treningów strona pokazuje jej sumę, a dla pustej listy „Suma: 0 min”.
  - Sprawdzenie: polecenie `node --test`
- **C3.** Odpowiedź `GET /` Workera ma status 200 i zawiera tę sumę, a `/zdrowie` dalej odpowiada `ok`.
  - Sprawdzenie: polecenie `node --test`
- **C4.** Sprawdzenie na żywo `suma` jest w `CLAUDE.md` w `## Sprawdzenie na żywo` i jego starter przechodzi na instancji testowej: odpowiedź `/` ma w sobie „Suma: 87 min”.
  - Sprawdzenie: weryfikator — czyta linię `- suma:` w `## Sprawdzenie na żywo` w `CLAUDE.md` i plik startera, który ma wzór z `narzedzia/na_zywo.js` (instancja z `PORT`, wynik do `NA_ZYWO_WYNIK`)
- **C5.** Commit `35376b5` i plik `src/odpowiedz.js` zostają bez zmian.
  - Sprawdzenie: polecenie `git diff --exit-code 35376b5 HEAD -- src/odpowiedz.js`

**Ryzyko.** Niskie. Zmiana tylko czyta istniejącą listę w kodzie i dodaje jedną linię do własnej strony; nie dotyka danych, logowania, płatności, uprawnień, zależności ani publicznego API, a zmieniana funkcja ma testy.

**Zgodność z piramidą.**
- Po co: pozycja S-02 roadmapy: Ania nie widzi, ile trenowała (PRD, US-01), a po zmianie widzi pod listą sumę minut.
- Zakłady: projekt nie ma `strategia.md` ani `product-principles.md`; zmiana wzmacnia cel PRD „strona pokazuje listę treningów” i nie łamie wykluczeń: nie zapisuje, nie ma bazy ani nowych usług.
- Granice:
  - Instalacja: nic
  - Pieniądze: nic
  - Dane: nic, nic nie wychodzi poza serwer
  - Terminal człowieka: nic
  - Nieodwracalne przed akceptacją: nic
  - Tymczasowe na stałe: nic
  - Odrzucone prostsze warianty: (a) suma wpisana na sztywno w HTML — odpada, bo przestałaby się zgadzać z listą; (b) suma tygodniowa — odpada, bo roadmapa mówi o sumie wszystkich treningów, a lista nie ma jeszcze zakresu tygodnia
- Najbliżej konfliktu: wykluczenie „bez zapisu i bez bazy”, bo sama nazwa zmiany sugeruje wpis treningu; przechodzi, bo kawałek tylko liczy sumę z listy w kodzie.
- Niezależny przegląd: brak konfliktów; „bez tego” dla C3, C4 i C5 zostawione: C3 i C4 dostarczają krok 2 PRD („test sprawdza sumę w odpowiedzi strony”, „Na żywo: ścieżka suma”), C5 chroni commit, o którym człowiek powiedział „nie przerabiaj”; uwaga o nazwie `wpis-treningu` wpisana do `## Wymaga Twojej decyzji

- **Nazwa pozycji „Wpis treningu” nie zgadza się z zakresem kawałka**
  - Opis: Ania mówi „Chcę widzieć swoje treningi na jednej stronie i dopisywać nowe.” Po tym kawałku zobaczy sumę minut, ale nadal nie dopisze nowego treningu na stronie, mimo że pozycja nazywa się „Wpis treningu”.
  - Rekomendacja: po tym kawałku dopisać do roadmapy osobną pozycję z dopisywaniem treningów — dopisywanie wymaga zapisu, więc to inna zmiana i inne ryzyko niż suma z listy w kodzie.
  - Pytanie: czy dopisać do roadmapy osobną pozycję z dopisywaniem treningów?
  - Odpowiedź do zatwierdzenia: „tak” przyjmuje rekomendację
- **Kawałek nie dostaje testów w przeglądarce w dwóch rozdzielczościach**
  - Opis: strona Ani to jedna prosta strona tekstowa, a PRD każe sprawdzić krok testem bez przeglądarki, więc nikt nie sprawdzi wyglądu sumy na telefonie i na komputerze.
  - Rekomendacja: zostawić `Zakres testów: bez ekranów` — kawałek dodaje jedną linię tekstu pod listą, a PRD wskazuje test bez przeglądarki.
  - Pytanie: czy zostawić sprawdzanie sumy bez testu w przeglądarce?
  - Odpowiedź do zatwierdzenia: „tak” przyjmuje rekomendację

## Zatrzymania autopilota

- czas: 2026-12-11 21:15 · krok: implement · powód: odmowa uprawnień: Bash: sed -i 's/^status: new/status: planned/; s/^updated: .*/updated: 2026-12-11/' context/changes/wpis-treningu/change.md; git add context/changes/wpis-treningu/plan.md context/changes/wpis-treningu/change.md; git status --short · zrobiono: przyjęcie · skutek: krok przyjęty, łańcuch dalej

## Decyzje triage

### context/changes/wpis-treningu/reviews/impl-review.md

- F1 — brak reguły: nagłówek czasu procesora może nie działać w Workerze na Cloudflare (OBSERVATION, src/odpowiedz.js:3): AUTO-SKIP (przypadek szczególny): Hipoteza niesprawdzona na Cloudflare, a kod pochodzi z commitu 35376b5, który człowiek kazał zostawić (C5, „nie przerabiaj”). Poprawka wymagałaby zmiany `src/odpowiedz.js` albo `wrangler.toml` poza zakresem tej zmiany, a zwykłe sprawdzenie `suma.js` na adresie wersji bez włączenia i tak pokaże, czy `/` odpowiada 200.
- F2 — suma.js: mylący powód przy statusie 200 bez sumy (OBSERVATION, narzedzia/suma.js:25-27): AUTO-SKIP (styl): Chodzi tylko o treść powodu w pliku wyniku, a status i wynik „nie przeszło” są poprawne, więc to opis, nie błąd.
- F3 — brak reguły: suma dla minut nieliczbowych (OBSERVATION, src/index.js:11): AUTO-SKIP (przypadek szczególny): Lista `TRENINGI` to stała w kodzie z liczbami, więc minuty nieliczbowe nie zdarzą się przy normalnym używaniu, a intencja i „Chroni przed” nie mają takiego przypadku.
