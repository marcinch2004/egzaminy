#!/usr/bin/env python3
"""Builds a.html: round 2, three git-style trees on the white sheet (variant A, small type)."""
from pathlib import Path
from build import BASE, MID, REQS, NOTE

T = {"base": 'Podstawy&nbsp;· klasy&nbsp;<span class="nowrap">IV–VI</span> (przykłady)',
     "mid": 'Nowy materiał&nbsp;· klasy&nbsp;<span class="nowrap">VII–VIII</span>',
     "exam": "Egzamin&nbsp;· cztery wymagania ogólne"}


def title(k, lanes, node):
    return f'<h3 class="git__r {lanes} git__h group__title"><i class="git__node git__node--{k} {node}" aria-hidden="true"></i><span>{T[k]}</span></h3>'


def rows(items, lanes, dot=""):
    d = f'<i class="{dot}" aria-hidden="true"></i>' if dot else ""
    return f'<ul class="git__rows {lanes}">' + "".join(f'<li class="git__r">{d}<span class="git__t">{t}</span></li>' for t in items) + "</ul>"


def reqs(lanes="", dot=""):
    d = f'<i class="{dot}" aria-hidden="true"></i>' if dot else ""
    return f'<ol class="git__rows git__reqs {lanes}">' + "".join(
        f'<li class="git__r">{d}<span class="git__t"><span class="git__n" aria-hidden="true">{n}</span><span>{t}<span class="git__d">{x}</span></span></span></li>'
        for n, t, x in REQS) + "</ol>"


svg = lambda *p: '<svg class="git__join" viewBox="0 0 64 48" width="64" height="48" aria-hidden="true">' + "".join(f'<path d="{d}"/>' for d in p) + "</svg>"
MAIN = "M10.5 0V48"
OUT = "M10.5 0C10.5 26 38.5 20 38.5 48"
IN = "M38.5 0C38.5 28 10.5 22 10.5 48"
GAP = '<div class="git__r git__gap l1" aria-hidden="true"></div>'
note = NOTE.replace('class="fine"', 'class="fine git__note"')

V1 = f'''<div class="git git--two sheet">
  {title("base", "l1 from", "on1")}{rows(BASE, "l1")}{GAP}
  {title("mid", "l12 from2", "on2")}{rows(MID, "l12")}{svg(MAIN, IN)}
  {title("exam", "l1 to", "on1")}{reqs()}{note}
</div>'''
V2 = f'''<div class="git git--log sheet">
  {title("base", "l1 from", "on1")}{rows(BASE, "l1", "git__dot on1")}{svg(MAIN, OUT)}
  {title("mid", "l12", "on2")}{rows(MID, "l12", "git__dot on2")}{svg(MAIN, IN)}
  {title("exam", "l1", "on1")}{reqs("l1 ends", "git__dot on1")}{note}
</div>'''
V3 = f'''<div class="git git--tree sheet">
  {title("base", "l1 from", "on1")}{rows(BASE, "l1", "twig twig--in")}{GAP}
  {title("mid", "l1", "on1")}{rows(MID, "l1", "twig twig--in")}{GAP}
  {title("exam", "l1", "on1")}{reqs("l1 ends", "twig twig--out")}{note}
</div>'''


def part(key, name, why, body):
    return f'''<div class="wrap pick" id="{key.lower()}"><p><strong>Wariant {key}. {name}</strong> {why}</p></div>
<section class="part" aria-label="Wariant {key}"><div class="wrap part__grid">
  <header class="part__head">
    <h2 class="h2 part__title">Egzamin korzysta z&nbsp;tego, czego dziecko uczyło się od IV&nbsp;klasy</h2>
    <p class="part__dek">W&nbsp;klasach <span class="nowrap">IV–VI</span> dziecko poznaje podstawy, w&nbsp;<span class="nowrap">VII–VIII</span> je rozwija. Egzamin sprawdza jedno i&nbsp;drugie.</p>
    <p class="part__dek">Informator CKE wyróżnia cztery wymagania ogólne — nie tylko listę działów.</p>
  </header>
  <div class="part__body">{body}</div>
</div></section>'''


Path(__file__).with_name("a.html").write_text(f'''<!doctype html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Dwa tory: trzy drzewka</title><meta name="robots" content="noindex">
<link rel="stylesheet" href="../homepage-plansza/fonts.css"><link rel="stylesheet" href="../homepage-plansza/styles.css"><link rel="stylesheet" href="a.css"></head>
<body><main>
{part("A1", "Dwa tory", "Dwie równoległe linie: podstawy biegną do egzaminu, nowy materiał do nich dołącza.", V1)}
{part("A2", "Gałąź i powrót", "Każdy temat to punkt. Nowy materiał wyrasta z podstaw i wraca do głównej linii przed egzaminem.", V2)}
{part("A3", "Jeden pień", "Każdy temat wpływa do wspólnej linii, a z egzaminu wychodzą cztery wymagania.", V3)}
</main></body></html>''')
