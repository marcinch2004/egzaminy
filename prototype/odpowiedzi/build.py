"""Builds index.html: the current answer option next to three proposals, live and state by state."""
from pathlib import Path

OK = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10.5l4.5 4.5L17 5"/></svg>'
NO = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 4.5l11 11M15.5 4.5l-11 11"/></svg>'
VALUES = {"A": "20%", "B": "25%", "C": "80%", "D": "200%"}
n = 0

def row(v, key, cls="", checked=False, flag="", name=None):
    global n
    n += 1
    b = "opt" if v == "v0" else "ans"
    live = name is not None
    inp = f'<input type="radio" name="{name or f"s{n}"}" value="{key}"{" checked" if checked else ""}{"" if live else " tabindex=-1"}>'
    return (f'<label class="{b} {cls}" data-key="{key}">{inp}<span class="{b}__key">{key}</span>'
            f'<span class="{b}__val">{VALUES[key]}</span><span class="{b}__flag">{flag}</span></label>')

def states(v):
    old = v == "v0"
    right = "poprawna" if old else OK + "Poprawna"
    mine = "poprawna" if old else OK + "Poprawna"
    wrong = "wybrana" if old else NO + "Twoja odpowiedź"
    rows = [("Zwykła", row(v, "A"), ""), ("Pod kursorem", row(v, "A", "is-hover"), ""),
            ("Wybrana", row(v, "C", checked=True), ""),
            ("Klawiatura: wybrana z ramką fokusu", row(v, "C", "is-focus", True), ""),
            ("Po sprawdzeniu: wybrana i poprawna", row(v, "B", "is-right", True, mine), "is-done"),
            ("Po sprawdzeniu: wybrana, ale błędna", row(v, "C", "is-wrong", True, wrong), "is-done"),
            ("Po sprawdzeniu: poprawna, której dziecko nie wybrało", row(v, "B", "is-right", False, right), "is-done"),
            ("Po sprawdzeniu: pozostałe", row(v, "D"), "is-done")]
    return "".join(f'<li class="task {d}"><p>{t}</p>{h}</li>' for t, h, d in rows)

CASES = [
    ("v0", "Przed zmianą", "Stan sprzed 14.12.2026. Wiersz pod kursorem i wiersz wybrany miały to samo tło i ten sam obrys."),
    ("v1", "1. Gruby obrys", "Kursor rysuje cienki kobaltowy obrys. Wybór pogrubia go do 3 px, barwi wiersz i wypełnia literę tuszem."),
    ("v2", "2. Pole z literą", "Litera stoi w dużym polu na całą wysokość wiersza. Kursor barwi pole, wybór wypełnia je tuszem."),
    ("v3", "3. Pełny wiersz", "Kursor daje jasne tło, tak jak teraz. Wybór wypełnia cały wiersz kobaltem."),
]
html = []
for v, title, dek in CASES:
    live = "".join(row(v, k, name=f"live-{v}") for k in VALUES)
    html.append(f'''<section class="case {v}" id="{v}" aria-labelledby="{v}-t">
<h2 id="{v}-t" class="h2">{title}</h2><p class="case__dek">{dek}</p>
<div class="case__grid"><form class="task__card sheet task" data-v="{v}" novalidate>
<fieldset class="task__q"><legend>Cena roweru wzrosła z 800&nbsp;zł do 1000&nbsp;zł. O&nbsp;ile procent wzrosła cena?</legend>{live}</fieldset>
<div class="after"><button class="btn btn--ink" type="submit">Sprawdź odpowiedź</button><button class="link-btn" type="reset"><span class="link-btn__t">Spróbuj ponownie</span></button></div>
<p class="task__msg" role="status"></p></form>
<ul class="states" aria-label="Wszystkie stany: {title}">{states(v)}</ul></div></section>''')

Path(__file__).with_name("index.html").write_text(f'''<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Wybór odpowiedzi: trzy warianty</title>
<link rel="stylesheet" href="../homepage-plansza/fonts.css"><link rel="stylesheet" href="../homepage-plansza/styles.css"><link rel="stylesheet" href="../homepage-plansza/home.css"><link rel="stylesheet" href="odpowiedzi.css"></head>
<body><main class="wrap"><h1 class="h2">Wybór odpowiedzi: przed zmianą i trzy warianty</h1><p class="part__dek intro">Przyjęty i wdrożony 14.12.2026: wariant 1. Zadanie po lewej działa: najedź, wybierz i sprawdź. Obok są wszystkie stany naraz.</p>
{"".join(html)}</main>
<script>
const OK = {OK!r}, NO = {NO!r};
document.querySelectorAll("form").forEach((form) => {{
  const old = form.dataset.v === "v0", rows = [...form.querySelectorAll("label")], msg = form.querySelector(".task__msg");
  const flag = (r, html) => (r.querySelector("[class$=__flag]").innerHTML = html);
  form.addEventListener("change", () => (msg.textContent = ""));
  form.addEventListener("submit", (e) => {{
    e.preventDefault();
    const picked = form.querySelector("input:checked");
    if (!picked) {{ msg.textContent = "Najpierw wybierz odpowiedź."; return; }}
    form.classList.add("is-done");
    form.querySelector("[type=submit]").disabled = true;
    rows.forEach((r) => {{
      const mine = r.contains(picked), right = r.dataset.key === "B";
      r.querySelector("input").disabled = true;
      r.classList.toggle("is-right", right);
      r.classList.toggle("is-wrong", mine && !right);
      if (right) flag(r, old ? "poprawna" : OK + "Poprawna");
      else if (mine) flag(r, old ? "wybrana" : NO + "Twoja odpowiedź");
    }});
  }});
  form.addEventListener("reset", () => {{
    form.classList.remove("is-done"); msg.textContent = "";
    form.querySelector("[type=submit]").disabled = false;
    rows.forEach((r) => {{ r.classList.remove("is-right", "is-wrong"); r.querySelector("input").disabled = false; flag(r, ""); }});
  }});
}});
</script></body></html>''', encoding="utf-8")
