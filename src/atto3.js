const pandina = (x, y, w) => `<svg x="${x}" y="${y}" width="${w}" height="${w * .62}" viewBox="0 0 200 124"><ellipse cx="100" cy="112" rx="92" ry="9" fill="#000" opacity=".3"/><g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M14 98 V66 Q16 56 30 54 L48 22 Q52 14 64 14 H138 Q150 14 156 24 L172 56 Q188 60 188 74 V98Z" fill="#7cc4c0"/><path d="M44 54 L58 28 H94 V54Z M102 54 V28 H138 L154 54Z" fill="#d9edf2"/><path d="M14 80 H188" stroke-width="3"/><circle cx="50" cy="98" r="17" fill="#23282e"/><circle cx="152" cy="98" r="17" fill="#23282e"/><circle cx="50" cy="98" r="7" fill="#c9ced2"/><circle cx="152" cy="98" r="7" fill="#c9ced2"/><path d="M174 64 h12 v10 h-12Z" fill="#fff0b8"/></g><path d="M104 62 h12" stroke="${INK}" stroke-width="4"/></svg>`;
OGGETTI.pandina = `<svg viewBox="0 0 200 190" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${pandina(0, 50, 200)}<rect x="58" y="72" width="26" height="18" transform="rotate(-8 70 80)" fill="#fff" stroke="${INK}" stroke-width="2"/><text x="71" y="85" text-anchor="middle" font-size="9" font-weight="800" transform="rotate(-8 70 80)" fill="#b53a2a" font-family="Arial,sans-serif">Multa</text></svg>`;
const telefono = (x, y, attivo) => `<g class="${attivo ? "vibra" : ""} telefono"><rect x="${x}" y="${y}" width="14" height="24" rx="3" fill="#14181f" stroke="#f2d283" stroke-width="1.5"/><rect x="${x + 2}" y="${y + 3}" width="10" height="17" fill="#8fd6f2"/></g>`;
const chiamata = (id, x, y, a, b) => `<g class="chiamata dissolve sparito"><path d="M${x} ${y + 10} q0 -10 10 -10 h118 q10 0 10 10 v48 q0 10 -10 10 h-84 l-14 18 l-2 -18 h-18 q-10 0 -10 -10Z" fill="#fffaf0" stroke="${INK}" stroke-width="2.4"/>${busto(id, x + 5, y + 8, 48)}<g font-family="Arial,sans-serif" font-weight="800" text-anchor="middle"><text x="${x + 95}" y="${y + 21}" font-size="11" fill="#872518">${a}</text><text x="${x + 95}" y="${y + 38}" font-size="10.5" fill="${INK}">${b[0]}</text><text x="${x + 95}" y="${y + 52}" font-size="10.5" fill="${INK}">${b[1]}</text></g></g>`;

const FINE_PRESIDE = [
  { nome: "Preside Presciutto", regia: "Si rivolge a Flavio, a braccia conserte e strafottente.", testo: "«Allora, Flavio. Questa è una scuola con dei valori morali importanti, se vuoi fare a botte iscriviti altrove.»", sin: ["flavio", "contrariata"], des: ["presciutto"], parla: "des" }
];
const ATTO = {
  n: 3, titolo: "Il Maresciallo in Ferie", sotto: "Venerdì 30 ottobre, ore 8. Presidenza del liceo", quando: "Venerdì 30 ottobre, ore 8",
  luogo: "L'ufficio del preside",
  intro: "Primo giorno di ferie per il maresciallo <strong>Massimo Mastroianni</strong>. Il preside <strong>Giulio Cesare Presciutto</strong>, «Prosciutto» per gli studenti, l'ha convocato: suo nipote <strong>Flavio</strong> ha fatto a botte. E il cellulare continua a vibrare.",
  punti: [
    { id: "preside", nome: "Il preside Presciutto", meta: "Ha qualcosa da dire su Flavio", x: 322, y: 124 },
    { id: "telefono", nome: "Il telefono che vibra", meta: "È l'appuntato Alighieri", x: 184, y: 228 },
    { id: "uscita", nome: "La Pandina di Patrizia", meta: "Addio ferie", x: 392, y: 150 }
  ],
  guida: r => ({ preside: "Il preside aspetta spiegazioni. Tocca il punto <strong>1</strong>.", telefono: "Alighieri insiste. Rispondi al telefono, punto <strong>2</strong>.", uscita: "L'Arma chiama. Esci e raggiungi l'auto, punto <strong>3</strong>." }[r]),
  blocco: id => fatti.has("preside") || id === "preside" ? (id === "uscita" && !fatti.has("telefono") ? ["Prima il telefono", "Alighieri non è uno che si arrende. Rispondi, poi potrai uscire."] : null)
    : id === "telefono" ? ["«Qui dentro il cellulare va spento»", "Il preside ti fulmina con lo sguardo. Meglio chiudere prima la faccenda di Flavio."] : ["Non si scappa", "Il preside non ha ancora finito. Anzi, non ha nemmeno cominciato."],
  scena: modo => `<svg class="scena" viewBox="0 0 440 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="L'ufficio del preside, con il crocefisso e la foto del calciatore alle spalle della scrivania">
    <defs>
      <linearGradient id="g3a" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e2cfa6"/><stop offset="1" stop-color="#b99a6c"/></linearGradient>
      <linearGradient id="g3b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86aecb"/><stop offset="1" stop-color="#f6dcb2"/></linearGradient>
      <linearGradient id="g3c" x1="0" y1="0" x2="1" y2=".5"><stop offset="0" stop-color="#fff3c9" stop-opacity=".62"/><stop offset="1" stop-color="#fff3c9" stop-opacity="0"/></linearGradient>
    </defs>
    <rect width="440" height="300" fill="url(#g3a)"/><rect y="150" width="440" height="66" fill="#74482c"/><path d="M0 150 H440" stroke="#4c2c18" stroke-width="4"/><g stroke="#4c2c18" stroke-width="1.6" opacity=".7">${Array.from({ length: 12 }, (_, i) => `<path d="M${18 + i * 38} 154 V214"/>`).join("")}</g>
    <path d="M0 214 H440 V300 H0Z" fill="#94683f"/><g stroke="#6c4727" stroke-width="1.5"><path d="M0 232 H440 M0 256 H440 M0 282 H440 M60 214 L20 300 M150 214 L132 300 M240 214 V300 M330 214 L352 300 M410 214 L440 284"/></g>
    <g stroke="${INK}" stroke-width="2"><rect x="14" y="22" width="92" height="112" fill="url(#g3b)"/><path d="M14 112 h14 v-22 h16 v10 h10 q0 -22 14 -24 q14 2 14 24 h10 v-14 h14 V134 H14Z" fill="#b9714e"/><path d="M68 76 v-9" /></g><path d="M20 22 V134 M60 22 V134 M14 76 H106" stroke="#f3e6c8" stroke-width="4"/><rect x="12" y="20" width="96" height="116" fill="none" stroke="#5a3722" stroke-width="6"/><path d="M4 138 H116" stroke="#5a3722" stroke-width="7"/>
    <g stroke="${INK}" stroke-width="1.6"><rect x="122" y="76" width="66" height="116" fill="#5a3722"/>${[82, 120, 158].map((y, r) => [0, 1, 2, 3, 4].map(i => `<rect x="${126 + i * 12}" y="${y}" width="11" height="30" fill="${["#8b2635", "#c99738", "#38597a", "#4f7a63", "#d8cdb4"][(i + r * 2) % 5]}"/><path d="M${129 + i * 12} ${y + 8} h5" stroke="#fff" stroke-width="2.4"/>`).join("")).join("")}</g>
    <g stroke="${INK}" stroke-width="1.6"><path d="M264 8 h8 v12 h12 v7 h-12 v21 h-8 v-21 h-12 v-7 h12Z" fill="#6b4022"/>
      <rect x="202" y="54" width="34" height="42" fill="#c99738"/><rect x="206" y="58" width="26" height="34" fill="#8f2b2b"/><path d="M208 92 q1 -14 11 -14 t11 14Z" fill="#fff"/><circle cx="219" cy="71" r="6.5" fill="#ecc3a0"/><path d="M213 68 q6 -8 12 0Z" fill="#fff"/>
      <rect x="300" y="54" width="34" height="42" fill="#c99738"/><rect x="304" y="58" width="26" height="34" fill="#48667d"/><path d="M306 92 q1 -14 11 -14 t11 14Z" fill="#26303d"/><circle cx="317" cy="71" r="6.5" fill="#ecc3a0"/><path d="M311 70 q0 -8 6 -8 t6 8 q-6 -5 -12 0Z" fill="#c8ccd0"/>
      <rect x="241" y="51" width="54" height="50" fill="#c99738"/><rect x="246" y="56" width="44" height="40" fill="#5c8b4f"/><path d="M254 76 L249 60 L254 58 L261 73 H275 L282 58 L287 60 L282 76 L279 96 H257Z" fill="#fff"/><path d="M261 73 V96 M268 73 V96 M275 73 V96" stroke-width="3.6"/><circle cx="268" cy="66" r="6.5" fill="#ecc3a0"/><path d="M262 65 q0 -8 6 -8 t6 8 q-6 -5 -12 0Z" fill="#3a281d"/><path d="M265 69 q3 3 6 0" fill="none"/></g>
    <g stroke="${INK}" stroke-width="3"><rect x="350" y="42" width="84" height="184" fill="#a9cbd6"/><path d="M350 150 H434 V226 H350Z" fill="#9a9a94"/><path d="M350 106 h22 v-30 h26 v20 h36 V152 H350Z" fill="#c98a64"/></g>${pandina(352, 164, 82)}<rect x="350" y="42" width="84" height="184" fill="none" stroke="#5a3722" stroke-width="8"/><path d="M350 42 L334 34 V240 L350 226Z" fill="#84532f" stroke="${INK}" stroke-width="2"/><circle cx="339" cy="140" r="3" fill="#f2d283"/>
    <path d="M106 30 L330 190 L250 300 L20 134Z" fill="url(#g3c)" opacity=".45"/>
    <path d="M226 128 Q268 98 310 128 V204 H226Z" fill="#6b2a2a" stroke="${INK}" stroke-width="2"/>
    <g class="respiro">${busto("presciutto", 230, 112, 78, "contrariata")}</g>
    <path d="M196 196 H346 V268 H196Z" fill="#6b4022" stroke="${INK}" stroke-width="2"/><path d="M208 208 H262 V258 H208Z M280 208 H334 V258 H280Z" fill="#7d4e2c" stroke="#4c2c18" stroke-width="2"/><path d="M188 186 H354 V199 H188Z" fill="#a56d40" stroke="${INK}" stroke-width="2"/>
    <g stroke="${INK}" stroke-width="1.6"><path d="M316 186 v-20 q0 -8 8 -8" fill="none" stroke="#c99738" stroke-width="3.4"/><path d="M314 164 q0 -13 15 -13 t15 13Z" fill="#2f6b43"/><path d="M308 186 h18" stroke-width="4"/><path d="M204 186 v-6 h34 v6Z" fill="#f7f0de"/><path d="M206 180 v-5 h30 v5Z" fill="#8b2635"/></g>
    <g class="respiro b">${busto("flavio", 6, 164, 84, "contrariata")}</g><g class="respiro">${busto("mastroianni", 64, 138, 104)}</g>
    <path d="M0 250 Q80 236 176 252 V300 H0Z" fill="#4d2e1b" stroke="${INK}" stroke-width="2"/><path d="M10 262 Q80 250 164 262" stroke="#8a5a36" stroke-width="3" fill="none"/>
    ${telefono(139, 234, modo !== "fondo")}${modo === "stanza" ? chiamata("alighieri", 124, 104, "Alighieri", ["C'è un morto,", "maresciallo!"]) : ""}
  </svg>`,
  scene: {
    preside: { luogo: "Ufficio di presidenza, ore 8", righe: [
      { nome: "Preside Presciutto", regia: "Senza voltarsi alza il braccio e punta l'indice alle proprie spalle.", testo: "«Guardi, se Flavio non lo espello è solo per questo.»", sin: ["mastroianni"], des: ["presciutto"], parla: "des" },
      { nome: "Flavio", regia: "Scatta in piedi.", testo: "«Quel pallone gonfiato!»", sin: ["flavio", "grida"], des: ["presciutto"], parla: "sin" },
      { nome: "Preside Presciutto", regia: "Le vene del collo si ingrossano: alla parete c'è il crocefisso.", testo: "«Blasfemia! Bestemmia! Tu...»", sin: ["flavio", "contrariata"], des: ["presciutto", "paonazzo"], parla: "des" },
      { nome: "Maresciallo Mastroianni", testo: "«Signor preside, Flavio non intendeva offendere il Signore Gesù. Vede, il suo dito non indicava il crocefisso, ma la foto sotto. E Flavio è della Roma.»", sin: ["mastroianni", "preoccupata"], des: ["presciutto"], parla: "sin" },
      { nome: "Preside Presciutto", regia: "Tra il papa e il presidente della Repubblica c'è il suo eroe: Alex Del Piero, che esulta dopo un gol alla Roma.", testo: "«Come osi insultare...»", sin: ["mastroianni", "preoccupata"], des: ["presciutto", "pallido"], parla: "des" },
      { nome: "Maresciallo Mastroianni", regia: "Altro che blasfemia: è molto peggio. Come ne esci?", testo: "Qui ci vuole diplomazia.", tempo: 20, sin: ["mastroianni", "preoccupata"], des: ["presciutto", "pallido"], parla: "sin", scelte: [
        { testo: "Allargare le braccia: «Che ci posso fare, signor preside…»", righe: [
          { nome: "Maresciallo Mastroianni", regia: "Allarga le braccia e scuote la testa.", testo: "«Preferivo un nipote ladro a un nipote romanista. Proprio a me doveva capitare, che sono juventino nel sangue.»", sin: ["mastroianni", "preoccupata"], des: ["presciutto"], parla: "sin" },
          { nome: "Preside Presciutto", regia: "È abbonato a «Cuore bianconero»: si rimette seduto, conquistato.", testo: "«Certo, è una vera disgrazia. Adesso pure il papa americano tifa Roma, cose da pazzi.»", sin: ["mastroianni", "ironica"], des: ["presciutto", "sorriso"], parla: "des" } ] },
        { testo: "Fare il severo: mettere Flavio sull'attenti", righe: [
          { nome: "Maresciallo Mastroianni", regia: "Petto in fuori, voce da caserma.", testo: "«Flavio, in piedi! In questa stanza si rispettano le istituzioni. Tutte. Anche quelle con il numero dieci.»", sin: ["mastroianni", "contrariata"], des: ["presciutto"], parla: "sin" },
          { nome: "Preside Presciutto", regia: "Si compiace di tanta disciplina.", testo: "«Finalmente un po' d'ordine! Per stavolta passi. Certo che lei, vestito così, tutto sembra tranne un carabiniere.»", sin: ["mastroianni", "ironica"], des: ["presciutto", "sorriso"], parla: "des" } ] },
        { testo: "Buttarla sui salumi", righe: [
          { nome: "Maresciallo Mastroianni", testo: "«Signor preside, sul calcio non ci metteremo mai d'accordo. Sui salumi del Lazio, invece, qui dentro siamo tra intenditori.»", sin: ["mastroianni", "ironica"], des: ["presciutto"], parla: "sin" },
          { nome: "Preside Presciutto", regia: "Strabuzza gli occhi: conosce benissimo il suo soprannome. Poi sospira.", testo: "«Lei ha un bel coraggio, maresciallo. Va bene, per questa volta lasciamo perdere.»", sin: ["mastroianni", "sorriso"], des: ["presciutto", "ironica"], parla: "des" } ] }
      ] },
      ...FINE_PRESIDE,
      { nome: "Flavio", luogo: "Corridoio del liceo", regia: "Una volta fuori, gli rivolge un sorrisetto di scherno.", testo: "«Bravo! Vi insegnano bene a raccontare fregnacce a voi carabinieri!»", sin: ["mastroianni", "preoccupata"], des: ["flavio", "ironica"], parla: "des" }
    ] },
    telefono: { altrove: 1, luogo: "Fuori dal liceo, ore 8:10", righe: [
      { nome: "Maresciallo Mastroianni", testo: "«Alighieri, lo sai che io sarei in ferie...»", sin: ["mastroianni", "contrariata"], des: ["alighieri"], parla: "sin" },
      { nome: "Appuntato Alighieri", regia: "Toscano, polemico, lingua sciolta.", testo: "«È che c'è un morto, maresciallo. Forse ammazzato. Zona nostra, sfiga.»", sin: ["mastroianni"], des: ["alighieri", "ironica"], parla: "des" },
      { nome: "Maresciallo Mastroianni", testo: "Barbiere, bar di Nando, tressette: il programma era questo.", tempo: 15, sin: ["mastroianni", "preoccupata"], des: ["alighieri"], parla: "sin", scelte: [
        { testo: "«Ammazzato come, Alighieri?»", righe: [
          { nome: "Appuntato Alighieri", testo: "«Come s'ammazzano i fantasmi?»", sin: ["mastroianni", "preoccupata"], des: ["alighieri", "ironica"], parla: "des" } ] },
        { testo: "Difendere le ferie fino all'ultimo", righe: [
          { nome: "Maresciallo Mastroianni", testo: "«Ho tre giorni di ferie arretrate, Alighieri. Arretrate e meritate.»", sin: ["mastroianni", "contrariata"], des: ["alighieri"], parla: "sin" },
          { testo: "Dall'altra parte, silenzio. Ferie o non ferie, l'Arma chiama e si risponde. Sempre.", sin: ["mastroianni", "preoccupata"], des: ["alighieri", "ironica"], parla: "sin" } ] }
      ] },
      { nome: "Maresciallo Mastroianni", testo: "«Va bene, vengo subito.»", sin: ["mastroianni"], des: ["alighieri"], parla: "sin" },
      { nome: "Appuntato Alighieri", testo: "«Faccia pure con comodo. Tanto il morto se n'è andato.»", sin: ["mastroianni", "preoccupata"], des: ["alighieri", "ironica"], parla: "des" },
      { nome: "Maresciallo Mastroianni", regia: "Il posto è il Circolo Colonna. Brutto affare.", testo: "«E chi sarebbe il morto presunto?»", sin: ["mastroianni"], des: ["alighieri"], parla: "sin" },
      { nome: "Appuntato Alighieri", testo: "«Il presidente. Un certo Franco Urbino.»", sin: ["mastroianni", "preoccupata"], des: ["alighieri"], parla: "des" }
    ] },
    uscita: { altrove: 1, luogo: "Il bar di Nando", righe: [
      { nome: "Nando, il barista", regia: "Posa il solito caffè ristretto e indica il maglione a collo alto.", testo: "«Ti hanno cacciato dall'Arma, finalmente!»", sin: ["mastroianni"], des: ["nando", "sorriso"], parla: "des" },
      { nome: "Maresciallo Mastroianni", testo: "«Sono in ferie. Anzi, sarei in ferie.»", sin: ["mastroianni", "ironica"], des: ["nando"], parla: "sin" },
      { luogo: "Nella Pandina di Patrizia", testo: "Pizza bianca e mortazza nel sacchetto, multa sul parabrezza. Mastroianni entra a stento nella Pandina elettrica della sorella, spinge il pedale e non si sente nulla. Direzione Circolo Colonna.", sin: ["mastroianni", "preoccupata"], des: ["pandina"], parla: "des" }
    ] }
  },
  finale: { titolo: "Ferie finite", gancio: "Mentre Mastroianni si infila nel traffico, dall'altra parte di Roma squilla un altro telefono. È quello della <strong>capitana Viola Ballarin</strong>.",
    punti: ["Mastroianni sa leggere le persone, e ammansirle", "Il «morto che se n'è andato» è Franco Urbino", "Alighieri ha già avvisato il Nucleo operativo"] },
  quandoAggiorna() { document.querySelectorAll("#s-stanza .chiamata").forEach(c => c.classList.toggle("sparito", prossimo() !== "telefono")); }
};
