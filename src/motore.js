/* Motore comune: ogni atto definisce l'oggetto ATTO (vedi atto1.js ... atto4.js). */
const LIBRO = "http://www.marsilioeditori.it/libri/scheda-libro/2979502/mistero-al-circolo-colonna";
const $ = id => document.getElementById(id);

/* Avanzamento salvato sul dispositivo; se la memoria non è disponibile si gioca lo stesso. */
const Memoria = {
  leggi() { try { return JSON.parse(localStorage.getItem("circolo-colonna")) || {}; } catch (e) { return {}; } },
  scrivi(o) { try { localStorage.setItem("circolo-colonna", JSON.stringify(o)); } catch (e) {} }
};
const IDS = ATTO.punti.map(p => p.id);
const fatti = new Set(((Memoria.leggi().atti || {})[ATTO.n] || []).filter(x => IDS.includes(x)));
function salva(finito) {
  const m = Memoria.leggi();
  m.atti = m.atti || {}; m.atti[ATTO.n] = [...fatti];
  if (finito) m.finiti = [...new Set([...(m.finiti || []), ATTO.n])];
  Memoria.scrivi(m);
}
const completo = () => fatti.size === IDS.length;
const prossimo = () => IDS.find(i => !fatti.has(i));

/* Ogni copia della scena usa identificativi propri, altrimenti gli sfumati spariscono */
const scenaUnica = modo => ATTO.scena(modo).replace(/\b(g\d[a-e])\b/g, "$1-" + modo);

function costruisci() {
  document.title = `Atto ${ATTO.n}: ${ATTO.titolo} – Mistero al Circolo Colonna`;
  const prec = ATTO.n - 1, succ = ATTO.n + 1;
  $("telaio").innerHTML = `
  <header class="testata">
    <button class="nav" id="indietro">‹ Indietro</button>
    <div class="titolo">Atto ${ATTO.n} di 4<small>${ATTO.quando}</small></div>
    <a class="nav" href="index.html">☰ Menu</a>
  </header>
  <div class="avanzamento"><div id="barra"></div></div>

  <section class="schermata" id="s-copertina">
    <div class="palco">${scenaUnica("eroe")}</div>
    <div><h1 class="serif">${ATTO.titolo}</h1><div class="sotto">${ATTO.sotto}</div></div>
    <p>${ATTO.intro}</p>
    <div class="spinta">
      <button class="btn btn-1" id="inizia"></button>
      <p class="nota centro">Dal romanzo di Fabrizio e Roberto Costantini, Marsilio Editori</p>
    </div>
  </section>

  <section class="schermata" id="s-stanza">
    <div><h2 class="serif">${ATTO.luogo}</h2><p class="nota" id="guida" aria-live="polite"></p></div>
    <div class="palco">${scenaUnica("stanza")}${ATTO.punti.map(p => `<button class="punto" id="p-${p.id}" aria-label="${p.nome}"><span></span><b></b></button>`).join("")}</div>
    <div class="elenco">${ATTO.punti.map(p => `<button class="scheda" id="c-${p.id}"><i></i><div><strong>${p.nome}</strong><small>${p.meta}</small></div><em></em></button>`).join("")}</div>
    <div class="spinta"><button class="btn btn-2" id="prosegui">${ATTO.quiz ? "Vai alla domanda finale" : "Concludi l'atto"} ›</button></div>
  </section>

  ${ATTO.quiz ? `<section class="schermata" id="s-quiz">
    <h2 class="serif">${ATTO.quiz.domanda}</h2>
    <div class="scelte">${ATTO.quiz.opzioni.map((o, i) => `<button class="scelta" data-i="${i}">${o.testo}</button>`).join("")}</div>
    <div class="pensiero" id="esito" aria-live="polite" hidden></div>
    <div class="spinta"><button class="btn btn-1" id="alFinale" hidden>Scopri come continua ›</button></div>
  </section>` : ""}

  <section class="schermata" id="s-finale">
    <h2 class="serif">${ATTO.finale.titolo}</h2>
    <div class="gancio">${ATTO.finale.gancio}</div>
    <div class="riquadro"><strong>Che cosa hai scoperto</strong><ul>${ATTO.finale.punti.map(x => `<li>${x}</li>`).join("")}</ul></div>
    <div class="spinta">
      ${succ <= 4 ? `<a class="btn btn-1" href="atto${succ}.html">Vai all'Atto ${succ} ›</a>` : ""}
      <a class="libro" href="${LIBRO}" target="_blank" rel="noopener"><img src="{{COPERTINA}}" alt="Copertina del romanzo" /><div><strong>Mistero al Circolo Colonna</strong><small>Fabrizio e Roberto Costantini, Marsilio. In libreria e in ebook.</small><u>Scopri il romanzo</u></div></a>
      <div class="riga"><button class="btn btn-vuoto" id="rigioca">↺ Rigioca</button><a class="btn btn-vuoto" href="index.html">☰ Tutti gli atti</a></div>
    </div>
  </section>

  <div class="dialogo" id="dialogo" role="dialog" aria-modal="true" aria-label="Dialogo">
    <div class="fondo" id="fondo"></div><div class="luogo" id="dLuogo"></div>
    <div class="ritratti"><div id="dSin"></div><div id="dDes"></div></div>
    <div class="fumetto" id="fumetto">
      <span class="nome" id="dNome"></span><div class="regia" id="dRegia"></div><div class="battuta" id="dTesto" aria-live="polite"></div>
      <div class="tempo" id="dTempo" hidden><span>Decidi al volo</span><div><div></div></div></div>
      <div class="scelte" id="dScelte"></div><div class="pensiero" id="dPensiero" aria-live="polite" hidden></div>
      <div class="comandi"><button class="ind" id="dInd">‹ Indietro</button><span id="dPasso"></span><button class="ava" id="dAva"></button></div>
    </div>
  </div>
  <div class="avviso" id="avviso" role="dialog" aria-modal="true"><div><h2 class="serif" id="aTitolo"></h2><p id="aTesto"></p><button class="btn btn-2" id="aChiudi">Ho capito</button></div></div>`;
  $("fondo").innerHTML = scenaUnica("fondo");
}

/* --- Schermate e navigazione --- */
let schermata = "copertina";
function mostra(s) {
  schermata = s;
  document.querySelectorAll(".schermata").forEach(x => x.classList.toggle("attiva", x.id === "s-" + s));
  $("s-" + s).scrollTop = 0;
  $("inizia").textContent = completo() ? "Rivedi le scene ›" : fatti.size ? "Riprendi l'indagine ›" : "Inizia l'indagine ›";
  if (s === "finale") salva(true);
  aggiorna();
}
function indietro() {
  if ($("avviso").classList.contains("aperto")) return chiudiAvviso();
  if ($("dialogo").classList.contains("aperto")) return battutaPrecedente();
  if (schermata === "finale") return mostra(ATTO.quiz ? "quiz" : "stanza");
  if (schermata === "quiz") return mostra("stanza");
  if (schermata === "stanza") return mostra("copertina");
  location.href = ATTO.n > 1 ? `atto${ATTO.n - 1}.html` : "index.html";
}
function concludi() { mostra(ATTO.quiz ? "quiz" : "finale"); }

function aggiorna() {
  const rec = ATTO.attivo ? ATTO.attivo() : prossimo();
  ATTO.punti.forEach((p, i) => {
    const f = fatti.has(p.id), ora = p.id === rec && (!f || ATTO.attivo), chiuso = !f && !ora && !ATTO.attivo;
    [$("p-" + p.id), $("c-" + p.id)].forEach(e => { e.classList.toggle("fatto", f); e.classList.toggle("adesso", ora && !f); e.classList.toggle("chiuso", chiuso); });
    const pos = ATTO.posizione ? ATTO.posizione(p) : p;
    Object.assign($("p-" + p.id).style, { left: pos.x / 4.4 + "%", top: pos.y / 3 + "%", opacity: pos.via ? 0 : 1, pointerEvents: pos.via ? "none" : "auto" });
    $("p-" + p.id).tabIndex = pos.via ? -1 : 0;
    $("p-" + p.id).querySelector("b").textContent = $("c-" + p.id).querySelector("i").textContent = f ? "✓" : i + 1;
    $("p-" + p.id).querySelector("span").textContent = f && !(ATTO.attivo && ora) ? "" : ora ? (ATTO.etichetta || "Vai qui") : ATTO.attivo ? "…" : "";
    $("c-" + p.id).querySelector("em").textContent = f ? "Fatto" : ora ? (ATTO.etichetta || "Vai qui") : ATTO.attivo ? "Origlia" : "Più tardi";
  });
  $("barra").style.width = fatti.size / IDS.length * 100 + "%";
  $("guida").innerHTML = completo() ? "Hai scoperto tutto. Puoi rivedere le scene o proseguire." : ATTO.guida(rec);
  $("prosegui").hidden = !completo();
  if (ATTO.quandoAggiorna) ATTO.quandoAggiorna();
}
function apriAvviso(t, x) { $("aTitolo").textContent = t; $("aTesto").textContent = x; $("avviso").classList.add("aperto"); $("aChiudi").focus(); }
function chiudiAvviso() { $("avviso").classList.remove("aperto"); }

function tocca(id) {
  if (!fatti.has(id)) { const a = ATTO.blocco(id); if (a) return apriAvviso(...a); }
  if (ATTO.primaDi) ATTO.primaDi(id);
  apriDialogo(id);
}

/* --- Dialoghi: la cronologia permette di tornare indietro anche dopo un bivio --- */
let scenaId, righe, passo, storia, orologio;
function apriDialogo(id) {
  scenaId = id; righe = ATTO.scene[id].righe; passo = 0; storia = [];
  $("dialogo").classList.add("aperto"); disegnaBattuta(); $("dAva").focus({ preventScroll: true });
}
function chiudiDialogo() { clearInterval(orologio); $("dialogo").classList.remove("aperto"); aggiorna(); }
function vai(nuove, p) { storia.push([righe, passo]); righe = nuove; passo = p; disegnaBattuta(); }
function battutaPrecedente() { if (!storia.length) return chiudiDialogo(); [righe, passo] = storia.pop(); disegnaBattuta(); }
function battutaSuccessiva() {
  if (passo < righe.length - 1) return vai(righe, passo + 1);
  const eraCompleto = completo();
  fatti.add(scenaId); salva(); chiudiDialogo();
  if (completo() && !eraCompleto) setTimeout(concludi, 350);
}
function scegli(o, bottone) {
  clearInterval(orologio); $("dTempo").hidden = true;
  if (o.pensiero) { bottone.classList.add("no"); $("dPensiero").hidden = false; $("dPensiero").textContent = o.pensiero; $("fumetto").scrollTop = 9999; return; }
  vai([...righe.slice(0, passo + 1), ...o.righe, ...righe.slice(passo + 1)], passo + 1);
}
function volto(el, x, parla) {
  const [id, vis] = x || [];
  el.innerHTML = id ? ritratto(id, vis) : "";
  el.className = (parla ? "parla " : "") + (vis === "paonazzo" || vis === "pallido" ? "trema" : "");
}
function disegnaBattuta() {
  clearInterval(orologio);
  const r = righe[passo], ultima = passo === righe.length - 1;
  $("dLuogo").textContent = r.luogo || ATTO.scene[scenaId].luogo;
  /* Se la battuta si svolge altrove, lo sfondo della stanza non si vede */
  $("fondo").hidden = !!(ATTO.scene[scenaId].altrove || r.luogo);
  volto($("dSin"), r.sin, r.parla === "sin"); volto($("dDes"), r.des, r.parla === "des");
  $("dNome").textContent = r.nome || "Intanto…"; $("dNome").classList.toggle("narra", !r.nome);
  $("dRegia").textContent = r.regia || ""; $("dRegia").hidden = !r.regia;
  $("dTesto").textContent = r.testo;
  $("dPensiero").hidden = true; $("dTempo").hidden = true; $("dScelte").innerHTML = "";
  $("dInd").textContent = storia.length ? "‹ Indietro" : "‹ Esci";
  /* Prima di un bivio il totale non è ancora noto: il contatore resta nascosto */
  $("dPasso").textContent = r.scelte ? "" : righe.slice(passo).some(x => x.scelte) ? "" : `${passo + 1} di ${righe.length}`;
  $("dAva").textContent = ultima ? "Fine scena ✓" : "Avanti ›"; $("dAva").style.visibility = r.scelte ? "hidden" : "";
  if (r.scelte) {
    r.scelte.forEach(o => { const b = document.createElement("button"); b.className = "scelta"; b.textContent = o.testo; b.onclick = () => scegli(o, b); $("dScelte").append(b); });
    if (r.tempo) {
      /* Il tempo dà ritmo ma non sceglie mai al posto del giocatore */
      const t0 = Date.now(), barra = $("dTempo").querySelector("div div"), scritta = $("dTempo").querySelector("span");
      $("dTempo").hidden = false; scritta.textContent = "Decidi al volo"; barra.style.width = "100%";
      orologio = setInterval(() => { const q = 1 - (Date.now() - t0) / (r.tempo * 1000); barra.style.width = Math.max(0, q * 100) + "%"; if (q <= 0) { clearInterval(orologio); scritta.textContent = "Tempo scaduto, ma scegli pure con calma"; } }, 100);
    }
  }
  $("fumetto").scrollTop = 0;
}

function rigioca() {
  fatti.clear(); salva();
  document.querySelectorAll("#s-quiz .scelta").forEach(b => b.classList.remove("si", "no"));
  if (ATTO.quiz) { $("esito").hidden = true; $("alFinale").hidden = true; }
  mostra("stanza");
}

costruisci();
$("indietro").onclick = indietro; $("inizia").onclick = () => mostra("stanza"); $("prosegui").onclick = concludi;
$("rigioca").onclick = rigioca; $("aChiudi").onclick = chiudiAvviso; $("dInd").onclick = battutaPrecedente; $("dAva").onclick = battutaSuccessiva;
IDS.forEach(i => { $("p-" + i).onclick = $("c-" + i).onclick = () => tocca(i); });
if (ATTO.quiz) document.querySelectorAll("#s-quiz .scelta").forEach(b => b.onclick = () => {
  const o = ATTO.quiz.opzioni[b.dataset.i];
  document.querySelectorAll("#s-quiz .scelta").forEach(x => x.classList.remove("si", "no"));
  b.classList.add(o.riprova ? "no" : "si"); $("esito").hidden = false; $("esito").textContent = o.risposta;
  if (!o.riprova) $("alFinale").hidden = false;
});
if (ATTO.quiz) $("alFinale").onclick = () => mostra("finale");
document.addEventListener("keydown", e => { if (e.key === "Escape") indietro(); });
mostra("copertina");
if (ATTO.avvio) ATTO.avvio();
