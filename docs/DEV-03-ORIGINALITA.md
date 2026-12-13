# IL MISTERO DELLA GROTTA
## Il tesoro di Billy Cieco · Revisione di originalità

13 dicembre 2026 · Zio Davide Games · DEV-03
[Gioco](../games/mistero-della-grotta/index.html) · [Schermate e collaudo](DEV-03-COLLAUDO.md)

## Perimetro della verifica

Ho esaminato la trama giocabile, gli otto capitoli, le istruzioni, i testi degli indizi, le battute, il finale, le illustrazioni e le animazioni prodotte dal codice. Ho controllato le sequenze di frequenze e la generazione del suono, gli elementi incorporati nel documento, le licenze dei caratteri e le richieste di rete osservate. Ho cercato le denominazioni superate anche nei documenti di consegna.

## Identità dell’opera

- **Trama.** La pioggia si inverte sopra il mulino di Salmastra. La ricerca riguarda la deviazione delle acque che mette in crisi l’orto dell’isola. La mappa conduce subito all’orto sommerso. Le tracce di vernice e una radio permettono di risalire al laboratorio di boe. L’ordine del tempio e del faro dà all’indagine una causa concreta.
- **Crunch e Slotty.** Crunch è un giovane panda rosso, apprendista fornaio con lampada da forno, fascia turchese e coda ad anelli. Slotty è un gigante di roccia viva che coltiva un giardino sulla testa e ascolta le vibrazioni dei condotti. Il fiore di Slotty riceve un pezzetto di focaccia. Il loro accordo permette di manovrare chiuse, contrappesi e passerelle.
- **Banda Bro.** Mamma Bro è una civetta in mantello porpora che vuole imporre le proprie boe luminose. Big Bro è un bisonte in divisa arancio che perde il conto del magazzino. Little Bro ha cresta e casacca verde, corre dietro ai suoni e si preoccupa per il faro. Sulla spiaggia la banda partecipa alla soluzione del problema dell’acqua.
- **Billy Cieco.** È un navigatore pirata che seguiva gli echi delle correnti. Compare attraverso annotazioni e un sigillo a conchiglia. Il Vascello Fantasma è una serra navigante con vele dorate, emblemi a goccia, cupole per le piantine e oblò di rame. Lo scrigno conserva semi di ninfee che filtrano il sale. La nave prosegue verso altre isole dopo la semina.
- **Enigmi.** Si ricostruiscono circuiti idraulici, si ragiona su direzioni, incisioni, leve collegate e travasi. Due gemme proiettano in ordine inverso il ciclo della pianta. L’organo regola la pressione di tre chiuse sotterranee. Ogni battuta ne apre una. L’errore fa scendere una pedana e azzera la sequenza. Il flusso completo libera il passaggio alla laguna.

## Provenienza e diritti

| Elemento | Provenienza | Verifica |
| --- | --- | --- |
| Testi, dialoghi, obiettivi e finale | Sviluppo per questa edizione con titolo, nomi definitivi e messaggio conclusivo forniti dal committente | Controllate le occorrenze dei nomi e la personalizzazione per Gabriele |
| Personaggi, scene, pulsanti e simboli | Disegni geometrici in Canvas 2D, SVG inline e CSS realizzati per il gioco | Nessuna fotografia, immagine esterna, ripresa, logo di terzi o modello di attore |
| Movimento e luce | Trasformazioni dei singoli elementi, ombre, riflessi, particelle e geometrie animate dal programma | Verificati cammino, gesti, luce del faro, passaggi e partenza della nave |
| Musica, organo ed effetti | Sequenze scritte per il gioco e sintesi locale con oscillatori sinusoidali e triangolari di Web Audio | Nessun campione, registrazione, file MIDI o traccia esterna |
| Lilita One, latino normale 400 | Pacchetto `@fontsource/lilita-one` 5.3.1, Juan Montoreano, copyright 2011 | SIL Open Font License 1.1, nome riservato Lilita One |
| Nunito, latino normale 800 | Pacchetto `@fontsource/nunito` 5.3.1, The Nunito Project Authors, copyright 2014 | SIL Open Font License 1.1 |

I due WOFF2 latini sono incorporati senza modifiche. I byte decodificati coincidono con i file dei rispettivi pacchetti. Il testo completo di ciascun avviso e della licenza SIL OFL 1.1 è incluso nei commenti CSS del file HTML. La licenza permette l’inclusione e redistribuzione insieme al gioco. Mantenere tali avvisi in eventuali successive ottimizzazioni. Le licenze dei caratteri si applicano ai caratteri. Gli indirizzi nei commenti di licenza e lo spazio dei nomi SVG non generano richieste di rete.

### Spartiti dell’organo

| Difficoltà | Radici | Faro | Laguna |
| --- | --- | --- | --- |
| Esploratore | Do Mi | Sol Re | La Fa |
| Avventuriero | Mi La Re | Sol Si Fa | Do Mi Sol |
| Esperto | Sol Do Fa Si | Mi Re La Fa | Do Si Sol Re |

Le tre sequenze sono state definite direttamente nel gioco. L’indicazione delle note, l’ascolto guidato e le risposte visive delle chiuse permettono anche di giocare con l’audio disattivato.

## Esito e criticità residue

Nel materiale esaminato non ho individuato riproduzioni di scene, dialoghi, personaggi riconoscibili, musiche o immagini provenienti da film. Gli unici file grafici di terze parti incorporati sono i due caratteri indicati. La verifica riguarda i materiali effettivamente utilizzati e il loro impiego in questa versione.

Rimane un rischio di associazione dovuto ai nomi imposti, in particolare **Billy Cieco**, e alla combinazione di mappa, gigante liberato, organo, nave nascosta e spiaggia. Le somiglianze di genere e le sequenze musicali molto brevi possono produrre coincidenze. La differente catena degli eventi, gli animali stilizzati, il sistema idraulico e la soluzione collettiva caratterizzano questa storia. Non è stata condotta una ricerca esaustiva nei registri dei marchi o nei repertori audiovisivi e musicali. Per una distribuzione commerciale è prudente una verifica indipendente dei nomi e dell’impressione d’insieme nei mercati interessati. Questa revisione tecnica ed editoriale non equivale a un parere legale.
