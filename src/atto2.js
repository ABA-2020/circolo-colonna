const pino = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-3 0 Q-1 -30 -14 -52 M-2 -28 Q6 -44 16 -54 M0 0 Q0 -30 0 -56" stroke="#6b4a33" stroke-width="5" fill="none"/><path d="M-44 -54 Q-46 -72 -24 -76 Q-10 -90 8 -82 Q34 -84 44 -62 Q46 -50 30 -50 Q0 -44 -32 -48 Q-42 -48 -44 -54Z" fill="#35633f" stroke="${INK}" stroke-width="2"/><path d="M-36 -62 Q-24 -74 -8 -74 M4 -78 Q22 -78 32 -66" stroke="#6c9b5c" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
const cipresso = (x, y, h) => `<path d="M${x} ${y - h} Q${x + 10} ${y - h * .4} ${x + 7} ${y} H${x - 7} Q${x - 10} ${y - h * .4} ${x} ${y - h}Z" fill="#234a37" stroke="${INK}" stroke-width="1.6"/>`;
const campo = `
  <path d="M96 150 H330 L424 300 H16Z" fill="#c8643e" stroke="${INK}" stroke-width="1.5"/><path d="M96 150 H330 L345 174 H82Z" fill="#a94e2e" opacity=".35"/>
  <g fill="none" stroke="#fdf6e8" stroke-width="3" stroke-linejoin="round"><path d="M124 162 H302 L376 292 H50Z"/><path d="M144 162 L86 292 M282 162 L340 292" stroke-width="2.4"/><path d="M129 180 H297 M213 180 V240 M100 240 H326" stroke-width="2.4"/></g>
  <g stroke="#a34a2b" stroke-width="1.6" opacity=".6"><path d="M170 262 l18 -2 M250 256 l22 2 M130 224 l14 -2 M280 226 l16 2 M200 284 l26 0"/></g>`;
const rete = `<path d="M92 186 H338 V208 H92Z" fill="#20343a" opacity=".3"/><g stroke="#f4f4ee" stroke-width=".7" opacity=".75">${Array.from({ length: 35 }, (_, i) => `<path d="M${95 + i * 7} 186 V208"/>`).join("")}<path d="M92 193 H338 M92 200 H338"/></g><path d="M92 185 Q215 191 338 185" stroke="#fff" stroke-width="4" fill="none"/><path d="M91 180 V214 M339 180 V214" stroke="#2a3a34" stroke-width="5" stroke-linecap="round"/>`;
/* Franco a faccia in su, braccia e gambe a X */
const corpo = `<g class="dissolve corpo"><g transform="translate(216 247) scale(1 .66) rotate(-14)" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
  <ellipse cx="6" cy="10" rx="66" ry="52" fill="#5e2413" opacity=".3" stroke="none"/>
  <path d="M-10 18 L-40 58 L-28 66 L2 28Z M10 18 L38 60 L26 68 L-2 28Z" fill="#8a9097"/><path d="M-40 57 L-50 66 Q-48 76 -38 74 L-27 66Z M38 59 L49 67 Q48 77 37 76 L26 68Z" fill="#17120f"/>
  <path d="M-16 -18 L-52 -40 L-58 -29 L-18 0Z M16 -18 L52 -42 L58 -31 L18 0Z" fill="#1f3a63"/><circle cx="-60" cy="-38" r="6.5" fill="#e9bd95"/><circle cx="60" cy="-40" r="6.5" fill="#e9bd95"/>
  <path d="M-18 -22 Q0 -28 18 -22 L16 26 Q0 32 -16 26Z" fill="#1f3a63"/><path d="M-7 -25 L0 14 L7 -25Z" fill="#f7f4ec"/><path d="M-7 -25 L-13 -6 L0 14 L13 -6 L7 -25" fill="none"/>
  <ellipse cx="0" cy="-38" rx="12.5" ry="14.5" fill="#f0dcc6"/><path d="M-12 -42 Q-13 -56 1 -56 Q14 -55 12 -41 Q6 -49 -4 -47 Q-9 -46 -12 -42Z" fill="#8b9196"/><path d="M-7 -39 h5 M3 -39 h5 M-3 -30 h6" stroke-width="1.6"/>
</g></g>`;
OGGETTI.vuoto = `<svg viewBox="60 140 300 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g>${campo}${rete}<path d="M196 262 q12 -10 30 -2" stroke="#a34a2b" stroke-width="3" fill="none"/></g></svg>`;

const ATTO = {
  n: 2, titolo: "Il Campo è Vuoto", sotto: "Venerdì 30 ottobre, ore 7. Campo centrale", quando: "Venerdì 30 ottobre, ore 7",
  luogo: "Il campo centrale, all'alba",
  intro: "Manca un'ora all'apertura del Circolo. Il capogiardiniere <strong>Fiorello Secco</strong> e l'addetta alle pulizie <strong>Jessica Munteanu</strong> trovano il presidente sdraiato sulla terra rossa. Quello che succede dopo non ha spiegazione.",
  punti: [
    { id: "corpo", nome: "Il corpo sul centrale", meta: "Braccia e gambe a X, non si muove", x: 214, y: 194 },
    { id: "segreteria", nome: "La segreteria", meta: "C'è un telefono fisso", x: 388, y: 92 },
    { id: "ritorno", nome: "Di nuovo al campo", meta: "Per forza si passa di lì", x: 66, y: 268 }
  ],
  posizione: p => { const tel = fatti.has("segreteria"); if (p.id === "corpo") return { ...p, via: tel }; if (p.id === "ritorno" && tel) return { x: 214, y: 236 }; return p; },
  guida: r => ({ corpo: "C'è qualcuno sdraiato sul campo. Tocca il punto <strong>1</strong>.", segreteria: "Bisogna chiamare i carabinieri. Vai in segreteria, punto <strong>2</strong>.", ritorno: "Per andare all'ingresso si ripassa dal campo. Guarda il punto <strong>3</strong>." }[r]),
  blocco: id => id === "segreteria" && !fatti.has("corpo") ? ["Toc toc… silenzio", "Non risponde nessuno. Cri… cri… cri… Solo i grilli, nell'alba deserta del Circolo. Prima dai un'occhiata al campo centrale."]
    : id === "ritorno" && !fatti.has("segreteria") ? ["Qualcosa di strano sta per accadere…", "Ma non ancora. Prima guarda il corpo sul campo, poi chiama i carabinieri dalla segreteria."] : null,
  primaDi(id) { if (id === "segreteria") setTimeout(() => document.querySelectorAll(".corpo").forEach(c => c.classList.add("sparito")), 150); },
  scena: () => `<svg class="scena" viewBox="0 0 440 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Il campo da tennis centrale del Circolo Colonna all'alba">
    <defs><linearGradient id="g2a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb4cc"/><stop offset=".6" stop-color="#d9dccf"/><stop offset="1" stop-color="#f6cf9e"/></linearGradient></defs>
    <rect width="440" height="160" fill="url(#g2a)"/><circle cx="300" cy="92" r="20" fill="#fff0c4"/><circle cx="300" cy="92" r="42" fill="#fff0c4" opacity=".3"/>
    <g fill="#f5efe4" opacity=".75"><path d="M16 38 q12 -14 28 -6 q14 -12 28 2 q14 0 12 10 H18 q-10 -2 -2 -6Z M330 30 q14 -14 28 -4 q18 -8 26 6 q14 2 8 9 H332 q-10 -3 -2 -11Z"/></g>
    <path d="M0 122 Q60 98 130 112 T270 106 T440 112 V170 H0Z" fill="#9db28f"/>
    <g stroke="${INK}" stroke-width="1.6"><path d="M108 132 V84 H190 V132Z" fill="#c9805a"/><path d="M160 84 V66 H184 V84Z" fill="#c9805a"/><path d="M102 85 L112 72 H186 L196 85Z M156 67 L172 57 L188 67Z" fill="#8f4429"/>${[118, 136, 154, 172].map(x => `<path d="M${x} 104 v-8 a5 5 0 0 1 10 0 v8Z" fill="#f3dfae"/><path d="M${x} 132 v-14 a5 5 0 0 1 10 0 v14Z" fill="#53372a"/>`).join("")}</g>
    ${pino(40, 142, 1)}${pino(262, 138, .8)}${cipresso(210, 140, 62)}${cipresso(224, 140, 46)}${cipresso(92, 140, 50)}
    <rect y="138" width="440" height="162" fill="#6f8f56"/><path d="M0 138 H440 V150 H0Z" fill="#3f6b45"/>
    <g fill="#d8ccb4" stroke="${INK}" stroke-width="1.2"><path d="M0 164 L84 152 L78 164 L0 180Z M0 180 L78 164 L70 178 L0 200Z M0 200 L70 178 L60 196 L0 224Z"/></g><path d="M0 172 L80 158 M0 190 L73 171 M0 212 L64 187" stroke="#fff" stroke-width="2" opacity=".35"/>
    <path d="M330 150 L440 176 V300 H424Z" fill="#dfd0ac"/>
    <g stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"><path d="M344 112 H434 V172 H344Z" fill="#f0dfba"/><path d="M412 112 H434 V172 H412Z" fill="#000" opacity=".14"/><path d="M336 114 L352 92 H428 L442 114Z" fill="#a94e2e"/><path d="M356 172 V134 H376 V172Z" fill="#355a48"/><path d="M388 132 H424 V152 H388Z" fill="#a9cbd6"/><path d="M406 132 V152" /><circle cx="372" cy="154" r="1.6" fill="#f2d283"/></g><rect x="352" y="118" width="72" height="11" rx="2" fill="${INK}"/><text x="388" y="126.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#f2d283" font-family="Arial,sans-serif">Segreteria</text>
    ${campo}
    <g stroke="#2f5b45" stroke-width="2"><path d="M96 150 V126 H330 V150 M135 126 V150 M174 126 V150 M213 126 V150 M252 126 V150 M291 126 V150" fill="none"/><path d="M96 126 H330 V150 H96Z" fill="#2f5b45" opacity=".55"/></g>
    ${rete}${corpo}
    <g fill="#d9992f" stroke="#8c5a1c" stroke-width=".8">${[[60, 246], [118, 286], [300, 274], [352, 250], [24, 286], [262, 222], [396, 268]].map(([x, y]) => `<path d="M${x} ${y} q5 -6 10 0 q-5 5 -10 0Z"/>`).join("")}</g>
    <g class="respiro">${figura("fiorello", 74, 160, 126, "preoccupata", { gambe: "#4a5a3c", giu: "#3f6b45", mano: `<path d="M150 318 L190 304 L204 440 L180 444 L168 340Z" fill="#e2852e" stroke="${INK}" stroke-width="4"/><path d="M128 270 H176 V330 H128Z" fill="#30363d" stroke="${INK}" stroke-width="4"/>` })}</g>
    <g class="respiro b">${figura("jessica", 306, 162, 124, "preoccupata", { gambe: "#39505a", scarpe: "#e9e4d8", mano: `<path d="M176 180 L184 430" stroke="#c99738" stroke-width="9"/><path d="M160 424 Q184 410 208 424 L214 462 H154Z" fill="#f4efe2" stroke="${INK}" stroke-width="3"/>` })}</g>
  </svg>`,
  scene: {
    corpo: { luogo: "Campo centrale, ore 7", righe: [
      { nome: "Fiorello Secco", regia: "Ormai è Halloween, e il presidente è noto per i suoi scherzi.", testo: "«Ahò, a Frà, c'hai dato giù co' lo champagne!»", sin: ["fiorello", "sorriso"], des: null, parla: "sin" },
      { nome: "Jessica Munteanu", regia: "Arriva alle sue spalle, con il mocio in mano.", testo: "«Quello è morto stecchito, non lo vedi che è bianco come un cadavere?»", sin: ["fiorello", "preoccupata"], des: ["jessica", "contrariata"], parla: "des" },
      { nome: "Fiorello Secco", testo: "«E tu che sei, un medico? Che ne sai de quanto so' bianchi i morti?»", sin: ["fiorello", "contrariata"], des: ["jessica"], parla: "sin" },
      { nome: "Jessica Munteanu", testo: "«Il vecchio dove facevo la badante l'ho trovato sul divano davanti alla tv accesa. Non poteva essersi addormentato, c'era il derby.»", sin: ["fiorello", "preoccupata"], des: ["jessica"], parla: "des" }
    ] },
    segreteria: { altrove: 1, luogo: "Segreteria del Circolo", righe: [
      { nome: "Jessica Munteanu", regia: "Ha le chiavi. L'ufficio è deserto, il telefono fisso è sulla scrivania.", testo: "«Chiami il 113, Fiorello?»", sin: ["fiorello"], des: ["jessica"], parla: "des" },
      { nome: "Fiorello Secco", testo: "«No, qua accanto ce stanno i carabinieri, c'è il numero sulla scrivania.»", sin: ["fiorello"], des: ["jessica"], parla: "sin" },
      { testo: "Fiorello spiega che c'è il cadavere del presidente sul campo da tennis. Gli dicono di non toccare nulla e di farsi trovare all'ingresso: arriveranno in pochi minuti.", sin: ["fiorello", "preoccupata"], des: ["jessica", "preoccupata"], parla: "sin" }
    ] },
    ritorno: { luogo: "Campo centrale, pochi minuti dopo", righe: [
      { testo: "Per andare all'ingresso devono ripassare davanti al campo. Fiorello evita di guardare.", sin: ["fiorello", "preoccupata"], des: ["jessica"], parla: "sin" },
      { nome: "Jessica Munteanu", testo: "«Madonna santa!»", sin: ["fiorello", "preoccupata"], des: ["jessica", "grida"], parla: "des" },
      { testo: "Fiorello sobbalza, poi segue lo sguardo di lei. Il campo da tennis è vuoto.", sin: ["fiorello", "grida"], des: ["vuoto"], parla: "des" }
    ] }
  },
  quiz: { domanda: "Come può sparire un cadavere in pochi minuti?", opzioni: [
    { testo: "Ha preso l'autobus ed è tornato a casa", risposta: "A quell'ora, a Roma? Più facile che un morto cammini. Riprova!", riprova: 1 },
    { testo: "Se l'è portato via il Tevere", risposta: "Il fiume è giù in fondo, oltre tutti i campi. Da solo non ci arriva di certo. Riprova!", riprova: 1 },
    { testo: "Qualcuno l'ha spostato. Oppure non era morto", risposta: "Forse morto, forse no: è proprio il dubbio che attende chi dovrà indagare." }
  ] },
  finale: { titolo: "Un mistero senza corpo", gancio: "I carabinieri stanno arrivando. Manca solo il <strong>maresciallo Mastroianni</strong>: è in ferie da stamattina, ed è stato convocato dal preside per i guai di suo nipote.",
    punti: ["Franco Urbino era a terra, in giacca blu e mocassini", "Fiorello e Jessica non hanno toccato nulla", "Al ritorno dalla segreteria il campo era vuoto"] },
  quandoAggiorna() { document.querySelectorAll("#s-stanza .corpo, #s-copertina .corpo, #fondo .corpo").forEach(c => c.classList.toggle("sparito", fatti.has("segreteria"))); }
};
