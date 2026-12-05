# Turbo Kickers

Calcio con le auto in 2D (fino a 3 contro 3), multiplayer via browser con **stanze a codice scelto dal giocatore**.
Nessun server da gestire: funziona come sito statico (GitHub Pages) e i giocatori si collegano direttamente tra loro (WebRTC).

## Pubblicare su GitHub Pages

1. Crea un repository e carica **tutti** i file di questa cartella (5 file, nessuna sottocartella).
2. Repository → **Settings → Pages** → *Build and deployment*: **Deploy from a branch**, branch `main`, cartella `/ (root)`.
3. Dopo un minuto il gioco è online su `https://TUO-UTENTE.github.io/NOME-REPO/`.

## Come si gioca online

- Scrivi il tuo nome e un **codice stanza** (per esempio `amici-sabato`), poi *Entra o crea la stanza*.
- Chi inserisce lo stesso codice entra nella stessa stanza. Se non esiste ancora, la crei tu e diventi l'host.
- In lobby **Copia link** genera un indirizzo con il codice già inserito (`…/#amici-sabato`) da mandare agli amici.
- L'host preme *Inizia partita*. Partita da 3 minuti, overtime a golden goal in caso di pareggio.
- Squadre: 3 contro 3. Chi arriva a stanza piena guarda da spettatore.

Comandi: frecce o A/D guida e ruota in aria · Spazio/W/↑ salta (doppio salto, con ← → scivolata) · Shift/K boost · R riposiziona (lobby e allenamento) · C camera · M audio. Su telefono compaiono i tasti touch.

## Come funziona la rete

- Il codice stanza diventa l'ID dell'host sul server di segnalazione pubblico di PeerJS (`0.peerjs.com`). Chi trova l'ID libero diventa host, gli altri si collegano a lui.
- Ogni giocatore simula la propria auto in locale (risposta immediata). L'host simula la palla, il punteggio e le fasi di gioco, e rimanda lo stato a tutti ~30 volte al secondo.
- Se l'host esce o perde la connessione, i giocatori rimasti si contendono lo stesso ID: il primo che lo ottiene diventa il nuovo host e la partita prosegue con lo stesso punteggio.
- Il server di segnalazione serve solo a far incontrare i browser all'inizio. Il traffico di gioco passa direttamente tra i giocatori.

## Se qualcuno resta bloccato su "Connessione alla stanza"

Durante l'ingresso il gioco mostra il passaggio in corso e i secondi trascorsi, e dopo pochi secondi spiega cosa non va. C'è anche il pulsante **Annulla**.

**1. Tutti devono usare la stessa versione.** Il gioco su claude.ai e quello su GitHub Pages usano reti diverse e *non si vedono tra loro*. Se uno è dentro da claude.ai e l'altro dall'indirizzo GitHub, il secondo resta in attesa. Usate tutti l'indirizzo GitHub.

**2. "Contatto il server di connessione…" non va avanti.** Il server pubblico di PeerJS (`0.peerjs.com`) è gratuito e senza garanzie: a volte è lento o irraggiungibile, e alcune reti lo bloccano. Prova più tardi o da un'altra rete (per esempio l'hotspot del telefono). Per non dipendere da lui puoi usarne uno tuo, gratis su Render, Fly.io o Railway: avvia `npx peerjs --port 9000` (oppure l'immagine Docker `peerjs/peerjs-server`) e indicalo in `config.js`:

```js
window.TK_NET = {
  peer: { host: 'tuo-server.onrender.com', port: 443, path: '/', secure: true }
};
```

**3. "Collegamento diretto con l'host…" non va avanti.** Il server vi ha messi in contatto ma le due reti non riescono a parlarsi direttamente (NAT restrittivi, reti aziendali, alcune connessioni mobili). Serve un server di inoltro **TURN**. Il modo più semplice è un account gratuito su [metered.ca](https://www.metered.ca/tools/openrelay/) (20 GB al mese gratis): nel pannello vai su *TURN Server → Add Credential → Show ICE Servers Array*, copia l'elenco e incollalo in `config.js`:

```js
window.TK_NET = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    // incolla qui i server TURN che ti dà il provider:
    { urls: 'turn:NOME-SERVER:80', username: 'UTENTE', credential: 'PASSWORD' },
    { urls: 'turn:NOME-SERVER:443?transport=tcp', username: 'UTENTE', credential: 'PASSWORD' }
  ]
};
```

Se usi sia un tuo server PeerJS sia TURN, metti `peer` e `iceServers` nello stesso oggetto. Dopo aver modificato `config.js` su GitHub, aspetta circa un minuto e ricarica la pagina (Ctrl+F5).

## Struttura

```
index.html          il gioco (fisica, grafica, rete, interfaccia)
config.js           impostazioni di rete opzionali
peerjs.min.js       libreria PeerJS 1.5.4 (licenza MIT), inclusa per non dipendere da CDN
robots.txt          chiede ai crawler di non entrare
```

## Non indicizzabile da Google

- `index.html` contiene `noindex, nofollow, noarchive, nosnippet`: è il segnale che Google e gli altri motori rispettano per non mostrare la pagina nei risultati.
- `robots.txt` chiede ai crawler di non entrare. **Funziona solo se il sito è alla radice del dominio** (repository `tuo-utente.github.io` o dominio personalizzato): per un repository normale l'indirizzo è `tuo-utente.github.io/nome-repo/` e GitHub legge solo il `robots.txt` della radice.
- Nessun motore garantisce al 100% e GitHub Pages non permette intestazioni HTTP. Per evitare che l'indirizzo venga trovato: non linkarlo da siti pubblici né dal profilo/README del repository, e condividilo solo con gli amici. Un repository privato con Pages pubblico richiede un piano GitHub a pagamento.
- Le stanze non compaiono in nessun elenco: per entrare serve conoscere il codice.

## Note

- Su claude.ai lo stesso `index.html` usa la capability `room` della piattaforma invece di PeerJS (si riconosce da solo).
- Tieni la scheda in primo piano: i browser rallentano le schede in background, e se succede all'host rallenta la partita per tutti.
- Le auto non si scontrano tra loro; la palla sì con tutte.
