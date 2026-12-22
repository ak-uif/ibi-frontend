import {
  app,
  dialog,
  sections,
  content,
  settings,
  applications,
  live,
  save,
  esc as e,
  photo,
  url,
  logo,
  popup,
  uid,
} from "./data.js";
const nav = {
  about: "Haqqımızda",
  programs: "Proqramlar",
  road: "Yol xəritəsi",
  startups: "Startaplar",
  events: "Tədbirlər",
  news: "Xəbərlər",
  mentors: "Mentorlar",
};
const buttons = {
  programs: "Bütün proqramlara bax",
  news: "Bütün xəbərlərə bax",
  events: "Bütün tədbirlərə bax",
};
let slide = 0,
  timer;
const rows = (type) => content().filter((r) => r.type === type && live(r));
const apply = (label = "Müraciət et", id = "incubation") =>
  `<button class="primary" data-apply="${id}">${label}</button>`;
function card(r) {
  return `<article class="${r.type}"><img src="${photo(r.image)}" alt="${e(r.alt)}"><small>${e(r.category)}</small><h3>${e(r.title)}</h3><p>${e(r.summary)}</p><button data-detail="${r.id}">Ətraflı →</button></article>`;
}
function cards(list, cls = "") {
  return list.length
    ? `<div class="grid ${cls}">${list.map(card).join("")}</div>`
    : "<p>Hazırda məlumat yoxdur.</p>";
}
function block(type) {
  let list = rows(type),
    past = list.filter((r) => r.past);
  return `<section id="${type}"><h2>${type === "mentors" ? "Mentorlar · Nümunə profillər" : type === "startups" ? "Seçilmiş startaplarımız" : sections[type]}</h2>${cards(list.filter((r) => !r.past).slice(0, ["events", "news"].includes(type) ? 3 : 4), "featured")}${type === "programs" && past.length ? '<div class="past"><h3>Keçmiş proqramlar</h3>' + cards(past.slice(0, 3), "three") + "</div>" : ""}${buttons[type] ? `<a class="primary" href="#list/${type}">${buttons[type]} →</a>` : type === "mentors" ? apply("Mentor kimi qoşul", "mentor") : ""}</section>`;
}
function home(s) {
  const partners = rows("partners").map(
    (r) =>
      `<img src="${photo(r.image)}" alt="${e(r.title)}" title="${e(r.title)}">`,
  );
  return `<section id="about"><div><small>HAQQIMIZDA</small><h1>${e(s.title)}</h1><p>${e(s.about)}</p><button class="primary" data-stats>Statistikaya bax ↗</button></div><div><small>Nümunə göstəricilər</small><div class="grid two">${s.stats.map((x) => `<article><strong>${e(x.value)}</strong>${e(x.label)}</article>`).join("")}</div></div></section>
<div class="wrap"><div id="slider"></div></div><div class="tint">${block("programs")}</div>
<section id="road"><h2>İnkubasiya yol xəritəsi</h2><div class="steps">${s.roadmap.map((k, i) => `<article><strong>0${i + 1}</strong><h3>${e(k)}</h3><p>${["İdeyanı qısa təsvir et və qeydiyyatdan keç.", "İnkişaf potensialını birlikdə qiymətləndirək.", "Komandanı tamamla və ilk məhsulunu hazırla.", "Mentorlarla biznes modelini inkişaf etdir.", "Həllini laboratoriyada sınaqdan keçir.", "Nəticələrini və növbəti addımlarını təqdim et.", "Davamlı biznesə keçidi planlaşdır."][i]}</p></article>`).join("")}</div>${apply("İnkubasiyaya müraciət et")}</section>
<div class="tint">${block("startups")}</div><div class="split">${block("events")}${block("news")}</div><div class="tint">${block("mentors")}</div>
<section><h2>Tərəfdaş və əməkdaşlarımız</h2><div class="partners">${[partners.slice(0, 4), partners.slice(4)].map((row) => `<div>${row.join("") + row.join("")}</div>`).join("")}</div></section>`;
}
function carousel(change = 0) {
  const list = rows("slides"),
    box = document.querySelector("#slider");
  if (!list.length || !box) return;
  slide = (slide + change + list.length) % list.length;
  const r = list[slide];
  box.innerHTML = `<img src="${photo(r.image)}" alt="${e(r.alt)}"><div><small>${e(r.category)}</small><h2>${e(r.title)}</h2><p>${e(r.summary)}</p>${url(r.link) ? '<a class="primary" href="' + url(r.link) + '">Ətraflı →</a>' : apply()}</div><aside><button aria-label="Əvvəlki" data-step="-1">←</button> ${slide + 1} / ${list.length} <button aria-label="Növbəti" data-step="1">→</button></aside>`;
}
function catalog(type, filter, num) {
  const past = filter === "past",
    list = rows(type).filter((r) => !!r.past === past),
    count = Math.max(1, Math.ceil(list.length / 6)),
    page = Math.min(count, Math.max(1, parseInt(num) || 1));
  const pageLink = (n, label) =>
    `<a class="${page === n ? "primary" : "soft"}" href="#list/${type}/${past ? "past" : "active"}/${n}">${label}</a>`;
  return `<section class="catalog"><a href="#${type}">← Geri</a><h2>${sections[type]}</h2>${type !== "news" ? `<p><a class="${!past ? "primary" : "soft"}" href="#list/${type}">Aktiv</a> <a class="${past ? "primary" : "soft"}" href="#list/${type}/past">Arxiv</a></p>` : ""}${cards(list.slice((page - 1) * 6, page * 6), "three")}<div class="pages">${page > 1 ? pageLink(page - 1, "←") : ""}${Array.from({ length: count }, (_, i) => pageLink(i + 1, i + 1)).join("")}${page < count ? pageLink(page + 1, "→") : ""}</div></section>`;
}
function render() {
  clearInterval(timer);
  const s = settings(),
    [route, type, filter, num] = location.hash.slice(1).split("/"),
    listing = route === "list" && Object.hasOwn(buttons, type);
  app.innerHTML = `<header><div class="wrap"><a href="#">${logo}</a><span>Azərbaycan Memarlıq və İnşaat Universiteti</span></div></header><nav><div class="wrap"><button id="menu" aria-label="Menyu">☰</button><div class="links">${Object.entries(
    nav,
  )
    .map(([k, v]) => `<a href="#${k}">${v}</a>`)
    .join(
      "",
    )}</div>${apply()}</div></nav><main>${listing ? catalog(type, filter, num) : home(s)}</main><footer>${logo}<h3>İnnovativ Biznes İnkubatoru</h3>${e(s.address)}<p>${e(s.email)}</p><small>İBİ · Nümunə məzmun</small></footer>`;
  if (!listing) {
    carousel();
    timer = setInterval(() => {
      if (
        !dialog.open &&
        !document.querySelector("#slider:hover, #slider:focus-within")
      )
        carousel(1);
    }, 7000);
  }
  if (nav[route]) document.getElementById(route)?.scrollIntoView();
  else scrollTo(0, 0);
}
function detail(id, en = false) {
  const r = content().find((x) => x.id === id && live(x));
  if (!r) return;
  const localized = (k) => e(en ? r[k + "En"] || r[k] : r[k]);
  popup(
    `<img class="cover ${r.type}" src="${photo(r.image)}" alt="${localized("alt")}"><small>${localized("category")}${r.sample ? " · Nümunə" : ""}</small>${r.titleEn && r.bodyEn ? ` <button data-lang="${id}" data-en="${!en}">${en ? "AZ" : "EN"}</button>` : ""}<h2>${localized("title")}</h2><p>${localized("summary")}</p><p class="prose">${localized("body")}</p><p>${e(r.info)}</p>${url(r.link) ? '<a class="primary" href="' + url(r.link) + '">Sayta keç ↗</a>' : ""}${["programs", "events"].includes(r.type) ? (r.past || r.closed ? "<b>Qeydiyyat başa çatıb</b>" : apply(r.type === "events" ? "Qeydiyyatdan keç" : "Proqrama müraciət et", id)) : ""}`,
  );
}
function form(id) {
  const item = content().find((r) => r.id === id),
    title =
      item?.title ||
      (id === "mentor" ? "Mentor kimi qoşul" : "İnkubasiya müraciəti");
  const fields =
    id === "mentor"
      ? ["Şirkət və vəzifə", "İxtisaslaşma sahəsi", "LinkedIn", "Bioqrafiya"]
      : id === "incubation"
        ? ["İdeyanın adı", "Hazırkı mərhələ", "Qısa təsvir"]
        : item?.type === "events"
          ? ["İştirak formatı"]
          : ["Universitet / ixtisas"];
  popup(
    `<h2>${e(title)}</h2><p>Demo · Yalnız sınaq məlumatı daxil et. Məlumat bu brauzerdə qalır.</p><form>${["Ad və soyad", "E-poçt", "Telefon", ...fields].map((k) => `<label>${k}${k === "İştirak formatı" ? '<select name="format"><option>Əyani</option><option>Onlayn</option></select>' : `<input required name="${k}" type="${k === "E-poçt" ? "email" : k === "LinkedIn" ? "url" : "text"}">`}</label>`).join("")}<button class="primary">Göndər</button></form>`,
  );
  dialog.querySelector("form").onsubmit = (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    if (
      save("applications", [
        {
          id: uid(),
          title,
          data,
          status: "Yeni",
          date: new Date().toLocaleDateString("az"),
        },
        ...applications(),
      ])
    )
      popup(
        "<h2>Sınaq müraciəti saxlanıldı</h2><p>Admin panelində “Müraciətlər” bölməsinə baxa bilərsən.</p>",
      );
  };
}
document.onclick = (event) => {
  const b = event.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if (b.id === "menu")
    document.querySelector(".links").classList.toggle("open");
  if (d.step) carousel(+d.step);
  if (d.detail) detail(d.detail);
  if (d.lang) detail(d.lang, d.en === "true");
  if (d.apply) form(d.apply);
  if ("stats" in d)
    popup(
      "<h2>Nümunə göstəricilər</h2>" +
        settings()
          .stats.map((x) => "<p>" + e(x.label) + " · " + e(x.value) + "</p>")
          .join(""),
    );
};
window.onhashchange = render;
window.onstorage = render;
render();
