const maritozzo = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})" stroke="${INK}" stroke-width="1.4"><path d="M-13 0 Q-15 -11 0 -12 Q15 -11 13 0 Q0 5 -13 0Z" fill="#c47a35"/><path d="M-9 -8 Q-5 -15 0 -11 Q6 -16 9 -8 Q5 0 0 -2 Q-5 0 -9 -8Z" fill="#fffaf0"/></g>`;
OGGETTI.auto = `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><ellipse cx="100" cy="146" rx="94" ry="10" fill="#000" opacity=".35"/><g stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"><path d="M8 130 V100 Q10 90 26 88 L56 84 L78 58 Q82 54 90 54 H136 Q146 54 150 62 L164 86 Q190 88 194 104 V130Z" fill="#1d3557"/><path d="M66 84 L84 63 H106 V84Z M114 84 V63 H136 L148 84Z" fill="#cfe6ee"/><path d="M8 108 H194 V118 H8Z" fill="#c62f2f" stroke-width="2"/><path d="M96 54 V45 H122 V54Z" fill="#4aa3df"/><circle cx="50" cy="130" r="17" fill="#23282e"/><circle cx="154" cy="130" r="17" fill="#23282e"/><circle cx="50" cy="130" r="7" fill="#c9ced2"/><circle cx="154" cy="130" r="7" fill="#c9ced2"/></g><text x="104" y="104" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" font-family="Arial,sans-serif">CARABINIERI</text></svg>`;
const chiama = attivo => `<g class="${attivo ? "vibra" : ""}"><rect x="207" y="222" width="24" height="13" rx="3" fill="#14181f" stroke="#f2d283" stroke-width="1.5"/><rect x="210" y="224" width="17" height="9" fill="#8fd6f2"/></g>`;

const ATTO = {
  n: 4, titolo: "La Capitana Arriva in Scena", sotto: "Venerdì 30 ottobre, mattina. Metro Cavour", quando: "Venerdì 30 ottobre, mattina",
  luogo: "Il bar di Renato, metro Cavour",
  intro: "Prosecco e maritozzo alla panna: è la colazione della capitana <strong>Viola Ballarin</strong>, detta <strong>Zweinstein</strong>, il doppio di Einstein. Poi al suo tavolo si siede il <strong>colonnello Casiraghi</strong>, impeccabile come sempre.",
  punti: [
    { id: "colazione", nome: "La colazione", meta: "Viola e il colonnello Casiraghi", x: 217, y: 140 },
    { id: "chiamata", nome: "Il telefono che vibra", meta: "È l'appuntato Cossu", x: 219, y: 256 },
    { id: "uscita", nome: "Verso il Circolo Colonna", meta: "Cossu aspetta in auto", x: 394, y: 122 }
  ],
  guida: r => ({ colazione: "Il colonnello vuole fare conversazione. Tocca il punto <strong>1</strong>.", chiamata: "Vibra il cellulare: è Cossu. Rispondi, punto <strong>2</strong>.", uscita: "È ora di andare. Esci dal bar, punto <strong>3</strong>." }[r]),
  blocco: id => id === "colazione" || (id === "chiamata" && fatti.has("colazione")) || fatti.has("chiamata") ? null
    : id === "chiamata" ? ["Un momento", "Il telefono per ora tace. Il colonnello invece no: comincia dalla colazione."] : ["E il maritozzo?", "Non si lascia un maritozzo a metà senza un buon motivo. Il motivo sta per arrivare."],
  scena: modo => `<svg class="scena" viewBox="0 0 440 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un bar romano vicino alla metro Cavour: la capitana Ballarin e il colonnello Casiraghi al tavolino">
    <defs>
      <linearGradient id="g4a" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f0dfba"/><stop offset="1" stop-color="#d7b98a"/></linearGradient>
      <linearGradient id="g4b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8db6d2"/><stop offset="1" stop-color="#f7dfb8"/></linearGradient>
      <linearGradient id="g4c" x1="0" y1="0" x2="1" y2=".6"><stop offset="0" stop-color="#fff6d2" stop-opacity=".7"/><stop offset="1" stop-color="#fff6d2" stop-opacity="0"/></linearGradient>
      <pattern id="g4d" width="40" height="22" patternUnits="userSpaceOnUse"><rect width="40" height="22" fill="#e9dfc9"/><path d="M0 11 L20 0 L40 11 L20 22Z" fill="#7a3b2c"/></pattern>
    </defs>
    <rect width="440" height="300" fill="url(#g4a)"/><rect y="150" width="440" height="66" fill="#2f6b5a"/><g stroke="#23534a" stroke-width="1.5">${Array.from({ length: 22 }, (_, i) => `<path d="M${i * 21} 150 V216"/>`).join("")}<path d="M0 172 H440 M0 194 H440"/></g><path d="M0 150 H440" stroke="#7a3b2c" stroke-width="5"/>
    <rect y="214" width="440" height="86" fill="url(#g4d)"/><rect y="214" width="440" height="86" fill="#3a2010" opacity=".2"/>
    <rect x="12" y="24" width="116" height="124" fill="url(#g4b)"/><path d="M12 60 h26 v-14 h28 V148 H12Z" fill="#cf8a5f"/><path d="M92 40 h36 V148 H92Z" fill="#dda873"/><g fill="#5d3a28">${[[20, 70], [44, 58], [44, 84], [20, 96], [102, 54], [102, 80], [116, 54], [116, 80]].map(([x, y]) => `<rect x="${x}" y="${y}" width="8" height="14"/>`).join("")}</g><path d="M12 126 H128 V148 H12Z" fill="#8c8c88"/>
    <g stroke="${INK}" stroke-width="1.5"><path d="M80 146 V88" stroke-width="4"/><rect x="66" y="66" width="28" height="26" rx="3" fill="#c8302b"/><rect x="56" y="93" width="48" height="13" rx="2" fill="#fff"/></g><text x="80" y="86" text-anchor="middle" font-size="20" font-weight="900" fill="#fff" font-family="Arial,sans-serif">M</text><text x="80" y="103" text-anchor="middle" font-size="9.5" font-weight="800" fill="#872518" font-family="Arial,sans-serif">Cavour</text>
    <rect x="12" y="24" width="116" height="124" fill="none" stroke="#7a3b2c" stroke-width="7"/><path d="M6 24 H134 L126 44 H14Z" fill="#fff8e8" stroke="${INK}" stroke-width="1.5"/><g fill="#b53a2a">${[0, 1, 2, 3].map(i => `<path d="M${20 + i * 30} 24 h14 l-1 20 h-13Z"/>`).join("")}</g>
    <rect x="156" y="14" width="164" height="26" rx="4" fill="#7a3b2c" stroke="${INK}" stroke-width="2"/><text x="238" y="33" text-anchor="middle" font-size="16" font-weight="700" fill="#f8e3b0" font-family="Georgia,serif">Bar da Renato</text>
    <g stroke="${INK}" stroke-width="1.4"><path d="M150 82 H330 V88 H150Z M150 122 H330 V128 H150Z" fill="#7a3b2c"/>${[156, 170, 184, 198, 262, 276, 290, 304, 316].map((x, i) => `<path d="M${x} 82 v-18 q3 -4 3 -12 h4 q0 8 3 12 v18Z" fill="${["#2f6b43", "#c99738", "#8b2635", "#d8cdb4", "#38597a"][i % 5]}"/><rect x="${x}" y="69" width="10" height="7" fill="#f7efd9"/>`).join("")}${[214, 228, 242].map(x => `<path d="M${x} 72 h10 v10 h-10Z" fill="#fff"/><path d="M${x + 10} 74 q5 2 0 6" fill="none"/>`).join("")}</g>${[164, 192, 288, 314].map(x => maritozzo(x, 121, .8)).join("")}
    <g stroke="${INK}" stroke-width="3"><rect x="352" y="42" width="82" height="184" fill="#b9d6de"/><path d="M352 160 H434 V226 H352Z" fill="#94948f"/><path d="M352 96 h30 v-26 h52 V160 H352Z" fill="#cf8a5f"/></g><svg x="354" y="156" width="80" height="68" viewBox="0 0 200 170">${OGGETTI.auto.replace(/^<svg[^>]*>|<\/svg>$/g, "")}</svg><rect x="352" y="42" width="82" height="184" fill="none" stroke="#7a3b2c" stroke-width="8"/><path d="M352 42 L336 34 V240 L352 226Z" fill="#9c5138" stroke="${INK}" stroke-width="2"/><circle cx="341" cy="140" r="3" fill="#f2d283"/>
    <path d="M128 30 L350 200 L260 300 L20 148Z" fill="url(#g4c)" opacity=".4"/>
    <g class="respiro">${busto("viola", 82, 118, 112, "ironica")}</g><g class="respiro b">${busto("casiraghi", 238, 114, 112)}</g>
    <path d="M206 250 h22 l12 50 h-46Z" fill="#30363d" stroke="${INK}" stroke-width="2"/><path d="M66 238 Q217 214 368 238 Q366 262 217 264 Q68 262 66 238Z" fill="#b9b2a4" stroke="${INK}" stroke-width="2"/><ellipse cx="217" cy="238" rx="151" ry="18" fill="#f4efe4" stroke="${INK}" stroke-width="2"/>
    <g stroke="${INK}" stroke-width="1.5"><path d="M120 234 h16 M128 234 v-16" /><path d="M121 194 h14 l-1.500 20 q-5.500 7 -11 0Z" fill="#fff" fill-opacity=".6"/><path d="M121.800 202 h12.400 l-1 12 q-5 6 -10.400 0Z" fill="#f3d873"/><ellipse cx="168" cy="238" rx="24" ry="6" fill="#fff"/><path d="M290 206 h17 l-2 31 h-13Z" fill="#fff" fill-opacity=".6"/><path d="M290.800 213 h15.400 l-1.600 24 h-12.200Z" fill="#ee8a35"/><path d="M302 206 l7 -14" stroke="#b53a2a" stroke-width="3"/></g>${maritozzo(168, 237, 1.35)}
    ${chiama(modo !== "fondo")}${modo === "stanza" ? chiamataCossu() : ""}
  </svg>`,
  scene: {
    colazione: { luogo: "Bar da Renato", righe: [
      { nome: "Colonnello Casiraghi", testo: "«Buongiorno, capitano. Disturbo se mi siedo con te?»", sin: ["viola"], des: ["casiraghi"], parla: "des" },
      { nome: "Capitana Viola Ballarin", regia: "Lui guarda perplesso il prosecco. Lei indica il maritozzo alla panna.", testo: "«Abitudini venete, colonnello. Ma lo integro con la parte romana.»", sin: ["viola", "ironica"], des: ["casiraghi"], parla: "sin" },
      { nome: "Colonnello Casiraghi", regia: "Ordina il solito succo di pompelmo e curcuma.", testo: "«Di dove sei, capitano?»", sin: ["viola"], des: ["casiraghi"], parla: "des" },
      { nome: "Capitana Viola Ballarin", testo: "«Io? Un paesino del Veneto che non avrà mai sentito nominare, colonnello. San Donà di Piave!»", sin: ["viola"], des: ["casiraghi"], parla: "sin" },
      { nome: "Colonnello Casiraghi", regia: "Si illumina tutto. Viola non gli crede.", testo: "«Ah, la mia prima Stazione... Il Piave... Ho letto tutto il possibile sulla Battaglia del Solstizio... A che pensi, capitano?»", sin: ["viola", "contrariata"], des: ["casiraghi", "sorriso"], parla: "des" },
      { nome: "Capitana Viola Ballarin", regia: "Non sopporta gli uomini che mentono per darsi un tono. Ma lui è il suo capo.", testo: "Che cosa gli rispondi?", tempo: 20, sin: ["viola"], des: ["casiraghi", "sorriso"], parla: "sin", scelte: [
        { testo: "«Alla Battaglia del Solstizio, di cui non ho mai letto nulla.»", righe: [
          { nome: "Capitana Viola Ballarin", testo: "«Sa, delle mie zone preferisco il prosecco...»", sin: ["viola", "ironica"], des: ["casiraghi"], parla: "sin" } ] },
        { testo: "«Che coincidenza! Ne parliamo con calma.»", pensiero: "Viola pensa: troppo compiacente. Se gli dai corda, stasera ti presta un libro. Prova un'altra risposta." },
        { testo: "«Al mio ex, che diceva di aver letto tutto Proust.»", pensiero: "Viola pensa: vero, ma è pur sempre il mio colonnello. Prova un'altra risposta." }
      ] },
      { nome: "Capitana Viola Ballarin", regia: "Il cellulare vibra sul tavolino.", testo: "«Mi scusi, colonnello, è Cossu.»", sin: ["viola"], des: ["casiraghi"], parla: "sin" }
    ] },
    chiamata: { luogo: "Bar da Renato, al telefono", righe: [
      { nome: "Appuntato Gavino Cossu", regia: "Tono compassato, come se annunciasse un diverbio stradale.", testo: "«I colleghi hanno chiamato da un circolo sportivo, capitano. Pare che ci sia un cadavere.»", sin: ["viola"], des: ["cossu"], parla: "des" },
      { nome: "Capitana Viola Ballarin", testo: "«Pare?»", sin: ["viola", "contrariata"], des: ["cossu"], parla: "sin" },
      { nome: "Appuntato Gavino Cossu", testo: "«Parole testuali. L'appuntato Alighieri, che ha chiamato, è stato ambiguo. Dice che il cadavere in realtà non c'è.»", sin: ["viola", "contrariata"], des: ["cossu"], parla: "des" },
      { nome: "Colonnello Casiraghi", regia: "Ha ascoltato in vivavoce. Sa benissimo cos'è il Circolo Colonna.", testo: "«Capitano, cadavere o non cadavere è meglio se ci vai e avvisi anche quelli della Scientifica. Il pm non lo disturbiamo ancora.»", sin: ["viola"], des: ["casiraghi", "contrariata"], parla: "des" },
      { nome: "Colonnello Casiraghi", testo: "«Il maresciallo Mastroianni che dirige la Stazione lo conosco bene da molti anni. È un brav'uomo, ti sarà utile.»", sin: ["viola"], des: ["casiraghi"], parla: "des" },
      { nome: "Capitana Viola Ballarin", testo: "Un brav'uomo. Che cosa rispondi?", tempo: 15, sin: ["viola", "contrariata"], des: ["casiraghi"], parla: "sin", scelte: [
        { testo: "«Lo spero, colonnello. Ma non mi serve un brav'uomo.»", righe: [
          { nome: "Colonnello Casiraghi", regia: "Sa già che dovrà mediare.", testo: "«Il maresciallo conosce l'ambiente e capisce le persone, capitano.»", sin: ["viola", "contrariata"], des: ["casiraghi"], parla: "des" } ] },
        { testo: "«Meglio così: ci aprirà le porte del Circolo.»", righe: [
          { nome: "Colonnello Casiraghi", regia: "Annuisce, ma non si illude: conosce le voci sul carattere di Zweinstein.", testo: "«Il maresciallo conosce l'ambiente e capisce le persone, capitano.»", sin: ["viola", "ironica"], des: ["casiraghi"], parla: "des" } ] }
      ] },
      { nome: "Capitana Viola Ballarin", testo: "«E se non lo giudicassi utile, colonnello?»", sin: ["viola"], des: ["casiraghi"], parla: "sin" },
      { nome: "Colonnello Casiraghi", testo: "«Decidi tu dopo averci lavorato un po'. Tienimi aggiornato, per favore.»", sin: ["viola"], des: ["casiraghi"], parla: "des" }
    ] },
    uscita: { altrove: 1, luogo: "Fuori dal bar", righe: [
      { nome: "Capitana Viola Ballarin", regia: "Scatta in piedi e parla veloce al telefono.", testo: "«Prepara l'auto, Cossu. Arrivo.»", sin: ["viola"], des: ["cossu"], parla: "sin" },
      { nome: "Capitana Viola Ballarin", testo: "«Speriamo che i colleghi della Stazione non abbiano combinato guai. Ora avviso i nostri della Quinta sezione per il sopralluogo.»", sin: ["viola", "contrariata"], des: ["cossu"], parla: "sin" },
      { testo: "Un presidente scomparso, un circolo dove nessuno è senza macchia e un maresciallo in ferie. L'indagine comincia adesso.", sin: ["viola", "ironica"], des: ["auto"], parla: "des" }
    ] }
  },
  finale: { titolo: "Hai completato i quattro atti", gancio: "<strong>Mastroianni</strong> legge le persone, <strong>Ballarin</strong> legge le prove. Stanno per incontrarsi al Circolo Colonna, dove nessuno dice tutta la verità. Il resto ti aspetta nel romanzo.",
    punti: ["Viola non sopporta chi mente per darsi un tono", "Il cadavere «in realtà non c'è», ma il caso sì", "Lei e il maresciallo dovranno lavorare insieme"] },
  quandoAggiorna() { document.querySelectorAll("#s-stanza .chiamata").forEach(c => c.classList.toggle("sparito", prossimo() !== "chiamata")); }
};
function chiamataCossu() {
  return `<g class="chiamata dissolve sparito"><path d="M150 134 q0 -10 10 -10 h122 q10 0 10 10 v50 q0 10 -10 10 h-52 l-10 22 l-6 -22 h-54 q-10 0 -10 -10Z" fill="#fffaf0" stroke="${INK}" stroke-width="2.4"/>${busto("cossu", 154, 132, 50)}<g font-family="Arial,sans-serif" font-weight="800" text-anchor="middle"><text x="247" y="146" font-size="11" fill="#872518">Cossu</text><text x="247" y="163" font-size="10.5" fill="${INK}">Capitano,</text><text x="247" y="177" font-size="10.5" fill="${INK}">una chiamata!</text></g></g>`;
}
