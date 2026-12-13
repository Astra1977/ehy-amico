# IL MISTERO DELLA GROTTA
## Il tesoro di Billy Cieco

Zio Davide Games · DEV-03 · 13 dicembre 2026
Branch locale `codex/mistero-della-grotta` · base `c528cb2` di `Astra1977/ehy-amico`

[Gioco autonomo](../games/mistero-della-grotta/index.html) · [Rapporto di collaudo e schermate](DEV-03-COLLAUDO.md) · [Revisione di originalità e licenze](DEV-03-ORIGINALITA.md)

## Avvio

Il solo file necessario è `games/mistero-della-grotta/index.html`. Contiene disegni, animazioni, font, logica e sintesi sonora. Può essere copiato e aperto in un browser moderno che consenta i documenti locali. La disponibilità del salvataggio per i file locali dipende dal browser. Per mantenere un’origine stabile durante lo sviluppo, dalla radice del repository si può usare

```sh
python3 -m http.server 4366 --bind 127.0.0.1 --directory games/mistero-della-grotta
```

Aprire `http://127.0.0.1:4366/`. Nessun backend o comando di compilazione è richiesto. Per un avvio senza connessione conservare l’HTML sul dispositivo. La cache della PWA principale non include questo gioco.

## Giocare

Si sceglie una difficoltà per la nuova partita. **Continua avventura** conserva la difficoltà del salvataggio. La pressione di **Nuova avventura** con dati già presenti richiede conferma. Dopo i titoli è possibile rivedere il finale e consultare lo zaino.

| Azione | Tastiera | Touch o mouse |
| --- | --- | --- |
| Esplorare | Frecce o WASD | Croce direzionale oppure un punto libero sul terreno |
| Correre | Tenere Maiusc | Corri, poi Cammina per rallentare |
| Usare, nascondersi o chiamare Slotty | E o Spazio | Pulsante dorato o tocco sul bersaglio indicato |
| Trovare una strada | E o Spazio lontano da oggetti | Indizio → Segui la traccia |
| Consultare la mappa | M | Mappa, poi una destinazione dopo il recupero della carta |
| Aprire lo zaino | I | Zaino |
| Usare la torcia | F | Torcia |
| Distrarre la Banda Bro | C | Distrai, al costo di una moneta |
| Suonare | Tasti da 1 a 7 | Canne da Do a Si |
| Sospendere | Esc o P | Pausa, con opzione audio e ritorno al checkpoint |

Il percorso suggerito cerca celle transitabili. Non attende il passaggio delle sentinelle e non evita i getti intermittenti. Per interromperlo basta prendere il controllo. Camminare in silenzio, spegnere la torcia o lasciare una moneta e allontanarsi sono scelte utili al faro e sulla nave. Le modalità Esploratore, Avventuriero ed Esperto modificano la difficoltà degli enigmi, il ritmo dei getti, la velocità e la sensibilità delle sentinelle.

## Continuità dei capitoli

| Capitolo | Passaggio decisivo |
| --- | --- |
| 1 · La soffitta dei segreti | Crunch segue la pioggia che risale, ricompone la mappa e interpreta la bussola di rame. |
| 2 · Il tempio sommerso | Due medaglioni, una pompa e la vernice sulle vasche rivelano la deviazione dell’acqua. |
| 3 · Il faro abbandonato | La Banda Bro pattuglia il magazzino. La lente rivela il passaggio alla cava. |
| 4 · Il gigante prigioniero | Una chiave e una manovella liberano il telaio. Dividere la focaccia conquista la fiducia di Slotty. |
| 5 · I cunicoli proibiti | La torcia rivela due gemme. Slotty sposta un masso e regge un ponte finché Crunch fissa il contrappeso. |
| 6 · L’organo di cristallo | Due pagine e la camera di pressione consentono di aprire le chiuse Radici, Faro e Laguna. |
| 7 · Il Vascello Fantasma | I medaglioni aprono la cabina. Le gemme proiettano il codice dello scrigno. I due amici liberano le vele. |
| 8 · La spiaggia della libertà | Gli amici ricollegano i canali, piantano i semi e portano il frammento al molo. La serra riparte. |

## Dati locali

L’HTML usa solo la chiave `zio-davide:salmastra:avventura:v1` in `localStorage`. L’origine del browser delimita la visibilità del salvataggio. Il codice salva al cambio di obiettivo, periodicamente nel mondo, in pausa e all’uscita. Il salvataggio avviene anche dopo la raccolta o la spesa di una moneta e dopo gli errori all’organo. La posizione può essere più recente del checkpoint. Le pattuglie ripartono dalle rispettive basi. Un enigma interrotto ricomincia dall’inizio della prova corrente.

| Campi v1 | Significato |
| --- | --- |
| `v`, `chapter`, `step`, `d`, `done` | Schema, indice di capitolo 0–7, prossimo obiettivo a partire da 0, difficoltà 0–2 e finale completato |
| `x`, `y`, `checkpoint`, `visited`, `torch` | Posizione, punto sicuro, celle viste nel capitolo e torcia |
| `log`, `bag`, `found`, `failures` | Obiettivi interni in ordine esclusi i passaggi di capitolo, quantità nello zaino, monete uniche e pedane perse nella prova corrente |
| `points`, `caught`, `time` | Punti base, ritorni al checkpoint e secondi nel mondo attivo |

Un obiettivo ordinario vale 70 punti, un enigma 175, un’uscita 200 e ogni moneta raccolta 25. Il totale aggiunge 15 punti per moneta conservata e toglie 20 per ritorno al checkpoint, con minimo zero. I tre tentativi musicali appartengono alla prova e il loro esaurimento lascia intatti spartito e camera.

Un dato non leggibile o di versione sconosciuta resta intatto finché si annulla la sostituzione. Se la scrittura è bloccata il menu conserva la partita in memoria solo nella scheda corrente. Ricaricamento e chiusura possono perderla. La verifica locale di struttura e coerenza previene errori di lettura e non certifica l’autenticità di un punteggio.

## Contratto proposto per un rilascio futuro

Questa versione funziona in isolamento. Non importa moduli dell’app, non espone messaggi tra finestre, non registra worker e non legge né scrive i salvataggi di Gabriele. Lo scrigno e la scheggia della storia sono quantità locali `bag.treasure` e `bag.shard`. Non attribuiscono tesori o frammenti nel diario.

1. **Catalogo.** [js/catalog.js](../js/catalog.js) riserva già la posizione 10 a `cave`, nella Grotta degli Indizi, con stato `planned` e cinque missioni. Prima del rilascio va confermato il collegamento a questa voce e approvata la corrispondenza fra gli otto capitoli e le cinque missioni. Nessun identificativo è stato assegnato.
2. **Sessione.** Per un’integrazione autorizzata, un adattatore dell’app dovrà ricevere da [js/game-session.js](../js/game-session.js) il contesto della missione, la difficoltà, lo stato della pausa e le preferenze sonore. Dovrà rimuovere input, animazioni, timer e audio alla chiusura. Se si conserva l’HTML come documento separato, validare origine, finestra mittente, versione e campi di ogni evento. Evitare importazioni automatiche dal salvataggio autonomo.
3. **Conferma.** Trasmettere all’adattatore solo il capitolo concluso, la difficoltà, il punteggio finito e non negativo e lo stato di completamento. L’app convalida la progressione nell’ordine previsto, ricava il livello dalla corrispondenza approvata, aggiorna il record con `ctx.best` e richiama `ctx.complete(level)` soltanto per la prossima missione. Una ripetizione può migliorare il record. La conferma ripetuta di una missione già registrata non deve produrre altri premi.
4. **Archivio.** [js/progress.js](../js/progress.js) usa lo schema 2, `ehy-amico:progress` e `ehy-amico:progress:backup`. Oggi `defaults`, `normalize` e `saveAdventure` trattano i dettagli di `jurassic`, `time` e `atlas`. Per eventuali checkpoint centrali estendere insieme tutti e tre i percorsi, validare i campi per missione, restare sotto 32 000 caratteri e preservare la gestione delle versioni future e dei backup. Usare `ctx.readAdventure()` e `ctx.saveAdventure(value)` solo dopo tale modifica.
5. **Ricompense e distribuzione.** Il sistema ricava i tesori dalla somma delle missioni concluse e i frammenti dal numero di avventure arrivate a cinque, entro 60 e 12. L’adattatore non deve incrementare contatori separati. Verificare su copie di salvataggi vuoti, parziali, completi, danneggiati e di versioni successive. Solo in fase di rilascio autorizzata valutare l’inclusione del percorso in [scripts/build.mjs](../scripts/build.mjs) e verificare aggiornamento e uso offline della PWA.

L’eventuale collegamento, il merge, il push e la pubblicazione restano fuori da questa consegna locale.
