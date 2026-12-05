// Configurazione di rete opzionale. Non serve toccarla per far funzionare il gioco.
// Per default usa il server di segnalazione pubblico di PeerJS e i server STUN di Google.
// Se qualche giocatore non riesce a collegarsi (reti aziendali/mobile molto restrittive),
// aggiungi un server TURN qui sotto (vedi README).
window.TK_NET = window.TK_NET || {
  // peer: { host: 'tuo-server-peerjs.example.com', port: 443, path: '/', secure: true },
  // iceServers: [
  //   { urls: 'stun:stun.l.google.com:19302' },
  //   { urls: 'turn:turn.example.com:3478', username: 'utente', credential: 'password' }
  // ]
};
