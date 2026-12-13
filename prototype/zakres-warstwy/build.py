#!/usr/bin/env python3
"""Builds index.html: three variants of the #warstwy diagram, in the real page layout."""
from pathlib import Path

BASE = ["Liczby i&nbsp;działania", "Ułamki", "Pola i&nbsp;obwody", "Bryły", "Obliczenia praktyczne"]
MID = ["Potęgi i&nbsp;pierwiastki", "Procenty", "Równania", "Geometria płaska", "Dane i&nbsp;prawdopodobieństwo"]
REQS = [
    ("I", "Sprawność rachunkowa", "liczy sprawnie i&nbsp;bez błędów"),
    ("II", "Wykorzystanie i&nbsp;tworzenie informacji", "odczytuje dane z&nbsp;tekstu, tabeli i&nbsp;wykresu"),
    ("III", "Wykorzystanie i&nbsp;interpretowanie reprezentacji", "zapisuje zadanie wzorem, równaniem lub rysunkiem"),
    ("IV", "Rozumowanie i&nbsp;argumentacja", "planuje rozwiązanie i&nbsp;uzasadnia odpowiedź"),
]
NOTE = '<p class="fine">Zadania w&nbsp;aplikacji ćwiczą te sprawności w&nbsp;ramach działów z&nbsp;zakresu powyżej.</p>'

ul = lambda items, cls: f'<ul class="{cls}">' + "".join(f"<li>{i}</li>" for i in items) + "</ul>"
reqs = '<ol class="reqs">' + "".join(
    f'<li><span class="reqs__n" aria-hidden="true">{n}</span><span>{t}<span class="row-note">{d}</span></span></li>'
    for n, t, d in REQS) + "</ol>"


def stage(rng, name, note=""):
    note = f' <span class="stage__note">{note}</span>' if note else ""
    return f'<h3 class="stage"><span class="stage__range"><span class="stage__k">Klasy</span> {rng}</span><span class="stage__name">{name}{note}</span></h3>'


EXAM = '<h3 class="stage"><span class="stage__exam">Egzamin</span><span class="stage__name">cztery wymagania ogólne</span></h3>'
base, mid = stage("IV–VI", "Podstawy", "(przykłady)"), stage("VII–VIII", "Nowy materiał")

# A: two lines, one per stage; the first runs straight to the exam, the second joins it
A = f'''<div class="tor">
  <section class="tor__row tor__row--base">{base}{ul(BASE, "run")}</section>
  <section class="tor__row tor__row--mid">{mid}{ul(MID, "run")}</section>
  <section class="tor__row tor__row--exam">
    <svg class="tor__join" viewBox="0 0 96 120" aria-hidden="true">
      <path class="route" d="M20 -4 V96"/><path class="route" d="M76 -4 V4 C76 52 20 28 20 78"/>
      <circle class="tor__ring" cx="20" cy="96" r="20"/><circle class="tor__dot" cx="20" cy="96" r="7.5"/>
    </svg>{EXAM}{reqs}{NOTE}</section>
</div>'''

# B: three floors, from paper to ink, with the class range as the big figure
B = f'''<div class="pietra sheet">
  <section class="pietra__row">{base}{ul(BASE, "ledger")}</section>
  <section class="pietra__row pietra__row--mid">{mid}{ul(MID, "ledger")}</section>
  <section class="pietra__row layer--top">{EXAM}<div>{reqs}{NOTE}</div></section>
</div>'''

# C: every topic on one axis; arcs carry one thread from class IV to the exam
ROW, HEAD, GAP = 44, 60, 28
y = lambda g, i: g * (HEAD + 5 * ROW + GAP) + HEAD + i * ROW + ROW // 2
H, X = 2 * (HEAD + 5 * ROW + GAP), 84
arc = lambda a, b, r: f'<path class="route" d="M{X} {a} C{X - r} {a} {X - r} {b} {X} {b}"/>'
u, p, r = y(0, 1), y(1, 1), y(1, 2)
dots = "".join(f'<circle class="nic__dot" cx="{X}" cy="{y(g, i)}" r="5"/>' for g in (0, 1) for i in range(5)
               if (g, i) not in ((0, 1), (1, 1), (1, 2)))
C = f'''<div class="nic">
    <p class="fine nic__key">Łuki łączą powiązane tematy. Gdy procenty nie wychodzą, nauka wraca do ułamków.</p>
  <div class="nic__map">
    <svg class="nic__svg" viewBox="0 0 100 {H}" width="100" height="{H}" aria-hidden="true">
      <path class="nic__axis" d="M{X} {y(0, 0)} V{H}"/>{dots}
      {arc(u, p, 96)}{arc(p, r, 40)}<path class="route" d="M{X} {r} C{X - 34} {r} {X - 50} {r + 26} {X - 50} {r + 64} V{H + 2}"/>
      <circle class="s-node s-node--base" cx="{X}" cy="{u}" r="11"/><circle class="s-node" cx="{X}" cy="{p}" r="11"/><circle class="s-node" cx="{X}" cy="{r}" r="11"/>
    </svg>
    <section class="nic__group">{base}{ul(BASE, "topics").replace("<li>Ułamki", '<li class="on">Ułamki')}</section>
    <section class="nic__group">{mid}{ul(MID, "topics").replace("<li>Procenty", '<li class="on">Procenty').replace("<li>Równania", '<li class="on">Równania')}</section>
  </div>
  <section class="nic__exam layer--top">{EXAM}{reqs}{NOTE}</section>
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


html = f'''<!doctype html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Warstwy szkoły: trzy warianty</title><meta name="robots" content="noindex">
<link rel="stylesheet" href="../homepage-plansza/fonts.css"><link rel="stylesheet" href="../homepage-plansza/styles.css"><link rel="stylesheet" href="styles.css"></head>
<body><main>
{part("A", "Dwa tory", "Podstawy nie kończą się w VI klasie. Ich linia biegnie prosto do egzaminu, a nowy materiał do niej dołącza.", A)}
{part("B", "Trzy piętra", "Obecny układ w odwróconej kolejności, z zakresem klas jako dużą liczbą i tonem, który ciemnieje do egzaminu.", B)}
{part("C", "Jedna nić", "Wszystkie tematy na jednej osi, a łuki prowadzą jeden przykład od ułamków do egzaminu.", C)}
</main></body></html>'''
Path(__file__).with_name("index.html").write_text(html)
