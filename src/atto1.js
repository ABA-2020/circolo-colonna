OGGETTI.foto = `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${fotoSquadra(4, 24, 192)}</svg>`;
function fotoSquadra(x, y, w) {
  const f = (id, a, b) => busto(id, a, b, 56, "sorriso");
  return `<svg x="${x}" y="${y}" width="${w}" height="${w * .76}" viewBox="0 0 200 152"><rect x="3" y="3" width="194" height="146" rx="5" fill="#5a3522" stroke="#c99738" stroke-width="6"/><rect x="14" y="14" width="172" height="124" fill="#a9b98a"/><path d="M14 92 H186 V138 H14Z" fill="#77905c"/>${f("dino", 14, 34)}${f("sergio", 46, 30)}${f("stile", 80, 32)}${f("urbino", 112, 30)}${f("catia", 134, 44)}<rect x="14" y="14" width="172" height="124" fill="#c98f3c" opacity=".2"/><rect x="14" y="112" width="172" height="26" fill="#f3e6c8"/><text x="100" y="130" text-anchor="middle" font-size="14" font-weight="800" font-family="Georgia,serif" fill="#4a3018">Coppa dei Circoli</text></svg>`;
}
const ZONE = { tavolo: 118, foto: 178, casini: 252 };
let zona = "tavolo", inMoto = false, verso = 1;

const ATTO = {
  n: 1, titolo: "L'Ultima Brindata", sotto: "Giovedì 29 ottobre, sera. Bar Bello", quando: "Giovedì 29 ottobre, sera",
  luogo: "Il Bar Bello del Circolo",
  intro: "Il presidente <strong>Franco Urbino</strong> si gode whisky e sigaro tra amici, rivali e consiglieri. Tra una settimana ci sono le elezioni. Avvicinati quando Franco si ferma, oppure <strong>origlia</strong> quando non c'è.",
  punti: [
    { id: "tavolo", nome: "Il tavolo del consiglio", meta: "Catia, Luigi, Sergio e Dino", x: 78, y: 92 },
    { id: "foto", nome: "La foto della squadra", meta: "La Coppa dei Circoli di calcetto", x: 268, y: 74 },
    { id: "casini", nome: "L'angolo del direttore", meta: "Nicola Casini, al bancone", x: 372, y: 96 }
  ],
  etichetta: "Franco è qui",
  attivo: () => inMoto ? null : zona,
  guida: () => "Tocca la zona dove si ferma <strong>Franco</strong> per scoprire l'indizio. Le altre ti regalano un pettegolezzo.",
  blocco: id => (id === zona && !inMoto) ? null : {
    tavolo: ["Al tavolo, senza Franco", "«Hai una moglie giovane, ma sei in pensione da vent'anni e pensi come un vecchio, Rambo» dice Catia, sbuffandogli il fumo in faccia. Dino non si scompone: «Voi crepate tutti molto prima con tutte 'ste sigarette...»"],
    foto: ["Davanti alla foto", "Dino con i capelli folti, Sergio, Luigi e Franco ancora ragazzi, Catia madrina della squadra. Sembrano inseparabili. Aspetta che passi Franco."],
    casini: ["Casini, da solo", "Il direttore si accende l'ennesima sigaretta e guarda la porta. Se Luigi Stile vince le elezioni, il suo posto è il primo a saltare."]
  }[id],
  scena: modo => `<svg class="scena" viewBox="0 0 440 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Il Bar Bello, la sera, con il tavolo dei consiglieri e il bancone di marmo">
    <defs>
      <linearGradient id="g1a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a5a52"/><stop offset="1" stop-color="#1b3f3c"/></linearGradient>
      <linearGradient id="g1b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1e3c"/><stop offset=".7" stop-color="#2c4a6b"/><stop offset="1" stop-color="#1a2c3a"/></linearGradient>
      <radialGradient id="g1c" cx=".5" cy=".2" r=".7"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".62"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></radialGradient>
      <pattern id="g1d" width="28" height="14" patternUnits="userSpaceOnUse"><rect width="28" height="14" fill="#8a5632"/><path d="M0 14 L14 0 L28 14 M0 7 L7 0 M21 0 L28 7 M7 14 L14 7 L21 14" stroke="#5f361d" stroke-width="1.3" fill="none"/></pattern>
      <linearGradient id="g1e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b0f08" stop-opacity=".55"/><stop offset="1" stop-color="#1b0f08" stop-opacity=".05"/></linearGradient>
    </defs>
    <rect width="440" height="300" fill="url(#g1a)"/>
    <path d="M0 0 H440 V52 Q220 -4 0 52Z" fill="#efe2c4" stroke="#c99738" stroke-width="3"/>
    <g fill="none" stroke="#b98a45" stroke-width="1.6" opacity=".8">${[60, 120, 320, 380].map(x => `<path d="M${x} 26 q-14 -16 -26 -2 q12 8 26 2 q14 -16 26 -2 q-12 8 -26 2 v-14"/>`).join("")}</g>
    ${[14, 326].map(x => `<path d="M${x} 176 V104 A50 50 0 0 1 ${x + 100} 104 V176Z" fill="url(#g1b)" stroke="#6b4022" stroke-width="7"/><circle cx="${x + 70}" cy="96" r="7" fill="#f7edcb"/><path d="M${x + 4} 148 q25 -14 48 -4 t44 -6 V172 H${x + 4}Z" fill="#12241f"/><path d="M${x + 6} 162 q46 -7 88 1" stroke="#6c93ad" stroke-width="4" fill="none"/>
      <g opacity=".72" stroke="#4a2d18" stroke-width="2"><path d="M${x + 50} 54 A50 50 0 0 1 ${x + 85} 69 L${x + 50} 104Z" fill="#c8553d"/><path d="M${x + 50} 54 A50 50 0 0 0 ${x + 15} 69 L${x + 50} 104Z" fill="#e0a83e"/><path d="M${x + 85} 69 A50 50 0 0 1 ${x + 100} 104 L${x + 50} 104Z" fill="#3f7f77"/><path d="M${x + 15} 69 A50 50 0 0 0 ${x} 104 L${x + 50} 104Z" fill="#5a8b58"/></g><path d="M${x + 50} 104 V176 M${x} 104 H${x + 100}" stroke="#6b4022" stroke-width="3"/>`).join("")}
    <g fill="#c8dcd8" fill-opacity=".34" stroke="#c99738" stroke-width="2"><ellipse cx="146" cy="110" rx="14" ry="38"/><ellipse cx="300" cy="110" rx="14" ry="38"/></g><path d="M138 92 l12 -12 M292 92 l12 -12" stroke="#fff" stroke-width="2" opacity=".5"/>
    <rect y="168" width="440" height="44" fill="#6d4126"/><g fill="none" stroke="#a87440" stroke-width="1.6">${Array.from({ length: 11 }, (_, i) => `<rect x="${5 + i * 40}" y="175" width="30" height="30" rx="2"/><path d="M${20 + i * 40} 180 l9 10 l-9 10 l-9 -10Z"/>`).join("")}</g><path d="M0 168 H440" stroke="#c99738" stroke-width="3"/>
    <rect y="212" width="440" height="88" fill="url(#g1d)"/><rect y="212" width="440" height="88" fill="url(#g1e)"/>
    <ellipse cx="220" cy="272" rx="150" ry="24" fill="#ffd98a" opacity=".2"/>
    ${fotoSquadra(176, 66, 88)}
    <path d="M220 0 V24" stroke="#c99738" stroke-width="3"/><path d="M186 36 Q220 14 254 36" fill="none" stroke="#c99738" stroke-width="3"/>${[186, 203, 220, 237, 254].map((x, i) => `<circle cx="${x}" cy="${[41, 34, 38, 34, 41][i]}" r="8" fill="#fff0c2" stroke="#e0b75c" stroke-width="1.5"/>`).join("")}
    <rect width="440" height="300" fill="url(#g1c)"/>
    <g class="respiro">${busto("dino", 2, 124, 58)}</g><g class="respiro b">${busto("catia", 34, 134, 58, "ironica")}</g><g class="respiro c">${busto("stile", 70, 130, 58)}</g><g class="respiro">${busto("sergio", 100, 138, 60)}</g>
    <path d="M-6 188 Q-2 178 10 184 V250 H-6Z M150 196 Q164 186 168 200 V252 H150Z" fill="#c9bfa8" stroke="${INK}" stroke-width="2"/>
    <path d="M70 218 h20 l8 52 h-36Z" fill="#3c2415" stroke="${INK}" stroke-width="2"/><ellipse cx="80" cy="212" rx="76" ry="14" fill="#4f2f1b" stroke="${INK}" stroke-width="2"/><ellipse cx="80" cy="208" rx="76" ry="14" fill="#9a643a" stroke="${INK}" stroke-width="2"/>
    ${[38, 74, 116].map(x => `<path d="M${x} 196 h11 l-1.5 13 h-8Z" fill="#fff" fill-opacity=".45" stroke="${INK}" stroke-width="1.2"/><path d="M${x + .8} 202 h9.4 l-.8 7 h-7.8Z" fill="#d98a2b"/>`).join("")}<ellipse cx="97" cy="208" rx="9" ry="3.4" fill="#e9e4d8" stroke="${INK}"/><path d="M92 206 l9 -3" stroke="#fff" stroke-width="2.4"/>
    <rect x="316" y="116" width="0" height="0"/>
    <g class="respiro b">${busto("casini", 338, 124, 66)}</g>
    <path d="M296 200 Q368 184 446 198 V282 Q368 268 300 286Z" fill="#6d4126" stroke="${INK}" stroke-width="2"/><g stroke="#a87440" stroke-width="1.6">${[318, 342, 366, 390, 414].map(x => `<path d="M${x} 206 V272"/>`).join("")}</g>
    <path d="M288 196 Q368 176 448 192 V206 Q368 192 290 212Z" fill="#f1ece1" stroke="${INK}" stroke-width="2"/><path d="M306 201 q14 -8 26 -4 t34 -5 M384 190 q18 6 40 4" stroke="#b9b2a6" stroke-width="1.6" fill="none"/>
    <path d="M410 164 h9 v10 q6 3 6 9 v12 h-21 v-12 q0 -6 6 -9Z" fill="#7a3a16" stroke="${INK}" stroke-width="1.6"/><rect x="405" y="183" width="19" height="9" fill="#f2e3ba"/><path d="M322 180 h12 l-1.5 16 h-9Z" fill="#fff" fill-opacity=".5" stroke="${INK}" stroke-width="1.2"/><path d="M323 188 h10 l-.8 8 h-8.4Z" fill="#d98a2b"/>
    ${modo === "fondo" ? "" : `<g class="franco" style="transform:translateX(${modo === "eroe" ? 178 : 118}px);transition:transform 1.9s ease-in-out">${figura("urbino", 0, 128, 162, "sorriso", { mano: `<path d="M158 300 h30 l-4 36 h-22Z" fill="#fff" fill-opacity=".6" stroke="${INK}" stroke-width="3"/><path d="M161 316 h24 l-2 20 h-20Z" fill="#d98a2b"/>` })}</g>`}
  </svg>`,
  scene: {
    tavolo: { luogo: "Bar Bello, il tavolo del consiglio", righe: [
      { nome: "Franco Urbino", regia: "Si passa una mano sulla barba ben curata e sfida i due oppositori.", testo: "«Allora, Catia, Luigi, voi due volete che la prossima settimana non mi ricandidi? Forza, ditemi perché.»", sin: ["catia"], des: ["urbino", "ironica"], parla: "des" },
      { nome: "Catia Denza, la «Principessa»", testo: "«Ci sono due denunce contro il Circolo, Franco, a causa di decisioni da te avallate.»", sin: ["catia", "contrariata"], des: ["urbino"], parla: "sin" },
      { nome: "Sergio Allegri, detto Pallafuori", regia: "Si parla dei calvi, che in piscina nuotano senza cuffia.", testo: "«Principé, io ho un sacco di capelli, mica è un provvedimento... come si dice... ad personam.»", sin: ["sergio", "sorriso"], des: ["catia", "contrariata"], parla: "sin" },
      { nome: "Luigi Stile", regia: "Si aggiusta gli occhialetti, tira dalla pipa.", testo: "«Il bilancio è in ordine solo grazie alle quote sociali sempre più alte, Franco. Vedrai quante cose saltano fuori, questa volta vinco io.»", sin: ["stile", "ironica"], des: ["urbino"], parla: "sin" },
      { nome: "Catia Denza", regia: "Aspira dal bocchino d'avorio e scioglie la tensione.", testo: "«Franco e Luigi, quanto sarebbe bello se spariste tutti e due!»", sin: ["catia", "ironica"], des: ["urbino", "sorriso"], parla: "sin" }
    ] },
    foto: { luogo: "Bar Bello, la parete delle foto", righe: [
      { testo: "Franco sorseggia il whisky e guarda la foto della squadra che vinse la Coppa dei Circoli: Dino in porta, poi Sergio, Luigi e lui. E la loro madrina, Catia.", sin: ["urbino"], des: ["foto"], parla: "des" },
      { testo: "Bei tempi. Ma erano finiti. E non sarebbero tornati. Il Circolo, però, quello sarebbe sopravvissuto: a tutto, e a tutti.", sin: ["urbino", "ironica"], des: ["foto"], parla: "sin" }
    ] },
    casini: { luogo: "Bar Bello, il bancone", righe: [
      { nome: "Franco Urbino", regia: "I consiglieri sono usciti. Franco trattiene il direttore per un altro goccetto.", testo: "«Sei preoccupato che stavolta Luigi possa vincere e ti faccia fuori?»", sin: ["urbino", "ironica"], des: ["casini"], parla: "sin" },
      { nome: "Nicola Casini", testo: "«Ma no, dai, Franco, vinci sempre te!»", sin: ["urbino"], des: ["casini", "sorriso"], parla: "des" },
      { nome: "Franco Urbino", regia: "Lo guarda e pensa a Bruto e a Cesare. Anche Bruto era calvo, proprio come Nicola.", testo: "«Finì suicida, sai?»", sin: ["urbino"], des: ["casini"], parla: "sin" },
      { nome: "Nicola Casini", testo: "«Chi finì suicida, Franco?»", sin: ["urbino"], des: ["casini", "contrariata"], parla: "des" },
      { nome: "Franco Urbino", testo: "«Niente, Nicola. Sai come diceva don Vito Corleone: gli amici tieniteli stretti, e i nemici ancora di più. Qui nessuno ammazzerebbe un altro socio. Dico bene?»", sin: ["urbino", "ironica"], des: ["casini"], parla: "sin" }
    ] }
  },
  quiz: { domanda: "Chi ti sembra più pronto a tradire, dietro il bon ton?", opzioni: [
    { testo: "Luigi Stile: vuole vincere le elezioni a tutti i costi", risposta: "Il dente avvelenato ce l'ha, e pure la pipa da Sherlock Holmes. Ma al Circolo Colonna i veleni viaggiano sottobanco." },
    { testo: "Nicola Casini: teme di perdere il posto", risposta: "Più spaventato che spietato. Però le carte del presidente passano tutte da lui." },
    { testo: "Un po' tutti: qui nessuno è senza macchia", risposta: "Ottimo fiuto! In un ambiente dove tutti si conoscono da decenni, la verità si nasconde tra bugie e opportunismi." }
  ] },
  finale: { titolo: "La serata è finita. O quasi.", gancio: "Saluti cordiali, quelli veri e quelli falsi. Ma all'alba, sul <strong>campo centrale</strong>, qualcuno troverà il presidente <strong>Franco Urbino</strong> sdraiato a terra, immobile.",
    punti: ["Due denunce e un'elezione che divide il consiglio", "Una vecchia amicizia rimasta solo in fotografia", "Un direttore che ha molto da perdere"] },
  quandoAggiorna() { document.querySelectorAll("#s-stanza .franco").forEach(g => g.style.transform = `translateX(${ZONE[zona]}px)`); },
  avvio() {
    const ordine = Object.keys(ZONE);
    setInterval(() => {
      if (schermata !== "stanza" || $("dialogo").classList.contains("aperto") || $("avviso").classList.contains("aperto") || completo()) return;
      let i = ordine.indexOf(zona); if (i + verso > 2 || i + verso < 0) verso = -verso;
      zona = ordine[i + verso]; inMoto = true; aggiorna();
      setTimeout(() => { inMoto = false; aggiorna(); }, 1900);
    }, 6400);
  }
};
