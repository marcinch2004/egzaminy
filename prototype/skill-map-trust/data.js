/**
 * Illustrative taxonomy for trust visualizations.
 * Domain names follow podstawa 2017 VII–VIII (exam-relevant I–XIII)
 * and IV–VI foundations. NOT a live product skill graph.
 * Sources: CKE Informator + rozporządzenie MEN 2017 (via ORE/OKE extracts).
 */

export const GENERAL = [
  { id: "rach", short: "Rachunki", full: "Sprawność rachunkowa" },
  { id: "info", short: "Informacje", full: "Wykorzystanie i tworzenie informacji" },
  { id: "rep", short: "Reprezentacje", full: "Wykorzystanie i interpretowanie reprezentacji" },
  { id: "arg", short: "Rozumowanie", full: "Rozumowanie i argumentacja" }
];

/** Exam-facing units (clusters of VII–VIII + carried IV–VI). Illustrative cell counts. */
export const UNITS = [
  {
    id: "liczby",
    label: "Liczby i działania",
    stage: "fundament",
    skills: [
      ["good", "Naturalne"],
      ["good", "Całkowite"],
      ["mid", "Ułamki zwykłe"],
      ["mid", "Ułamki dziesiętne"],
      ["rep", "Działania mieszane"],
      ["good", "Kolejność działań"],
      ["mid", "Potęgi"],
      ["rep", "Pierwiastki"]
    ]
  },
  {
    id: "procenty",
    label: "Procenty i proporcje",
    stage: "vii-viii",
    skills: [
      ["rep", "Procent z liczby"],
      ["rep", "Liczba z procentu"],
      ["mid", "Jaki to %"],
      ["rep", "Podwyżki / obniżki"],
      ["mid", "Proporcjonalność"],
      ["mid", "Podział proporcjonalny"]
    ]
  },
  {
    id: "algebra",
    label: "Algebra",
    stage: "vii-viii",
    skills: [
      ["good", "Wyrażenia"],
      ["mid", "Wartość liczbowa"],
      ["mid", "Sumy algebraiczne"],
      ["rep", "Mnożenie sum"],
      ["mid", "Równania I°"],
      ["rep", "Zadania tekstowe"],
      ["mid", "Przekształcanie wzorów"]
    ]
  },
  {
    id: "geo-plaska",
    label: "Geometria płaska",
    stage: "vii-viii",
    skills: [
      ["good", "Kąty"],
      ["good", "Trójkąty"],
      ["mid", "Czworokąty"],
      ["mid", "Pola"],
      ["rep", "Pitagoras"],
      ["mid", "Obwody"],
      ["rep", "Dowody proste"]
    ]
  },
  {
    id: "geo-przestrzen",
    label: "Bryły i przestrzeń",
    stage: "vii-viii",
    skills: [
      ["mid", "Graniastosłupy"],
      ["mid", "Ostrosłupy"],
      ["rep", "Siatki"],
      ["rep", "Objętość / pole"],
      ["mid", "Zależności krawędzi"]
    ]
  },
  {
    id: "uklad",
    label: "Oś i układ współrzędnych",
    stage: "vii-viii",
    skills: [
      ["good", "Oś liczbowa"],
      ["mid", "Punkty kratowe"],
      ["mid", "Środek odcinka"],
      ["rep", "Długość odcinka"]
    ]
  },
  {
    id: "dane",
    label: "Dane i statystyka",
    stage: "vii-viii",
    skills: [
      ["good", "Tabele"],
      ["mid", "Diagramy"],
      ["mid", "Wykresy"],
      ["rep", "Średnia"],
      ["mid", "Odczyt danych"]
    ]
  },
  {
    id: "praktyka",
    label: "Obliczenia praktyczne",
    stage: "cross",
    skills: [
      ["mid", "Jednostki"],
      ["rep", "Skala / mapy"],
      ["mid", "Czas / droga"],
      ["rep", "Zadania złożone"],
      ["mid", "Szacowanie"]
    ]
  }
];

/** Roadmap nodes for variant B */
export const ROADMAP = {
  nodes: [
    { id: "n0", x: 80, y: 200, label: "Liczby\nnaturalne", state: "good", tier: 0 },
    { id: "n1", x: 220, y: 120, label: "Ułamki", state: "mid", tier: 1 },
    { id: "n2", x: 220, y: 280, label: "Całkowite", state: "good", tier: 1 },
    { id: "n3", x: 380, y: 80, label: "Procenty", state: "rep", tier: 2 },
    { id: "n4", x: 380, y: 200, label: "Potęgi &\npierwiastki", state: "mid", tier: 2 },
    { id: "n5", x: 380, y: 320, label: "Wyrażenia\nalgebraiczne", state: "mid", tier: 2 },
    { id: "n6", x: 560, y: 140, label: "Proporcje", state: "mid", tier: 3 },
    { id: "n7", x: 560, y: 260, label: "Równania", state: "rep", tier: 3 },
    { id: "n8", x: 220, y: 420, label: "Figury\npłaskie", state: "good", tier: 1 },
    { id: "n9", x: 420, y: 420, label: "Pitagoras\n& pola", state: "rep", tier: 2 },
    { id: "n10", x: 620, y: 420, label: "Bryły", state: "rep", tier: 3 },
    { id: "n11", x: 720, y: 200, label: "Dane &\nstatystyka", state: "mid", tier: 3 }
  ],
  edges: [
    ["n0", "n1"],
    ["n0", "n2"],
    ["n1", "n3"],
    ["n1", "n4"],
    ["n2", "n5"],
    ["n1", "n5"],
    ["n3", "n6"],
    ["n5", "n7"],
    ["n3", "n7"],
    ["n8", "n9"],
    ["n4", "n9"],
    ["n9", "n10"],
    ["n5", "n11"],
    ["n6", "n11"]
  ],
  /** return when stuck */
  returns: [["n3", "n1"], ["n7", "n5"]]
};

/** Matrix: unit × general requirement intensity 0–3 (illustrative) */
export const MATRIX = UNITS.map((u) => ({
  id: u.id,
  label: u.label,
  scores: {
    rach: u.id === "liczby" || u.id === "procenty" ? 3 : u.id === "algebra" ? 2 : 1,
    info: u.id === "dane" || u.id === "praktyka" ? 3 : 2,
    rep: u.id === "geo-plaska" || u.id === "uklad" || u.id === "dane" ? 3 : 2,
    arg: u.id === "geo-plaska" || u.id === "algebra" ? 3 : u.id === "geo-przestrzen" ? 2 : 1
  },
  gap: u.id === "procenty" || u.id === "geo-plaska"
}));

export const STRATA = {
  layers: [
    {
      id: "iv-vi",
      title: "Klasy IV–VI · fundament",
      items: ["Liczby naturalne", "Ułamki", "Całkowite", "Proste i kąty", "Pola podstawowe", "Zadania tekstowe"]
    },
    {
      id: "vii-viii",
      title: "Klasy VII–VIII · rozszerzenie",
      items: ["Potęgi i pierwiastki", "Procenty", "Algebra", "Równania", "Pitagoras", "Bryły", "Dane"]
    },
    {
      id: "exam",
      title: "Egzamin ósmoklasisty",
      items: ["Sprawność rachunkowa", "Informacje", "Reprezentacje", "Rozumowanie"]
    }
  ],
  gaps: [
    { layer: "vii-viii", item: "Procenty", returnsTo: "Ułamki" },
    { layer: "vii-viii", item: "Pitagoras", returnsTo: "Pola podstawowe" }
  ]
};

export const COUNTS = {
  units: UNITS.length,
  skills: UNITS.reduce((n, u) => n + u.skills.length, 0),
  general: GENERAL.length,
  examDepts: "I–XIII",
  note: "Liczby demonstracyjne — nie żywy graf produktu"
};
