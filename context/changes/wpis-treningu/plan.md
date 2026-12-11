# Plan: Suma minut pod listą treningów

## Overview

Strona `/` dostaje pod listą jedną linię „Suma: <liczba> min”, liczoną w `strona(treningi)` z podanej listy. Testy w `test/strona.test.js` dostają jeden test sumy; sprawdzenie na żywo `suma` (starter `narzedzia/suma.js`) i jego linia w `CLAUDE.md` domykają C4.

**Co usuwa albo zastępuje.** Nic, bo suma jest nową linią w tej samej odpowiedzi HTML; lista i nagłówek zostają.

## Części

- Strona — `src/index.js`
- Testy — `test/strona.test.js`
- Sprawdzenie na żywo — `narzedzia/suma.js`, `CLAUDE.md`

Zmienia układ: nie

## Decyzje planu

- Suma jako `<p id="suma">` po `<ul>`, liczona `reduce` po `minuty`: najmniejsza zmiana, dla pustej listy daje „Suma: 0 min” bez osobnej gałęzi.
- Starter `suma` kopiuje wzór `narzedzia/na_zywo.js` i różni się tylko sprawdzeniem „Suma: 87 min”: wzór z `change.md` (C4).
- Jedno uruchomienie `node --test` w jedynej fazie jest pełnym zestawem testów; osobnego filtra nie ma, bo faza jest ostatnia.

## What We're NOT Doing

- Dopisywania treningów, zapisu, bazy, sumy tygodniowej ani sum według rodzaju.
- Zmian w `src/odpowiedz.js` i w commicie `35376b5`, w sekcji `## Wdrożenie` `CLAUDE.md` ani w `narzedzia/na_zywo.js`.

## Phase 1: Suma minut

**Criteria**: C1, C2, C3, C4, C5

### Overview

Jedna faza: kod sumy, test, starter i jego wpis w `CLAUDE.md`.

### Changes Required:

#### 1. Suma w stronie i test

**File**: `src/index.js`, `test/strona.test.js`

**Intent**: `strona` dodaje po liście linię „Suma: <suma minut z podanej listy> min” (dla pustej listy 0). Jeden test sprawdza: sumę 87 dla `TRENINGI`, sumę innej listy, „Suma: 0 min” dla pustej oraz status 200 i sumę w `GET /` Workera, a `/zdrowie` dalej `ok`.

#### 2. Sprawdzenie na żywo `suma`

**File**: `narzedzia/suma.js`, `CLAUDE.md`

**Intent**: Starter według wzoru `narzedzia/na_zywo.js` (instancja z `PORT`, wynik do `NA_ZYWO_WYNIK`) przechodzi, gdy odpowiedź `/` zawiera „Suma: 87 min”. W `CLAUDE.md` w `## Sprawdzenie na żywo` dochodzi linia `- suma: node narzedzia/suma.js`.

### Success Criteria:

#### Automated Verification:

- [ ] `node --test`
- [ ] `PORT=8791 NA_ZYWO_ADRES=http://127.0.0.1:8791 NA_ZYWO_WYNIK=/tmp/suma-wynik.json node narzedzia/suma.js`
- [ ] `git diff --exit-code 35376b5 HEAD -- src/odpowiedz.js`

## Plan Changes

> Append-only. One entry per departure from the plan, written in the same commit as the phase. See `references/progress-format.md`.

- **PC1 (Phase 1)**: Plik src/odpowiedz.js jest już na gałęzi z commitu 35376b5 i zostaje bez zmian (C5)
  - **Why**: Gałąź wpis-treningu ma wcześniejszy commit, którego plan nie obejmuje
  - **Criteria**: C5
  - **Files**: `src/odpowiedz.js`

## Progress

> Convention: `- [ ]` pending, `- [x]` done. Append ` — <commit sha>` when a step lands. Do not rename step titles.

### Phase 1: Suma minut

#### Automated

- [x] 1.1 Suma w stronie i test — 0842322
- [x] 1.2 Starter sprawdzenia na żywo suma — 0842322
- [x] 1.3 Plik odpowiedz.js bez zmian — 0842322
