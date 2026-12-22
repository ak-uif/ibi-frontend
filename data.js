export const sections = {
  programs: "Proqramlar",
  events: "Tədbirlər",
  news: "Xəbərlər",
  startups: "Startaplar",
  mentors: "Mentorlar",
  partners: "Tərəfdaşlar",
  slides: "Slayder",
};
export const roadmap = [
  "İdeya və qeydiyyat",
  "İlkin qiymətləndirmə və seçim",
  "Komanda formalaşması və MVP",
  "İntensiv mentorluq və təlimlər",
  "Pilot sınaqlar və laboratoriya",
  "Demo Day və təqdimat",
  "Məzuniyyət və şirkətləşmə",
];
const records = {
  programs: [
    [
      "BIM & PropTech İnkubasiya 2026",
      "İnkubasiya · 12 həftə",
      "Ağıllı tikinti və şəhərsalma ideyaları üzərində işləyən komandalar üçün.",
      0,
    ],
    [
      "Startap Akademiyası: 0-dan MVP-yə",
      "Təhsil · 6 həftə",
      "İdeyanı yoxla, biznes modelini qur və ilk prototipini hazırla.",
      4,
    ],
    [
      "GreenTech & Eko-Memarlıq Akseleratoru",
      "İnkubasiya · 16 həftə",
      "Dayanıqlı tikinti və bərpa olunan enerji həlləri üçün proqram.",
      3,
    ],
    [
      "Smart Baku Hakatonu 2026",
      "Tədbir · 48 saat",
      "Şəhər problemlərini komanda ilə həll et.",
      1,
    ],
    [
      "Startap ideyası laboratoriyası",
      "Arxiv",
      "İdeyanın yoxlanması və ilk prototipin hazırlanması.",
      2,
      true,
    ],
    [
      "Rəqəmsal şəhər həlləri",
      "Arxiv",
      "Şəhər mühiti üçün rəqəmsal xidmətlər.",
      4,
      true,
    ],
    [
      "Yaşıl tikinti innovasiyaları",
      "Arxiv",
      "Dayanıqlı materiallar və enerji səmərəliliyi.",
      3,
      true,
    ],
  ],
  events: [
    [
      "PropTech & BIM İnnovasiya Sammiti 2026",
      "Sammit",
      "Tikinti sektorunda rəqəmsal transformasiya və startaplar.",
      1,
    ],
    [
      "İdeyadan İnvestisiyaya: Vençur Sahibkarlığı Təlimi",
      "Təlim",
      "Startap qiymətləndirilməsi və investorlarla danışıqlar.",
      0,
    ],
    [
      "FabLab 3D Prototipləmə Praktik Vorkşopu",
      "Vorkşop",
      "3D modellərin fiziki prototipə çevrilməsi.",
      4,
    ],
    [
      "FabLab · Əlavə sessiya",
      "Vorkşop",
      "3D prototipləmə üzrə praktiki məşğələ.",
      2,
      true,
    ],
  ],
  news: [
    [
      "BIM və VR Simulyasiya Mərkəzi",
      "İnfrastruktur",
      "Memarlıq tələbələri üçün rəqəmsal modelləşdirmə və virtual tur.",
      3,
    ],
    [
      "Yeni mübadilə proqramı",
      "Əməkdaşlıq",
      "Texniki universitetlərlə təcrübə mübadiləsi.",
      2,
    ],
    [
      "İnnovasiya müsabiqəsinin nəticələri",
      "Uğurlar",
      "İnkubasiya komandası prototipləmə dəstəyi əldə edib.",
      1,
    ],
  ],
  startups: [
    [
      "ArchAI",
      "Süni intellekt",
      "Memarlıq layihələndirməsinə kömək edən AI həlli.",
      "startup-team.jpg",
    ],
    [
      "EcoConcrete",
      "Yaşıl tikinti",
      "Sənaye tullantılarından kompozit tikinti materialı.",
      "startup-material.jpg",
    ],
    [
      "BuildSense IoT",
      "Əşyaların interneti",
      "Tikinti obyektlərində təhlükəsizlik və monitorinq.",
      "startup-robot.png",
    ],
    [
      "SolarTile Baku",
      "Günəş enerjisi",
      "Dam örtüyünə inteqrasiya olunan günəş plitələri.",
      "startup-solar.jpg",
    ],
  ],
  mentors: [
    [
      "Teymur Məmmədov",
      "Texnologiya · Şablon",
      "AI sistemləri və bulud arxitekturası",
    ],
    ["Aynur Hüseynova", "Marketinq", "Rəqəmsal marketinq və böyümə"],
    ["Murad Səlimov", "Dizayn və BIM", "Şəhərsalma və hesablama dizaynı"],
    ["Rəşad Vəliyev", "Biznes", "Vençur investisiyası və sahibkarlıq"],
  ],
  partners: [
    ["Elm və Təhsil Nazirliyi", "ministry.png"],
    ["İRİA", "iria.svg"],
    ["SUP VC", "sup.png"],
    ["PAŞA Holdinq", "pasha.png"],
    ["Technovate", "technovate.png"],
    ["Erasmus+ CBHE", "erasmus.png"],
    ["KOBİA", "kobia.svg"],
  ].map(([title, file]) => [title, "", "", "partner-" + file]),
  slides: [
    [
      "Universitet ideyalarını real startaplara çeviririk",
      "İnkubasiya",
      "İnkubasiya, mentorluq və prototipləmə ilə ideyanı irəli apar.",
      2,
    ],
    [
      "Memarlıqda yeni imkanlar",
      "Proqramlar",
      "Rəqəmsal layihələndirmə alətlərini kəşf et.",
      3,
    ],
    ["Birlikdə öyrənək", "Tədbirlər", "Təlim və vorkşoplarda iştirak et.", 0],
  ],
};
const seed = Object.entries(records).flatMap(([type, rows]) =>
  rows.map(([title, category, summary, image, past], i) => ({
    type,
    id: type + i,
    title,
    category,
    summary,
    image:
      "assets/" +
      (typeof image === "number"
        ? "photo" + image + ".jpg"
        : image || "mentor_placeholder.png"),
    past,
    status: "published",
    sample: true,
  })),
);
Object.assign(
  seed.find((r) => r.id === "news0"),
  {
    body: "Tələbələr memarlıq layihələrini rəqəmsal modellər üzərində araşdırıb fərqli planları müqayisə edə bilərlər.",
    titleEn: "BIM and VR Simulation Centre",
    summaryEn: "Digital modelling and virtual tours for architecture students.",
    bodyEn:
      "Students can explore architectural projects using digital models and compare different layouts.",
    categoryEn: "Infrastructure",
  },
);
const defaults = {
  title: "İdeyanı startapa çevir",
  about:
    "AzMİU İnnovativ Biznes İnkubatoru tələbələrə və universitet komandalarına ideyalarını yoxlamaq, ilk prototiplərini hazırlamaq və mentor dəstəyi ilə layihələrini inkişaf etdirməkdə kömək edir.",
  address: "Ayna Sultanova küç. 11, Bakı",
  roadmap,
  stats: [
    "Dəstəklənən startaplar",
    "Mentorlar",
    "İştirakçılar",
    "Tərəfdaşlar",
  ].map((label) => ({ label, value: "—" })),
};
export const db = (key, fallback) =>
  JSON.parse(localStorage.getItem("ibi:" + key) ?? "null") ?? fallback;
export const content = () => db("content", seed);
export const settings = () => db("settings", defaults);
export const applications = () => db("applications", []);
export function save(key, value) {
  try {
    localStorage.setItem("ibi:" + key, JSON.stringify(value));
    return true;
  } catch {
    alert("Yaddaş doludur. Daha kiçik şəkil seçin.");
    return false;
  }
}
export const live = (r) =>
  r.status === "published" ||
  (r.status === "scheduled" && Date.parse(r.date) <= Date.now());
export const esc = (v) =>
  String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
export const url = (v) => (/^https?:\/\//i.test(v || "") ? esc(v) : "");
export const photo = (v) =>
  url(v) ||
  (/^(assets\/[-\w.]+|data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+)$/.test(
    v,
  )
    ? v
    : "assets/photo2.jpg");
export const app = document.querySelector("#app"),
  dialog = document.querySelector("dialog");
export function popup(html) {
  dialog.innerHTML =
    '<button class="close" aria-label="Bağla" onclick="this.closest(\'dialog\').close()">×</button>' +
    html;
  dialog.showModal();
  dialog.scrollTop = 0;
}
export const logo =
  '<img class="logo" src="assets/ibi-footer-transparent.png" alt="İnnovativ Biznes İnkubatoru">';
export const uid = () => crypto.randomUUID();
