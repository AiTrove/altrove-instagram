# Guide di viaggio (modello Stippl)

Strumenti con cui sono state fatte le guide dal 25 al 29/12/2026. Copia la cartella in una cartella di lavoro e lavora lì.

1. `0-categorie.py "Kyoto"`: sottocategorie di Wikimedia Commons con il numero di foto.
2. `1-cerca-foto.py elenco.txt`: una riga per categoria, scritta `C:Nome categoria`. Tiene solo CC0, CC BY e pubblico dominio (mai SA, NC, ND). Scrive `cand_mondo.json`. Va lento: Wikimedia limita le richieste, un giro di 30 categorie prende 10-15 minuti, quindi parte per primo e in sottofondo.
3. `2-provini.py nome "Categoria 1" "Categoria 2"`: foglio di provini numerati, da guardare.
4. `3-scarica-foto.py`: cambia la tabella `M` (nome: foglio + numero) e la tabella `P`. Scarica in `grandi/` (creala prima, con un `crediti.json` che contiene `{}`) e scrive i crediti. Poi per ogni foto: `convert grandi/x.jpg -resize 1240x1550^ -quality 90 foto/x.jpg`.
5. `slide.cjs`: legge `slides.json` (vedi `slides-esempio.json`) e scrive le slide 1080x1350 in `out/`. Deve dire "nessun problema". `pos` sposta il ritaglio della foto.
6. Reel: `reel-voce.py` (Kokoro, modelli come in `strumenti/reel-remotion/README.md`), `reel-scritte.cjs`, `reel-monta.sh` (tabelle `F` foto e `G` ritaglio orizzontale). 15-20 secondi, una scena per tappa.

Regole: niente persone riconoscibili in primo piano, il titolo non copre il soggetto, crediti nell'ultima riga della didascalia (`didascalie-esempio.json`).

`post/riserva/`: guide già pronte e mai uscite, da usare in giorni liberi.
