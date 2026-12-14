# Il Mistero della Grotta · Hotfix mobile e junior

Preparazione per il collaudo di accettazione sul branch codex/hotfix-grotta-junior, dalla versione pubblicata 23edc02. Nessun aggiornamento di main o pubblicazione Pages fa parte di questa consegna.

## Problemi individuati

Il gestore condiviso del drag intercettava pointerdown sui simboli, impediva l’azione predefinita e acquisiva il puntatore. Il normale tap del pulsante poteva quindi non completare la selezione. Le rune mostravano inoltre una selezione iniziale implicita, gli specchi avevano bersagli troppo piccoli sui display stretti e le istruzioni richiedevano una lettura astratta dei meccanismi. Nella modalità facile gli errori potevano arretrare il personaggio, azzerare le note e ridurre il punteggio.

## Modifiche alle cinque missioni

| Missione | Esperienza Esploratore, 6–8 anni |
| --- | --- |
| L’ingresso proibito | Tre indizi da raccogliere. Fila illustrata da ricopiare. Selezione tramite tap, contorno marcato e secondo tap sulla casella numerata. Nessuna selezione implicita. |
| La sala dei cristalli | Istruzione breve, esempio della curva, pulsanti numerati grandi e inclinazione da raggiungere. Spunta accanto agli specchi orientati. La griglia conserva i bersagli grandi con scorrimento locale nei display stretti. |
| Il pavimento misterioso | Motivo illustrato e prossimo simbolo visibile. Riga percorribile evidenziata. Ogni piastrella mostra solo il simbolo, con la descrizione completa disponibile ai lettori di schermo. Un errore lascia il bambino sulla pietra raggiunta. Il pavimento conserva bersagli grandi anche nei display stretti, con scorrimento locale. |
| Il ponte dimenticato | Tre passi espliciti. Tap sulla ruota e tap sulla sagoma numerata. Sagome della misura corretta, cerchietti da riempire con pietre e avviso quando il ponte è pronto. |
| Il cuore della montagna | Fila illustrata per il codice, guida degli specchi e sequenza dei colori con prossima nota evidenziata. Un colore sbagliato conserva le note corrette. Apertura e raccolta del quinto tesoro restano due azioni esplicite. |

Il pulsante **Aiutami** offre tre suggerimenti progressivi per ogni zona, dal primo orientamento all’indicazione concreta. Non compie azioni al posto del bambino. Il feedback sonoro già presente accompagna le azioni se l’audio è attivo. Selezione e risultati sono indicati anche visivamente.

I pulsanti principali hanno altezza minima di 52 CSS pixel. Le rune hanno caselle alte almeno 88 pixel. La prova dedicata ha misurato i pulsanti delle rune ad almeno 48 × 48 pixel anche a 320 pixel di larghezza. Specchi e piastrelle usano bersagli di almeno 48 pixel e contenitori a scorrimento locale per mantenere la pagina entro il display.

In Esploratore i tentativi non hanno limite. Nuovi errori non aumentano le penalità e non fanno perdere passi o note. Una missione conclusa vale 2000 punti, indipendentemente da mosse ed errori. Un record precedente superiore rimane conservato. Investigatore mantiene i propri meccanismi di errore, checkpoint e punteggio. Il suo uso con tap e gli aiuti progressivi sono disponibili come nella modalità facile.

## Collaudo eseguito

- **45 test unitari superati**, compresi trenta tentativi errati consecutivi sul pavimento e sul ritmo, assenza di arretramento in Esploratore, conservazione di un vecchio record di 2300 punti, checkpoint in Investigatore e ricompense non duplicate.
- **16 test browser superati**, comprendenti quattro partite complete con input tap, due partite complete nelle difficoltà Esploratore e Investigatore, ripresa parziale, tastiera, tablet, uso offline, navigazione della Base e regressioni dei due speciali.
- Quattro partite complete, ciascuna con tutte e cinque le missioni, sui profili **Pixel 7 e iPhone 13**, in verticale e in orizzontale. Nessuna tastiera o mouse per risolvere le prove di queste quattro partite. Verificati anche i tre livelli di Aiutami, i tocchi ripetuti errati, la selezione, la ripresa delle rune dopo ricaricamento e la generazione delle note audio.
- Le quattro partite touch sono state ripetute con esito positivo dopo la rifinitura delle piastrelle. A 320 pixel sono stati misurati specchi da 50 × 50 pixel e piastrelle da 50 × 54 pixel.
- Controlli delle rune a 320 × 568, 390 × 844 e 844 × 390. Nessuno scorrimento orizzontale della pagina.
- Cinque tesori di Grotta e relativo frammento ottenuti nelle partite complete. Gli altri nove giochi sono stati precaricati con ricompense e record e confrontati dopo le prove. Il totale finale atteso è 50 tesori e 10 frammenti.
- **Aggiornamento reale della PWA** dalla cache pubblicata 0617f54857f1c540 alla cache ee8aa51adb8e8261, con 80 risorse. Archivio principale e backup identici prima e dopo l’aggiornamento e l’uso offline. Verificato anche un salvataggio preesistente con pavimento al passo 4, checkpoint 3, errori storici e record distinti. La cache di un’altra applicazione è stata conservata.
- Nessun errore JavaScript nei nuovi test touch.

Le prove usano Chromium Linux e i profili touch Playwright. Il profilo iPhone verifica dimensioni, user agent e input touch emulati su Chromium. **Il motore WebKit/Safari non è stato verificato.** I tentativi di scaricare WebKit dai distributori ufficiali sono stati bloccati dalla rete con risposta 403 anche fuori dal sandbox. Rimangono da eseguire Safari/WebKit e il nuovo collaudo con il bambino. Non è dichiarata una verifica su dispositivi fisici o dell’installazione PWA iOS.

## Schermate

- [Rune con selezione visibile](screenshots/grotta-junior/rune-verticale.png)
- [Rune in orizzontale](screenshots/grotta-junior/rune-orizzontale.png)
- [Rune su display da 320 pixel](screenshots/grotta-junior/rune-320.png)
- [Missione 2, specchi e aiuti](screenshots/grotta-junior/android-verticale-missione-2.png)
- [Missione 3, pavimento e prossimo simbolo](screenshots/grotta-junior/android-verticale-missione-3.png)
- [Missione 4, ruote e sagome](screenshots/grotta-junior/android-verticale-missione-4.png)
- [Missione 5, codice del santuario](screenshots/grotta-junior/android-verticale-missione-5.png)
- [Profilo iPhone in orizzontale](screenshots/grotta-junior/iphone-orizzontale-missione-4.png)

## Isolamento e prossimi rilasci

Le modifiche funzionali sono limitate a js/cave-game.js, js/cave-engine.js e css/cave.css. Lo schema dei progressi, le cinque missioni, i cinque tesori, il frammento e gli identificativi delle scoperte rimangono invariati. Nessun file HTML di Missione Regali o Billy l’Orbo è stato modificato. Catalogo e archivio centrale sono invariati.

Per un successivo intervento su Billy l’Orbo si applicheranno gli stessi criteri. Selezione esplicita, bersagli di almeno 48 pixel, dimostrazioni illustrate, aiuti progressivi vicini al compito, tentativi senza perdita in facile e prova completa touch in entrambi gli orientamenti. Questi criteri sono annotati per il futuro rilascio, senza modificare lo speciale già pubblicato.
