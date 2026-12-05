# Turbo Kickers

Calcio con le auto in 2D (fino a 3 contro 3), multiplayer via browser con **stanze a codice scelto dal giocatore**.
Nessun server da gestire: funziona come sito statico (GitHub Pages) e i giocatori si collegano direttamente tra loro (WebRTC).

## Pubblicare su GitHub Pages

1. Crea un repository e carica **tutti** i file di questa cartella (compresi `vendor/`, `config.js` e `.nojekyll`).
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

## Se qualcuno non riesce a collegarsi

Con alcune reti (reti aziendali, certe connessioni mobili) la connessione diretta non è possibile senza un server di inoltro (TURN).
Apri `config.js`, togli i commenti e inserisci un tuo server TURN (per esempio uno gratuito/economico di un provider, oppure `coturn`):

```js
window.TK_NET = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'turn:turn.example.com:3478', username: 'utente', credential: 'password' }
  ]
};
```

Se il server pubblico di PeerJS fosse lento o irraggiungibile puoi usarne uno tuo (`npx peerjs --port 9000`, oppure su Render/Fly/Railway)
e indicarlo in `config.js` con `peer: { host: 'tuo-dominio', port: 443, path: '/', secure: true }`.

## Struttura

```
index.html          il gioco (fisica, grafica, rete, interfaccia)
config.js           impostazioni di rete opzionali
vendor/peerjs.min.js  libreria PeerJS 1.5.4 (licenza MIT), inclusa per non dipendere da CDN
.nojekyll           evita l'elaborazione Jekyll di GitHub Pages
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
