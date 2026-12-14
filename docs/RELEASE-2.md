# Release 2 · Giochi in evidenza

La Base mostra due speciali autonomi prima della presentazione e delle dodici tappe della Bussola, dieci delle quali sono giocabili.

- Babbo Natale – Missione Regali, con etichetta Speciale Natale 2026.
- Il tesoro di Billy l’Orbo, con etichetta Nuova avventura.

Il secondo speciale deriva dall’HTML del commit 3dc38f8. La rinomina riguarda titolo, schermata iniziale e riferimenti narrativi. Mantiene gli otto capitoli, gli enigmi, il sistema delle chiuse musicali e la chiave di salvataggio autonoma già utilizzata nella versione di sviluppo. Le sole altre modifiche ai giochi sono gli accessi alla Base nei menu iniziali e di pausa. Le immagini delle card sono catture dei menu dei giochi.

## Percorsi

- [Missione Regali](../games/missione-regali/index.html)
- [Il tesoro di Billy l’Orbo](../games/tesoro-billy-orbo/index.html)
- [Home desktop](screenshots/release-2/home-desktop.png)
- [Home smartphone](screenshots/release-2/home-smartphone.png)
- [Home 320 pixel](screenshots/release-2/home-320.png)

Il catalogo principale e il sistema dei progressi restano identici alla base 65ac5a4. L’avventura 10, i suoi enigmi, le sue ricompense e i suoi salvataggi non sono stati modificati. La cache comprende 80 risorse e usa la versione 0617f54857f1c540.

## Verifiche

- 44 test unitari superati.
- 4 regressioni browser superate, compresa l’avventura 10 e la ripresa dei progressi.
- 3 test di integrazione degli speciali superati a 320, 390 e 1440 pixel. Entrambe le card sono visibili nella prima schermata mobile, senza scorrimento orizzontale.
- Apertura dei due giochi, menu di pausa e ritorno alla Base verificati offline. Verificato anche il ritorno dai menu iniziali.
- Aggiornamento reale dalla cache pubblicata a3cac93baf611e9a alla nuova cache, con rimozione della vecchia cache dell’app e conservazione della cache di un’altra applicazione.
- Conservazione integrale delle chiavi dell’archivio e del backup durante aggiornamento, avvio degli speciali e ritorno, usando un campione con 50 tesori, 10 frammenti, record e checkpoint.
- Partita completa di Billy l’Orbo conclusa nei suoi 8 capitoli e 51 obiettivi, con errori musicali, checkpoint e ripresa dopo ricaricamento. Nessun errore JavaScript.

Prove eseguite su Chromium Linux con Playwright. I controlli mobili usano emulazione touch. Il tempo dei fotogrammi della partita completa è controllato dallo script. Le prove non costituiscono un collaudo su telefoni fisici.

Il gioco di Billy conserva il progresso locale. Missione Regali mantiene la partita nella scheda corrente fino al ricaricamento. I due speciali non assegnano premi nella Bussola.
