# AGENTS.md

## 1. Syfte
EMDI ar en webbapp for att lara ut Markdown genom att skriva i en editor och se realtidsrendering bredvid. Appen ska vara enkel att forsta, snabb att anvanda och latt att bygga ut.

Primart mal i v1:
1. Trana pa Markdown-syntax (CommonMark + GFM).
2. Visa direkt resultat i preview.
3. Ge kursliknande innehall via en valbar toppanel med lektioner.

## 2. Produktscope
In scope (v1):
1. React + Vite + TypeScript (SPA).
2. Vanster editor, hoger preview i desktop; Edit/Preview-switch i mobil.
3. Toppanel med lektioner (kan visas/doljas).
4. Dragbara handtag for layout:
5. Horisontellt handtag mellan toppanel och workspace.
6. Vertikalt handtag mellan editor och preview.
7. Dubbelklick pa handtag nollstaller respektive split till 50/50.
8. Editor-actions: `Copy MD`, `Copy TXT`, `Save .md`, `Save .txt`, `Clear`.
9. Lokal persistens med `localStorage` for editorinnehall, vald lektion och split-storlekar.
10. Engelskt UI och engelskt kursinnehall.

Out of scope (v1):
1. Backend, inloggning, databas.
2. Realtidssynk mellan anvandare.
3. HTML-kurslage eller andra format (kan komma senare).

## 3. Tekniska principer
1. Hall implementationen enkel och datadriven.
2. Foredra tydliga TypeScript-typer framfor implicit logik.
3. Behall en liten komponentyta med tydliga ansvar.
4. Undvik nya beroenden om befintlig kod klarar behovet.
5. Sakerhet forst: ingen osanerad HTML-rendering i Markdown-preview.

## 4. Arkitektur och nyckelfiler
- App-state och huvudsakligt beteende: `src/App.tsx`
- Stil och layout: `src/App.css`
- Lektioner/innehall: `src/data/lessons.ts`
- Topppanel: `src/components/TopLearningPanel.tsx`
- Lektionlista: `src/components/LessonList.tsx`
- Lektiondetalj: `src/components/LessonDetail.tsx`
- Editor: `src/components/EditorPane.tsx`
- Preview: `src/components/PreviewPane.tsx`
- Plain text-extraktion: `src/utils/plainTextFromPreview.ts`
- LocalStorage-hjalpare: `src/utils/storage.ts`
- Delade typer: `src/types.ts`

## 5. Beteenden som inte far brytas
1. Toppanelen ar oppen som standard vid ny sidladdning.
2. Lektionbyte ska inte auto-skriva over editorinnehall.
3. `Load example` ar explicit overskrivning och ska varna vid befintlig text.
4. Editorinnehall autosparas i `localStorage`.
5. Sparat innehall laddas vid aterbesok.
6. Preview ska uppdateras live nar anvandaren skriver.
7. `Copy MD` kopierar exakt ra editortext.
8. `Copy TXT` ska efterlikna renderat resultat sa langt mojligt.
9. `Save .md` ska exportera ra Markdown till fil.
10. `Save .txt` ska exportera plain text till fil.
11. `Clear` ska tappa editorn och behalla appens ovriga state.
12. Bada splitters ska kunna dras och dubbelklickas for reset till 50/50.
13. Split-storlekar ska sparas i `localStorage`.
14. Mobilvy ska vara anvandbar via tydlig Edit/Preview-switch.
15. App-shell ska fylla viewport och undvika global page-scroll.
16. Scroll far ske inne i respektive container.

## 6. Kodstandard
1. Skriv i TypeScript med `strict`-tank.
2. Foredra funktionella React-komponenter.
3. Hall komponenter sma och fokuserade.
4. Namnge variabler efter domanbeteende, inte UI-detaljer.
5. Undvik hardkodade magic values; centralisera vid behov.
6. Lagg endast till kommentarer nar kodens avsikt annars ar oklar.
7. Anvand ASCII i kod och dokumentation om inget annat krav finns.

## 7. UI/UX och tillganglighet
1. Alla klickbara element ska vara `button` eller semantiskt korrekt element.
2. Ge labels/aria-attribut dar det behovs.
3. Hall tydliga fokusstater och kontrast.
4. Tydlig feedback pa kopiering (ex. "Copied").
5. Splitters ska vara keyboard-justerbara och ha `role="separator"`.
6. Responsivitet ar ett krav, inte en bonus.

## 8. Data och innehall
1. Lektioner lagras lokalt i `src/data/lessons.ts`.
2. Varje lektion ska innehalla:
3. `id`
4. `title`
5. `summary`
6. `syntax`
7. `exampleMarkdown`
8. `exercisePrompt`
9. `starterMarkdown`
10. Nya lektioner ska folja samma struktur och sprakniva (engelska i v1).

## 9. Lagring (localStorage)
1. `emdi.editor.markdown`
2. `emdi.selectedLessonId`
3. `emdi.layout.topPanelPercent`
4. `emdi.layout.editorPercent`

## 10. Sakerhet
1. Aktivera inte raw HTML-rendering utan uttryckligt produktbeslut.
2. Inga hemligheter/API-nycklar i repo.
3. Validera externa URL:er i UI-floden om ny funktionalitet tillkommer.

## 11. Git och repo-hygien
1. Folj `.gitignore`.
2. Commita inte `node_modules`, `dist`, cache eller build-artifacts.
3. Commita kallkod, config och dokumentation.

## 12. Arbetsflode for agenter
1. Las denna fil forst.
2. Forstahandsval: small, targeted changes.
3. Verifiera alltid med build/test efter andringar.
4. Rapportera vad som andrats, varfor, och hur det verifierats.
5. Om information saknas for ett viktigt beslut: stall en fraga i taget.

## 13. Kommandon
Installera beroenden:
```bash
npm install
```

Starta utvecklingsserver:
```bash
npm run dev
```

Bygg produktion:
```bash
npm run build
```

Forhandsgranska build:
```bash
npm run preview
```

## 14. Definition of Done
En andring ar klar nar:
1. Funktionellt krav ar uppfyllt.
2. Inga regressionsfel i huvudfloden (skriva, preview, lektionsval, kopiera, exportera, clear, resize, mobilswitch).
3. `npm run build` passerar.
4. Kod foljer denna AGENTS.md.
5. Dokumentation uppdateras om beteende/struktur andrats.

## 15. Framtida utbyggnad (riktning)
1. Hall lektionsmodellen generell sa fler format kan laggas till senare.
2. Om nytt format (ex. HTML) tillkommer, gor det som separat "mode" med egen parser/render-policy.
3. Separera innehallsdata fran presentationslogik fortsatt konsekvent.
