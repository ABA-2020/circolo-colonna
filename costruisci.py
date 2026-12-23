#!/usr/bin/env python3
"""Unisce i sorgenti di src/ in file autonomi: atto1.html ... atto4.html.

Uso: python3 costruisci.py   (dopo ogni modifica in src/)
"""
import base64
from pathlib import Path

QUI = Path(__file__).parent
SRC = QUI / "src"


def leggi(nome):
    return (SRC / nome).read_text(encoding="utf-8")


copertina = "data:image/webp;base64," + base64.b64encode((QUI / "img/copertina.webp").read_bytes()).decode()
for n in range(1, 5):
    script = leggi("disegni.js") + leggi(f"atto{n}.js") + leggi("motore.js").replace("{{COPERTINA}}", copertina)
    pagina = leggi("modello.html").replace("{{STILE}}", leggi("stile.css")).replace("{{SCRIPT}}", script)
    (QUI / f"atto{n}.html").write_text(pagina, encoding="utf-8")
    print(f"atto{n}.html", len(pagina) // 1024, "KB")
