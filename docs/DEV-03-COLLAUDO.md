# IL MISTERO DELLA GROTTA
## Il tesoro di Billy Cieco · Rapporto di collaudo

13 dicembre 2026 · Zio Davide Games · DEV-03
[HTML](../games/mistero-della-grotta/index.html) · [Avvio, comandi e contratto di integrazione](DEV-03-INTEGRAZIONE.md) · [Originalità, font e criticità residue](DEV-03-ORIGINALITA.md)

**Esito del gioco autonomo.** Tre avventure concluse, ciascuna con 8 capitoli, 51 obiettivi inclusi i passaggi e 12 prove di logica o musica. In ogni partita sono stati raggiunti lo scrigno, il frammento, il saluto personalizzato e il ritorno al menu. Nessun errore JavaScript o richiesta a servizi esterni è stato rilevato nelle prove finali del gioco.

Il file collaudato ha impronta SHA-256 `fbf504492616567d47b57ac1607cfaa4b1ac8ebe6dfdd3d5d10be633b065b415`.

## Metodo e risultati

Playwright con Chromium 154.0.8037.57 su Linux. Le tre partite iniziano senza salvataggio, usano i controlli dell’interfaccia, il suggerimento di percorso e la mappa. Le soluzioni vengono immesse tramite pulsanti o tastiera. Il test avanza il tempo dei fotogrammi a passi controllati. Non assegna oggetti, non salta capitoli e non imposta gli esiti delle prove. Per le verifiche mirate sulle guardie e sui dati danneggiati sono state usate copie di salvataggi in un contesto separato.

| Difficoltà | Schermo e comandi | Note | Ritorni | Monete trovate | Punti | Esito |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| Esploratore | 1280 × 720, tastiera e mouse | 6 | 3 | 5 | 6115 | 8/8 |
| Avventuriero | 390 × 844, touch emulato | 9 | 2 | 6 | 6175 | 8/8 |
| Esperto | 844 × 390, touch emulato, movimento ridotto | 12 | 4 | 5 | 6080 | 8/8 |

Il tempo mostrato nel finale conteggia l’esplorazione attiva ed esclude pannelli, dialoghi ed enigmi. Nelle tre esecuzioni assistite è stato circa quattro minuti. L’obiettivo di 20–30 minuti per una prima partita con lettura, esplorazione e ragionamento autonomo resta da misurare con giocatori reali.

## Copertura ed evidenze

Le [schermate](screenshots/dev-03/) sono catture del gioco in esecuzione. Le immagini sono documentazione facoltativa e non vengono caricate dall’HTML.

| Parte | Verifiche svolte | Schermate |
| --- | --- | --- |
| Avvio | Istruzioni, difficoltà, nuova partita, annullamento della sostituzione di una partita finita | [Menu](screenshots/dev-03/00-menu-desktop.png) |
| 1 · Soffitta | Movimento, arresto al bordo, baule, errore su circuito incompleto, rotazione di nove tratti, bussola e direzioni | [Inizio](screenshots/dev-03/01-soffitta-telefono.png) · [Mappa da ricomporre](screenshots/dev-03/01-mappa-desktop.png) |
| 2 · Tempio | Simboli in ordine, leve adiacenti, 4 litri nella vasca da 5, entrambi i medaglioni | [Travasi](screenshots/dev-03/02-vasche-telefono.png) |
| 3 · Faro | Pattuglie, rumore, inseguimento, barile, ricerca, ritorno in pattuglia, moneta, chiave, lente e corda | [Mamma Bro](screenshots/dev-03/03-mamma-telefono.png) · [Nascondiglio](screenshots/dev-03/03-nascosto-telefono.png) |
| 4 · Cava | Chiave e manovella, percorso dell’acqua, liberazione, consumo della provvista, primo comando a Slotty e ripresa | [Focaccia](screenshots/dev-03/04-slotty-telefono.png) |
| 5 · Cunicoli | Torcia, due gemme, getti intermittenti, ritorno al punto sicuro, corda, masso, ponte e contrappeso | [Percorso](screenshots/dev-03/05-percorso-telefono.png) · [Zaino](screenshots/dev-03/05-zaino-telefono.png) · [Carta](screenshots/dev-03/05-carta-desktop.png) |
| 6 · Centrale | Due pagine, grata, 2 litri, ascolto, pedane, ripresa e tre chiuse musicali | [Canne](screenshots/dev-03/06-arrivo-desktop.png) · [Tastiera](screenshots/dev-03/06-organo-orizzontale.png) · [Radici aperta](screenshots/dev-03/06-chiusa-telefono.png) · [Riprova](screenshots/dev-03/06-riprova-telefono.png) |
| 7 · Vascello | Rotta, cabina, medaglioni, proiettore, dischi accoppiati, scrigno, pattuglie, cancello e vele | [Laguna](screenshots/dev-03/07-vascello-desktop.png) · [Ponte](screenshots/dev-03/07-arrivo-desktop.png) |
| 8 · Spiaggia | Ultimo canale, contrappeso, semina, frammento, nave in partenza, nome di Gabriele, frase e riepilogo, zaino, menu e riapertura del finale | [Dune](screenshots/dev-03/08-percorso-orizzontale.png) · [Finale desktop](screenshots/dev-03/08-finale-desktop.png) · [Finale touch](screenshots/dev-03/08-finale-telefono.png) |

### Prove mirate e correzioni

- **Organo.** Sono stati provocati due errori e verificati gli indicatori delle due pedane perse. Dopo il ricaricamento e la ripresa, un terzo errore ha offerto un nuovo tentativo dal checkpoint. Il percorso corretto apre Radici, Faro e Laguna. Sono stati osservati gli oscillatori di Web Audio e confrontate le fondamentali con le note degli spartiti. È stato verificato l’interruttore audio. Nessuna valutazione acustica su altoparlanti fisici.
- **Movimento.** Provata la pressione touch prolungata, il rilascio, il ritorno al silenzio, la pausa alla perdita di focus e la ripresa con tastiera. Un ricalcolo troppo frequente poteva far arretrare le guardie lente. Corretto il completamento del passo e riprovati inseguimento, nascondiglio e ricerca anche con fotogrammi simulati a 60 Hz. A distanza ravvicinata la moneta può non interrompere un inseguimento. Il barile permette di attendere al sicuro.
- **Recupero.** Sul ponte una sentinella poteva intercettare ripetutamente il percorso suggerito dopo una cattura. Dopo due ritorni consecutivi allo stesso obiettivo Slotty crea un diversivo. Nei cunicoli protegge temporaneamente il passaggio. Verificata la conclusione di tutte le partite dopo la correzione.
- **Persistenza.** Confrontato lo stato prima e dopo più ricaricamenti nei capitoli 1, 4, 5 e 7, nella prova musicale e al finale. Verificati anche dati illeggibili, versione sconosciuta, inventario incoerente e annullamento della sostituzione. La strumentazione del browser ha sorvegliato gli accessi allo spazio locale. Le chiavi di prova dell’app principale e della copia di sicurezza sono rimaste inalterate.
- **Offline.** Il server su loopback ha fornito solo il documento iniziale e le ricariche esplicite. Durante il gioco la rete del browser è stata disattivata. In un secondo contesto già offline, l’HTML è stato caricato direttamente in memoria senza origine persistente. Verificati avvio, font incorporati, controlli, menu, ripresa in memoria e rotazione da 320 × 568 a 568 × 320 in tempo reale, con zero richieste. La configurazione gestita blocca la navigazione diretta tramite `file://`, quindi questo specifico metodo di apertura non è stato provato. Nessuna prova su telefoni fisici, Safari o Firefox.

## Controlli sull’app principale

Le prove dell’app si sono svolte in copie isolate della base `c528cb2`. La suite esistente verifica l’app e non carica il nuovo percorso in `games/`. Le prove complete del gioco sono quelle descritte separatamente sopra.

| Controllo | Esito |
| --- | --- |
| `npm run build` | 69 risorse, versione cache `303cf0dfff63d3d8`, worker identico al file tracciato |
| `npm test` | 36 superati su 36 |
| Suite browser Playwright con base corrente | 48 superati su 49 |
| Prova di aggiornamento ripetuta su base invariata senza il gioco | Stesso errore, pulsante di aggiornamento nascosto |
| Prova isolata con riferimento storico `0b70661` per simulare il passaggio da v1 | Superata |

**Anomalia preesistente.** [education-update.spec.js](../tests/browser/education-update.spec.js#L48) preleva `origin/main:js/progress.js` come versione precedente. Sulla base corrente entrambe le versioni hanno lo stesso blob `36110de9f3bb2c73af0b4afcbdd19e0d36d96d16`. La ricompilazione produce lo stesso worker, per cui il pulsante `#update` resta nascosto. Il caso con versione storica è una verifica diagnostica separata e non cambia l’esito di 48 su 49. Non sono stati modificati codice, test, riferimenti remoti del repository di lavoro o salvataggi dell’app per eliminare l’errore.

## Stato della consegna

Il branch contiene soltanto l’HTML autonomo, questi documenti e le schermate. Catalogo, worker, altre avventure e meccanismi delle ricompense restano invariati. Nessun collegamento alla progressione centrale, push, merge o rilascio.
