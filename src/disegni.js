/* Ritratti vettoriali dei personaggi. Luce da sinistra, contorno a inchiostro. */
const INK = "#1d2430";
let idDisegno = 0;

const BOCCHE = {
  neutra: `<path d="M86 131 Q100 134 114 130"/>`,
  sorriso: `<path d="M83 128 Q100 142 117 127"/><path d="M81 126 l3 3 M119 125 l-3 3" stroke-width="1.6"/>`,
  ironica: `<path d="M86 132 Q102 136 117 125"/><path d="M118 122 q2 3 0 6" stroke-width="1.6"/>`,
  contrariata: `<path d="M85 134 Q100 126 115 134"/>`,
  grida: `<path d="M84 128 Q100 121 116 128 Q114 145 100 145 Q86 145 84 128Z" fill="#6d1a1a"/><path d="M88 128 Q100 123 112 128 L111 131 Q100 128 89 131Z" fill="#fff" stroke="none"/>`
};
/* rotazione delle sopracciglia per espressione */
const CIGLIA = { neutra: 0, sorriso: -4, ironica: 3, contrariata: 11, grida: 15, preoccupata: -12 };

const P = {
  urbino: {
    pelle: "#e9bd95", capelli: "#8b9196", ciglia: "#62686d", eta: 2, barba: .5,
    ciuffo: `<path d="M60 82 C54 44 82 26 112 32 C138 34 146 56 140 84 C137 72 133 66 126 62 C108 66 84 62 74 54 C70 62 64 70 60 82Z"/>`,
    ciocche: `<path d="M74 54 C90 42 112 40 130 52 M70 60 C78 44 100 34 122 40 M126 62 C132 60 136 66 138 72"/>`,
    abito: "giacca", colore: "#1f3a63", camicia: "#f7f4ec",
    extra: `<path d="M112 133 L142 139 L141 145 L111 138Z" fill="#6b3f22" stroke="${INK}" stroke-width="1.6"/><path d="M137 138 L142 139 L141 145 L136 144Z" fill="#e8662c"/><path d="M144 136 C152 126 142 120 150 108 C156 100 148 94 153 84" fill="none" stroke="#fff" stroke-width="3" opacity=".45" stroke-linecap="round"/>`
  },
  catia: {
    donna: 1, pelle: "#f0c9a8", capelli: "#6b4029", ciglia: "#4b2c1d", eta: 1, labbra: "#a83a3c",
    dietro: `<path d="M52 96 C44 40 76 22 102 24 C134 22 158 46 149 100 C150 128 146 146 134 152 L66 152 C52 146 50 126 52 96Z"/>`,
    ciuffo: `<path d="M59 98 C54 62 70 40 96 38 C130 34 146 58 141 98 C138 82 130 66 112 54 C98 70 72 74 59 98Z"/>`,
    ciocche: `<path d="M112 54 C92 60 74 64 64 84 M116 46 C132 52 140 68 142 84 M54 104 C52 124 56 138 66 148 M146 104 C148 124 144 138 136 148"/>`,
    abito: "giacca", colore: "#7b3355", camicia: "#f4e9dc",
    extra: `<g fill="#fbf6ea" stroke="#b9a98c" stroke-width=".8"><circle cx="80" cy="170" r="3.6"/><circle cx="88" cy="174" r="3.8"/><circle cx="97" cy="176" r="4"/><circle cx="106" cy="175" r="3.8"/><circle cx="114" cy="172" r="3.6"/></g><circle cx="61" cy="112" r="3" fill="#fbf6ea" stroke="#b9a98c"/><circle cx="139" cy="112" r="3" fill="#fbf6ea" stroke="#b9a98c"/>`
  },
  stile: {
    pelle: "#eac6a4", capelli: "#4a3a30", ciglia: "#4a3a30", eta: 2, magro: 1,
    ciuffo: `<path d="M61 86 C56 48 82 34 104 36 C132 36 145 56 139 86 C137 76 135 68 130 60 C116 52 88 50 72 60 C66 68 63 76 61 86Z"/>`,
    ciocche: `<path d="M72 60 C88 46 114 44 130 58 M76 52 C92 42 114 40 126 50 M66 70 C70 58 80 48 92 44"/>`,
    occhiali: "tondi", abito: "cravatta", colore: "#27405f", camicia: "#bcd6ea", cravatta: "#1a2740",
    extra: `<path d="M112 133 C124 136 130 142 134 150" fill="none" stroke="#2b1a12" stroke-width="4" stroke-linecap="round"/><path d="M127 146 L146 146 L143 163 Q136 167 130 163Z" fill="#6b3a20" stroke="${INK}" stroke-width="2"/>`
  },
  casini: {
    pelle: "#ecc5a2", capelli: "#6a5038", ciglia: "#5a432f", eta: 1, preoccupato: 1,
    ciuffo: `<path d="M61 100 C57 88 58 78 62 70 C66 78 66 88 65 98Z"/><path d="M139 100 C143 88 142 78 138 70 C134 78 134 88 135 98Z"/>`,
    lucido: 1,
    pizzetto: `<path d="M84 126 Q100 118 116 126 L114 130 Q100 124 86 130Z M89 139 Q100 136 111 139 Q110 154 100 156 Q90 154 89 139Z"/>`,
    abito: "giacca", colore: "#5b6470", camicia: "#f1ead9"
  },
  dino: {
    pelle: "#d9a679", capelli: "#a7abad", ciglia: "#85898b", eta: 3, mascella: 1,
    ciuffo: `<path d="M60 78 L62 48 L70 42 L74 34 L82 36 L90 29 L98 33 L107 28 L113 34 L122 33 L127 41 L136 46 L140 78 C136 66 132 62 124 60 C108 56 90 56 76 60 C68 62 64 68 60 78Z"/>`,
    ciocche: `<path d="M76 56 L78 42 M88 54 L90 38 M100 53 L101 38 M112 54 L113 40 M124 56 L124 44"/>`,
    abito: "tuta", colore: "#1d5a4a", riga: "#f2d283"
  },
  sergio: {
    pelle: "#e6b48c", capelli: "#33241b", ciglia: "#2d2019", eta: 0, grasso: 1, barba: .28,
    ciuffo: `<path d="M56 86 C48 44 82 28 104 31 C136 30 152 56 144 86 C142 74 138 66 130 58 C118 64 104 58 98 54 C88 62 72 60 66 64 C60 70 58 78 56 86Z"/>`,
    ciocche: `<path d="M70 56 C80 42 98 38 112 44 M98 54 C110 48 124 50 132 58"/>`,
    abito: "polo", colore: "#2c7a4f"
  },
  fiorello: {
    pelle: "#d9a274", capelli: "#4a3323", ciglia: "#3a281b", eta: 2,
    ciuffo: `<path d="M60 98 C56 84 58 74 62 66 L68 70 C66 80 66 90 65 98Z"/><path d="M140 98 C144 84 142 74 138 66 L132 70 C134 80 134 90 135 98Z"/>`,
    baffi: `<path d="M80 129 C84 119 94 118 100 122 C106 118 116 119 120 129 C112 131 106 128 100 128 C94 128 88 131 80 129Z"/>`,
    abito: "tuta", colore: "#3f6b45", riga: "#e2c04a",
    sopra: `<path d="M57 72 C52 30 82 20 102 21 C132 20 150 38 143 72 C116 62 84 62 57 72Z" fill="#2f6b43" stroke="${INK}" stroke-width="2.6"/><path d="M118 22 C142 28 150 46 143 72 L130 67 C134 50 130 34 118 22Z" fill="#000" opacity=".2"/><path d="M56 72 C84 58 118 58 145 72 C140 82 130 78 100 77 C72 77 60 82 56 72Z" fill="#23533a" stroke="${INK}" stroke-width="2.4"/><circle cx="100" cy="21" r="3.4" fill="#23533a" stroke="${INK}" stroke-width="1.6"/><circle cx="100" cy="46" r="9" fill="#f2d283" stroke="${INK}" stroke-width="1.6"/><text x="100" y="50" text-anchor="middle" font-size="10" font-weight="900" font-family="Georgia,serif" fill="#23533a">C</text>`
  },
  jessica: {
    donna: 1, pelle: "#f1cfb0", capelli: "#5b3a26", ciglia: "#4a2d1c", labbra: "#c0625a", eta: 0,
    dietro: `<path d="M56 92 C50 50 74 30 100 30 C128 30 150 50 144 92 C146 112 142 124 136 130 L64 130 C56 122 54 108 56 92Z"/>`,
    ciuffo: `<path d="M60 94 C58 74 66 60 80 58 C96 62 120 58 134 66 C140 74 142 84 140 94 C134 82 126 76 112 74 C94 76 72 74 60 94Z"/>`,
    ciocche: `<path d="M80 66 C96 70 116 66 132 74"/>`,
    abito: "camice", colore: "#7fae9b",
    sopra: `<path d="M57 72 C56 34 80 24 101 24 C126 24 146 38 143 72 C130 58 118 55 100 55 C82 55 68 60 57 72Z" fill="#fbf8f0" stroke="${INK}" stroke-width="2.4"/><path d="M116 26 C138 32 146 50 143 72 C138 66 134 62 128 60 C130 48 126 34 116 26Z" fill="#8b9aa6" opacity=".35"/><path d="M66 60 C78 50 120 48 134 60" fill="none" stroke="#b9c3ca" stroke-width="1.8"/>`
  },
  mastroianni: {
    pelle: "#e3b189", capelli: "#4b3a30", ciglia: "#33261f", eta: 1, barba: .3, mascella: 1,
    ciuffo: `<path d="M61 92 C54 82 52 66 58 56 C56 44 68 34 78 36 C84 24 102 22 110 29 C124 24 138 34 139 46 C150 54 148 76 139 92 C138 80 136 72 131 66 C124 70 116 62 108 64 C98 68 92 58 84 63 C76 66 70 66 67 74 C63 80 62 86 61 92Z"/>`,
    ciocche: `<path d="M66 60 C72 48 82 50 82 58 M82 44 C92 36 100 44 98 54 M104 38 C116 34 124 44 116 54 M124 46 C134 48 138 60 130 64 M62 72 C62 64 66 62 70 64"/>`,
    brizzolato: `<path d="M61 84 L64 72 M65 88 L66 78 M139 84 L136 72 M135 88 L134 78 M84 34 C92 28 100 28 104 34"/>`,
    abito: "trench", colore: "#b98f59", camicia: "#27313d"
  },
  presciutto: {
    pelle: "#eebd9c", capelli: "#9a9b9c", ciglia: "#74767a", eta: 2, grasso: 1, naso: "#d9796a",
    ciuffo: `<path d="M56 98 C48 74 54 54 66 46 C62 60 64 74 62 96Z"/><path d="M144 98 C152 74 146 54 134 46 C138 60 136 74 138 96Z"/><path d="M58 74 C56 40 80 30 101 30 C124 30 146 42 142 74 C136 62 126 57 100 57 C76 57 64 62 58 74Z"/>`,
    ciocche: `<path d="M70 52 C86 40 112 38 130 50 M78 46 C92 38 106 36 118 40"/>`,
    occhiali: "quadri", abito: "cravatta", doppiopetto: 1, colore: "#6c727b", camicia: "#f7f4ec", cravatta: "#8b2635", regimental: 1
  },
  flavio: {
    pelle: "#ecc09a", capelli: "#3a281d", ciglia: "#33231a", eta: 0, magro: 1,
    ciuffo: `<path d="M61 88 C56 62 58 44 72 38 C82 24 116 20 128 34 C144 42 144 66 139 88 C137 76 134 70 130 66 C124 58 112 74 98 62 C90 72 74 66 68 70 C64 76 62 82 61 88Z"/>`,
    ciocche: `<path d="M74 50 C88 36 106 38 118 52 M98 62 C104 48 122 46 130 62 M66 62 C68 52 76 46 86 44"/>`,
    abito: "felpa", colore: "#8e2433", riga: "#f0a53a"
  },
  alighieri: { pelle: "#e2b48e", capelli: "#2f241d", ciglia: "#2a201a", eta: 2, magro: 1, nasone: 1, abito: "divisa", cappello: 1, colore: "#1c2740" },
  cossu: { pelle: "#d6a077", capelli: "#201914", ciglia: "#1f1814", eta: 0, mascella: 1, abito: "divisa", cappello: 1, colore: "#1c2740" },
  nando: {
    pelle: "#e4ae86", capelli: "#6b6f73", ciglia: "#55595c", eta: 2, grasso: 1,
    ciuffo: `<path d="M56 90 C50 54 74 34 102 34 C132 34 150 54 144 90 C141 76 136 66 128 60 C108 50 88 52 72 60 C64 66 58 78 56 90Z"/>`,
    ciocche: `<path d="M72 58 C88 44 114 44 130 58"/>`,
    baffi: `<path d="M82 129 C86 120 94 119 100 122 C106 119 114 120 118 129 C110 129 106 128 100 128 C94 128 90 129 82 129Z"/>`,
    abito: "grembiule", colore: "#f3efe4"
  },
  viola: {
    donna: 1, pelle: "#f0c8a8", capelli: "#4a2c20", ciglia: "#38211a", labbra: "#b5524d", eta: 0, seria: 1,
    dietro: `<path d="M120 36 C138 18 162 32 156 54 C152 68 138 66 132 58Z"/><path d="M58 92 C52 50 74 28 100 28 C130 28 150 50 143 92 C144 106 142 112 139 116 L61 116 C58 108 58 100 58 92Z"/>`,
    ciuffo: `<path d="M60 104 C54 64 68 36 98 34 C132 32 147 62 140 104 C138 88 134 74 122 58 C116 52 108 50 102 52 C84 58 68 74 65 94 C64 100 62 104 60 104Z"/>`,
    ciocche: `<path d="M102 52 C86 50 72 62 66 80 M106 46 C122 46 134 60 138 80 M128 38 C140 30 152 38 150 52"/>`,
    abito: "giacca", colore: "#22304a", camicia: "#fbf8f0", tshirt: 1
  },
  casiraghi: {
    pelle: "#ebc09b", capelli: "#2e211a", ciglia: "#2a1e18", eta: 0, mascella: 1,
    ciuffo: `<path d="M61 88 C54 50 74 32 104 31 C134 32 146 54 139 88 C137 76 134 68 128 62 C108 64 88 60 78 52 C70 62 64 72 61 88Z"/>`,
    ciocche: `<path d="M78 52 C92 40 116 40 130 56 M74 58 C80 44 98 36 118 40"/>`,
    abito: "divisa", colore: "#1c2740", gradi: 3
  }
};

function abito(c, vis) {
  const s = `stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"`;
  const corpo = `<path d="M10 242 C12 198 28 184 76 166 Q100 184 124 166 C172 184 188 198 190 242Z" fill="${c.colore}" ${s}/><path d="M124 166 C172 184 188 198 190 242 L136 242 C146 214 142 188 124 166Z" fill="#000" opacity=".2"/>`;
  const bottoni = (x, col) => [206, 222, 238].map(y => `<circle cx="${x}" cy="${y}" r="2.8" fill="${col}" stroke="${INK}" stroke-width="1"/>`).join("");
  const reveri = col => `<path d="M76 165 L60 184 L74 194 L68 202 L96 242 L100 220 L82 176Z" fill="${col}" ${s}/><path d="M124 165 L140 184 L126 194 L132 202 L104 242 L100 220 L118 176Z" fill="${col}" ${s}/><path d="M124 165 L140 184 L126 194 L132 202 L104 242 L100 220 L118 176Z" fill="#000" opacity=".16"/>`;
  const petto = col => `<path d="M78 164 L100 236 L122 164 Q100 186 78 164Z" fill="${col}" stroke="${INK}" stroke-width="2"/>`;
  const colletto = col => `<path d="M80 160 L74 172 L88 188 L100 178Z M120 160 L126 172 L112 188 L100 178Z" fill="${col}" ${s} stroke-width="2"/>`;
  switch (c.abito) {
    case "giacca": return corpo + petto(c.camicia) + (c.tshirt ? `<path d="M80 168 Q100 190 120 168" fill="none" stroke="#b9b2a4" stroke-width="2"/>` : colletto(c.camicia)) + reveri(c.colore);
    case "cravatta": return corpo + petto(c.camicia) + `<path d="M94 180 L106 180 L108 188 L112 236 L100 242 L88 236 L92 188Z" fill="${c.cravatta}" stroke="${INK}" stroke-width="2"/>` +
      (c.regimental ? `<path d="M91 200 L109 192 M90 214 L110 206 M89 228 L111 220" stroke="#f2d283" stroke-width="3"/>` : "") + colletto(c.camicia) + reveri(c.colore) + (c.doppiopetto ? bottoni(74, "#d8d8d8") + bottoni(128, "#d8d8d8") : "");
    case "tuta": return corpo + `<path d="M82 162 L74 178 L100 190 L126 178 L118 162 Q100 180 82 162Z" fill="${c.colore}" ${s}/><path d="M100 188 V242" stroke="${INK}" stroke-width="2.6"/><path d="M103 190 V242" stroke="#d9d9d9" stroke-width="1.6"/><path d="M34 192 C28 206 26 224 26 242 M166 192 C172 206 174 224 174 242" stroke="${c.riga}" stroke-width="5" fill="none"/>`;
    case "polo": return corpo + `<path d="M88 172 L100 210 L112 172Z" fill="${c.pelle}" stroke="${INK}" stroke-width="2"/>` + colletto(c.colore) + `<path d="M138 206 q8 -5 14 0 q-7 5 -14 0Z" fill="#e9e3cf"/>`;
    case "camice": return corpo + `<path d="M80 164 L100 200 L120 164 Q100 184 80 164Z" fill="${c.pelle}" stroke="${INK}" stroke-width="2"/><path d="M80 162 L68 176 L90 202 L100 200Z M120 162 L132 176 L110 202 L100 200Z" fill="#fbf8f0" ${s}/><path d="M100 202 V242" stroke="${INK}" stroke-width="2"/><circle cx="106" cy="216" r="2.6" fill="#fff" stroke="${INK}"/><circle cx="106" cy="232" r="2.6" fill="#fff" stroke="${INK}"/>`;
    case "trench": return corpo + `<path d="M72 168 L74 242 L126 242 L128 168Z" fill="${c.camicia}" stroke="${INK}" stroke-width="2"/><path d="M78 146 Q100 162 122 146 L124 172 Q100 188 76 172Z" fill="${c.camicia}" ${s}/><path d="M80 158 Q100 172 120 158" fill="none" stroke="#4a5868" stroke-width="2"/><path d="M76 160 L46 182 L64 204 L58 212 L86 242 L88 206Z M124 160 L154 182 L136 204 L142 212 L114 242 L112 206Z" fill="${c.colore}" ${s}/><path d="M124 160 L154 182 L136 204 L142 212 L114 242 L112 206Z" fill="#000" opacity=".16"/><path d="M26 194 L48 188 L50 196 L28 203Z M174 194 L152 188 L150 196 L172 203Z" fill="${c.colore}" ${s} stroke-width="2"/>`;
    case "felpa": return corpo + `<path d="M72 164 C62 172 66 190 82 192 L100 200 L118 192 C134 190 138 172 128 164 Q100 188 72 164Z" fill="${c.colore}" ${s}/><path d="M88 194 L86 224 M112 194 L114 220" stroke="${c.riga}" stroke-width="3.4" stroke-linecap="round"/><path d="M40 206 H76 M124 206 H160" stroke="${c.riga}" stroke-width="6" opacity=".9"/>`;
    case "divisa": return corpo + petto("#f7f4ec") + `<path d="M94 180 L106 180 L110 238 L100 242 L90 238Z" fill="#151b28" stroke="${INK}" stroke-width="2"/>` + colletto("#f7f4ec") + reveri(c.colore) +
      `<path d="M70 178 l9 -5 l4 9 l-8 5Z M130 178 l-9 -5 l-4 9 l8 5Z" fill="#d23b33" stroke="${INK}" stroke-width="1.2"/><path d="M24 196 L56 182 L60 190 L28 206Z M176 196 L144 182 L140 190 L172 206Z" fill="#141c2f" stroke="#d23b33" stroke-width="2"/>` +
      Array.from({ length: c.gradi || 0 }, (_, i) => `<path d="M${33 + i * 8} ${196 - i * 3.6} l1.4 2.6 l3 .2 l-2.2 2 l.7 3 l-2.7 -1.5 l-2.6 1.6 l.6 -3 l-2.2 -2 l3 -.3Z" fill="#f2d283"/><path d="M${167 - i * 8} ${196 - i * 3.6} l1.4 2.6 l3 .2 l-2.2 2 l.7 3 l-2.7 -1.5 l-2.6 1.6 l.6 -3 l-2.2 -2 l3 -.3Z" fill="#f2d283"/>`).join("") +
      `<circle cx="80" cy="222" r="3" fill="#d9dde2" stroke="${INK}"/><circle cx="120" cy="222" r="3" fill="#d9dde2" stroke="${INK}"/>` + (c.gradi ? `<path d="M130 210 h22 v7 h-22Z" fill="#3f73b5" stroke="${INK}"/><path d="M137 210 v7 M145 210 v7" stroke="#f2d283" stroke-width="2.4"/>` : "");
    case "grembiule": return corpo + `<path d="M88 172 L100 206 L112 172Z" fill="${c.pelle}" stroke="${INK}" stroke-width="2"/>` + colletto(c.colore) + `<path d="M58 204 H142 L148 242 H52Z" fill="#7d2b2b" ${s}/><path d="M58 204 L70 172 M142 204 L130 172" stroke="#7d2b2b" stroke-width="6"/>`;
  }
  return corpo;
}

/* Contenuto del busto in uno spazio 200x242 */
function bustoInterno(id, vis = "neutra") {
  const c = P[id], n = "d" + (++idDisegno);
  let pelle = c.pelle;
  if (vis === "paonazzo") pelle = "#e0634f";
  if (vis === "pallido") pelle = "#f1e6da";
  const espr = vis === "paonazzo" ? "grida" : vis === "pallido" ? "contrariata" : vis === "preoccupata" ? "neutra" : vis;
  const rot = vis === "pallido" || vis === "preoccupata" || (c.preoccupato && espr === "neutra") ? CIGLIA.preoccupata : CIGLIA[espr];
  const viso = c.mascella ? "M62 82 C60 42 140 42 138 82 L137 110 C136 128 124 146 112 150 L88 150 C76 146 64 128 63 110Z"
    : c.grasso ? "M57 84 C54 40 146 40 143 84 C148 112 144 152 100 156 C56 152 52 112 57 84Z"
    : c.donna ? "M63 82 C60 42 140 42 137 82 L136 104 C133 126 114 150 100 151 C86 150 67 126 64 104Z"
    : c.magro ? "M64 82 C62 42 138 42 136 82 L134 112 C132 134 114 153 100 153 C86 153 68 134 66 112Z"
    : "M62 82 C60 42 140 42 138 82 L136 108 C134 134 116 151 100 151 C84 151 66 134 64 108Z";
  const occhio = x => `<path d="M${x - 11} 98 Q${x} 87 ${x + 11} 98 Q${x} 105 ${x - 11} 98Z" fill="#fffdf6"/><circle cx="${x + .6}" cy="96.6" r="4.6" fill="${c.donna ? "#5a7a4e" : "#5b4330"}"/><circle cx="${x + .6}" cy="96.6" r="2.4" fill="#12100f"/><circle cx="${x - 1}" cy="94.8" r="1.4" fill="#fff"/><path d="M${x - 12} 98.5 Q${x} 86 ${x + 12} 98" fill="none" stroke="${INK}" stroke-width="${c.donna ? 3.6 : 2.8}" stroke-linecap="round"/><path d="M${x - 8} 103.5 Q${x} 107 ${x + 8} 103" fill="none" stroke="#000" stroke-width="1.3" opacity=".28"/>` +
    (c.donna ? `<path d="M${x < 100 ? x - 11 : x + 11} 97 l${x < 100 ? -5 : 5} -4" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>` : "");
  const sp = c.donna ? 3.4 : 5.4;
  const ciglia = `<g stroke="${c.ciglia}" stroke-width="${sp}" stroke-linecap="round" fill="none"><path d="M71 85 Q82 78 93 83" transform="rotate(${rot} 84 82)"/><path d="M107 83 Q118 78 129 85" transform="rotate(${-rot + (espr === "ironica" ? -8 : 0)} 116 82)"/></g>`;
  const naso = c.nasone
    ? `<path d="M99 94 C97 106 86 114 89 121 Q93 127 100 125 Q108 127 111 120 C112 114 104 108 103 94" fill="${pelle}"/><path d="M99 95 C97 106 86 114 89 121 Q93 127 100 125 Q108 127 111 120" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`
    : `<path d="M104 92 C105 104 111 112 110 117 Q107 122 100 121 Z" fill="#000" opacity=".13"/><path d="M${c.donna ? "94 117 Q100 122 107 116" : "97 100 C96 108 90 113 91 118 Q95 122 100 121 Q106 123 110 117"}" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" opacity=".85"/>`;
  const rughe = c.eta ? `<g fill="none" stroke="#5b2f1a" stroke-width="1.7" stroke-linecap="round" opacity="${.22 + c.eta * .12}"><path d="M83 118 Q77 126 79 134 M117 118 Q123 126 121 134"/>${c.eta > 1 ? `<path d="M80 72 Q100 67 120 72 M74 107 Q82 111 90 108 M110 108 Q118 111 126 107"/>` : ""}${c.eta > 2 ? `<path d="M84 65 Q100 61 116 65 M66 96 l-3 -3 M66 100 l-4 0 M134 96 l3 -3 M134 100 l4 0"/>` : ""}</g>` : "";
  const bocca = c.donna && espr !== "grida"
    ? `<path d="M87 131 Q94 126 100 129 Q106 126 113 ${espr === "ironica" ? 127 : 131} Q${espr === "contrariata" ? "101 134" : "101 143"} 87 131Z" fill="${c.labbra}"/><g fill="none" stroke="#5d1f22" stroke-width="2" stroke-linecap="round">${espr === "sorriso" ? `<path d="M84 128 Q100 140 116 127"/>` : espr === "ironica" ? `<path d="M87 131 Q102 135 116 126"/>` : espr === "contrariata" ? `<path d="M86 133 Q100 128 114 133"/>` : `<path d="M87 131 Q100 134 113 131"/>`}</g>`
    : `<g fill="none" stroke="#5a2a20" stroke-width="2.8" stroke-linecap="round">${BOCCHE[espr] || BOCCHE.neutra}</g><path d="M93 141 Q100 144 107 141" stroke="#000" stroke-width="2" fill="none" opacity=".18"/>`;
  const occhiali = c.occhiali === "tondi" ? `<g fill="#dff0fa" fill-opacity=".22" stroke="#b08a3a" stroke-width="2.6"><circle cx="83" cy="97" r="14"/><circle cx="117" cy="97" r="14"/><path d="M97 95 Q100 92 103 95 M69 95 L62 92 M131 95 L138 92" fill="none"/></g>`
    : c.occhiali ? `<g fill="#dff0fa" fill-opacity=".22" stroke="#20242c" stroke-width="3.6"><rect x="67" y="86" width="29" height="22" rx="5"/><rect x="104" y="86" width="29" height="22" rx="5"/><path d="M96 94 H104 M67 93 L59 91 M133 93 L141 91" fill="none"/></g>` : "";
  const cappello = c.cappello ? `<path d="M60 98 C57 86 58 78 62 72 L68 76 L66 98Z M140 98 C143 86 142 78 138 72 L132 76 L134 98Z" fill="${c.capelli}"/><path d="M52 60 C40 40 62 18 100 17 C138 18 160 40 148 60 C120 50 80 50 52 60Z" fill="#1c2740" stroke="${INK}" stroke-width="2.6"/><path d="M118 19 C146 26 156 44 148 60 L130 55 C134 42 130 28 118 19Z" fill="#000" opacity=".25"/><path d="M56 58 C84 48 116 48 144 58 L142 73 C116 63 84 63 58 73Z" fill="#141c2f" stroke="${INK}" stroke-width="2.2"/><path d="M56 60 C84 50 116 50 144 60" fill="none" stroke="#d23b33" stroke-width="3"/><path d="M58 73 C84 62 116 62 142 73 C138 86 120 80 100 80 C80 80 62 86 58 73Z" fill="#0c111c" stroke="${INK}" stroke-width="2"/><path d="M70 74 C88 69 104 69 116 71" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/><path d="M100 26 C107 33 103 36 107 42 L104 51 H96 L93 42 C97 37 95 32 100 26Z" fill="#e6c25a" stroke="${INK}" stroke-width="1.4"/>` : "";
  const t = `stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"`;
  return `<defs><clipPath id="${n}"><path d="${viso}"/></clipPath></defs>
  ${c.dietro ? `<g fill="${c.capelli}" ${t}>${c.dietro}</g>` : ""}
  <path d="M${c.grasso ? "74 130 L70 172 Q100 194 130 172 L126 130" : "82 130 L78 170 Q100 188 122 170 L118 130"}Z" fill="${pelle}" ${t}/>
  <path d="M80 144 Q100 170 121 142 L121 154 Q100 180 79 156Z" fill="#5a2412" opacity=".32"/>
  ${vis === "paonazzo" ? `<path d="M84 152 Q88 160 84 168 M114 150 Q111 160 116 168" stroke="#8e1f1f" stroke-width="2.6" fill="none"/>` : ""}
  ${abito(c)}
  <path d="M63 88 C52 84 50 110 65 112Z M137 88 C148 84 150 110 135 112Z" fill="${pelle}" ${t}/>
  <path d="${viso}" fill="${pelle}" ${t}/>
  <g clip-path="url(#${n})"><path d="M122 36 C130 74 128 122 102 158 H152 V36Z" fill="#6b2c14" opacity=".17"/><ellipse cx="76" cy="115" rx="11" ry="7" fill="#d9503f" opacity="${c.donna ? .22 : .13}"/><ellipse cx="124" cy="115" rx="11" ry="7" fill="#d9503f" opacity="${c.donna ? .22 : .13}"/>
  ${c.barba ? `<path d="M56 100 C66 112 74 122 84 121 Q100 115 116 121 C126 122 134 112 144 100 V160 H56Z M89 128 Q100 125 111 128 Q112 136 100 137 Q88 136 89 128Z" fill-rule="evenodd" fill="${c.capelli}" opacity="${c.barba}"/>` : ""}
  ${c.lucido ? `<ellipse cx="86" cy="62" rx="14" ry="7" fill="#fff" opacity=".4" transform="rotate(-18 86 62)"/>` : ""}</g>
  ${rughe}${occhio(83)}${occhio(117)}${ciglia}${naso}
  ${c.naso ? `<ellipse cx="100" cy="115" rx="9" ry="7" fill="${c.naso}" opacity=".6"/>` : ""}
  ${bocca}
  ${c.baffi || c.pizzetto ? `<g fill="${c.capelli}" stroke="${INK}" stroke-width="1.4">${c.baffi || ""}${c.pizzetto || ""}</g>${c.pizzetto ? `<g fill="none" stroke="#5a2a20" stroke-width="2.8" stroke-linecap="round">${BOCCHE[espr] || BOCCHE.neutra}</g>` : ""}` : ""}
  ${occhiali}
  ${c.ciuffo ? `<g fill="${c.capelli}" ${t}>${c.ciuffo}</g>` : ""}
  ${c.ciocche ? `<g fill="none" stroke="#fff" stroke-opacity=".26" stroke-width="2.2" stroke-linecap="round">${c.ciocche}</g>` : ""}
  ${c.brizzolato ? `<g fill="none" stroke="#c9c3ba" stroke-opacity=".75" stroke-width="2" stroke-linecap="round">${c.brizzolato}</g>` : ""}
  ${c.sopra || ""}${cappello}${c.extra || ""}`;
}

/* Ritratto per i dialoghi */
function ritratto(id, vis) {
  if (OGGETTI[id]) return OGGETTI[id];
  return `<svg viewBox="0 4 200 237" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${bustoInterno(id, vis)}</svg>`;
}
/* Busto dentro una scena: x, y in alto a sinistra, w larghezza */
function busto(id, x, y, w, vis) {
  return `<svg x="${x}" y="${y}" width="${w}" height="${w * 1.21}" viewBox="0 0 200 242">${bustoInterno(id, vis)}</svg>`;
}
/* Figura intera, in uno spazio 200x470 */
function figuraInterna(id, vis, o = {}) {
  const c = P[id], g = o.gambe || "#3a4149", s = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
  return `<ellipse cx="100" cy="456" rx="66" ry="10" fill="#000" opacity=".28"/>
  <path d="M58 330 L62 446 H94 L99 350 L106 446 H138 L142 330Z" fill="${g}" ${s}/><path d="M106 446 H138 L142 330 H118Z" fill="#000" opacity=".18"/>
  <path d="M60 442 H95 V456 H46 Q46 446 60 442Z M105 442 H140 Q154 446 154 456 H105Z" fill="${o.scarpe || "#20160f"}" ${s}/>
  <path d="M36 226 L50 344 H150 L164 226Z" fill="${o.giu || c.colore}" ${s}/><path d="M124 226 L128 344 H150 L164 226Z" fill="#000" opacity=".18"/>
  <path d="M10 236 L18 330 Q30 340 42 330 L44 236Z M190 236 L182 330 Q170 340 158 330 L156 236Z" fill="${c.colore}" ${s}/>
  <circle cx="30" cy="340" r="12" fill="${c.pelle}" ${s}/><circle cx="170" cy="340" r="12" fill="${c.pelle}" ${s}/>
  ${o.mano || ""}${bustoInterno(id, vis)}`;
}
function figura(id, x, y, h, vis, o) {
  return `<svg x="${x}" y="${y}" width="${h * 200 / 470}" height="${h}" viewBox="0 0 200 470" overflow="visible">${figuraInterna(id, vis, o)}</svg>`;
}
const OGGETTI = {};
