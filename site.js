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
  const partners = rows("partners");
  function logoRow(list, mode) {
    if (!list.length) return "";
    const logos = list
      .map(
        (r) =>
          `<img src="${photo(r.image)}" alt="${e(r.title)}" title="${e(r.title)}">`,
      )
      .join("");
    return `<div class="logo-row ${mode}" style="--duration:${Math.max(10, list.length * 3.6)}s"><div>${logos}</div><div aria-hidden="true">${logos}</div></div>`;
  }
  const middle = Math.ceil(partners.length / 2);
  return `<div class="intro"><section id="about"><div><small>Haqqımızda</small><h1>${e(s.title)}</h1><p>${e(s.about)}</p><button class="primary" data-stats>Statistikaya bax →</button></div><div><small>Nümunə göstəricilər</small><div class="grid two">${s.stats.map((x) => `<article><strong>${e(x.value)}</strong><b>${e(x.label)}</b><span>${x.value === "—" ? "Təsdiq gözlənilir" : ""}</span></article>`).join("")}</div><p class="note">Rəsmi statistika deyil, rəqəmlər təsdiqlənəndə yenilənəcək.</p></div></section></div>
<div class="banner"><div class="wrap"><div id="slider"></div><div class="shortcuts">${["programs", "startups", "events", "mentors"].map((key, i) => `<a href="#${key}">${icons[[7, 0, 8, 2][i]]}${nav[key]}</a>`).join("")}</div></div></div><div class="tint">${block("programs")}</div>
<section id="road"><h2>İnkubasiya yol xəritəsi</h2><div class="steps">${s.roadmap.map((k, i) => `<article>${icons[i]}<strong>0${i + 1}</strong><h3>${e(k)}</h3><p>${descriptions[i]}</p>${i === 3 ? '<span class="elbow">04 → 05</span>' : ""}</article>`).join("")}</div>${apply("İnkubasiyaya müraciət et")}</section>
<div class="tint">${block("startups")}</div><div class="split">${block("events")}${block("news")}</div><div class="tint">${block("mentors")}</div>
<section><h2>Tərəfdaş və əməkdaşlarımız</h2><div class="partners">${logoRow(partners, "wide")}${logoRow(partners.slice(0, middle), "narrow")}${logoRow(partners.slice(middle), "narrow")}</div></section>`;
}
const lineIcon = (path) =>
  '<svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  path +
  '"/></svg>';
const icons = [
  "M9 16C9 13 5 13 5 8a7 7 0 0 1 14 0c0 5-4 5-4 8M9 19h6m-5 3h4",
  "M9 4H5v18h14V4h-4M9 2h6v4H9zM8 13l3 3 5-6",
  "M2 21v-2a5 5 0 0 1 5-5h5a5 5 0 0 1 5 5v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M17 3a4 4 0 0 1 0 8m1 4q4 1 4 6",
  "M1 9l11-6 11 6-11 6zM5 12v5q7 6 14 0v-5m4-3v8",
  "M8 2h8M10 2v6L3 20q0 2 2 2h14q2 0 2-2L14 8V2M7 14h10",
  "M2 3h20M4 3v13h16V3m-8 13v2l-4 4m4-4 4 4",
  "M7 22V2h10v20M7 10H2v12h20V10h-5M10 6h4m-4 4h4m-4 4h4m-3 8v-4h2v4",
  "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  "M4 5h16v16H4zM8 2v6m8-6v6M4 11h16M8 15h2m4 0h2",
].map(lineIcon);
const descriptions = [
  "İdeyanı qısa təsvir et və inkubasiya üçün qeydiyyatdan keç.",
  "İdeyanın ehtiyacını və inkişaf potensialını birlikdə qiymətləndirək.",
  "Komandanı tamamla və minimum işlək məhsulunu hazırla.",
  "Mentorlarla biznes modelini və əsas bacarıqlarını inkişaf etdir.",
  "Həllini real şəraitdə və laboratoriyada sınaqdan keçir.",
  "Məhsulunu, nəticələrini və növbəti addımlarını təqdim et.",
  "Layihəni davamlı biznesə çevirmək üçün növbəti mərhələni planlaşdır.",
];
const artwork = `<svg class="art" aria-hidden="true" viewBox="0 0 570 410">
<defs><linearGradient id="prism"><stop stop-color="#75dbff"/><stop offset="1" stop-color="#e2adff"/></linearGradient>
<pattern id="mesh" width="57" height="57" patternUnits="userSpaceOnUse" x="46" y="12"><path d="M0 57V0H57" fill="none" stroke="#d1daff" opacity=".36" stroke-width="1.4"/></pattern></defs>
<path fill="url(#mesh)" d="M0 0h570v410H0z"/>
<g transform="translate(286 207)" fill="none" stroke="url(#prism)">
<g opacity=".22"><circle r="165"/><circle r="118"/><ellipse rx="264" ry="96" transform="rotate(-25)"/></g>
<g transform="rotate(-25)"><ellipse rx="246" ry="81" stroke-width="3"/>
<g fill="#b0dcff"><circle r="5"><animateMotion dur="10s" repeatCount="indefinite" path="M-246 0a246 81 0 1 1 492 0a246 81 0 1 1-492 0"/></circle><circle r="6"><animateMotion dur="10s" begin="-5s" repeatCount="indefinite" path="M-246 0a246 81 0 1 1 492 0a246 81 0 1 1-492 0"/></circle></g></g>
<g class="cube" stroke-width="2.5" stroke-linejoin="round">
<path d="M-93-54 0-110 93-60V62L0 113-93 61Z" fill="#14235f" fill-opacity=".7"/>
<path d="M-93-54 0 0 93-60 0-110Z" fill="#a5baff" fill-opacity=".18"/>
<path d="M-93-8 0-62 93-11 0 44Z" fill="url(#prism)" fill-opacity=".23"/>
<path d="M0-110V-62M0 0V113"/></g>
<path d="M-138-124h20m-10-10v20M108 126h20m-10-10v20" stroke-width="2"/>
<g fill="white"><circle cx="-156" cy="-110" r="3"/><circle cx="170" cy="80" r="3"/><circle cx="148" cy="-134" r="4"/></g></g></svg>`;
function carousel(change = 0) {
  const list = rows("slides"),
    box = document.querySelector("#slider");
  if (!box || !list.length) return;
  slide = (slide + change + list.length) % list.length;
  const r = list[slide];
  if (!box.children.length) {
    box.innerHTML =
      artwork +
      '<div class="copy"></div><aside><button aria-label="Əvvəlki" data-step="-1">‹</button><span></span><button aria-label="Növbəti" data-step="1">›</button></aside>';
    if (reduced.matches) box.querySelector("svg").pauseAnimations();
    let start;
    box.ontouchstart = (ev) => (start = ev.touches[0].clientX);
    box.ontouchend = (ev) => {
      const dx = ev.changedTouches[0].clientX - start;
      if (Math.abs(dx) > 55) carousel(dx < 0 ? 1 : -1);
    };
  }
  box.querySelector(".customSlide")?.remove();
  if (r.image && !/^assets\/photo\d\.jpg$/.test(r.image))
    box.insertAdjacentHTML(
      "afterbegin",
      `<img class="customSlide" src="${photo(r.image)}" alt="${e(r.alt)}">`,
    );
  const copy = box.querySelector(".copy");
  copy.innerHTML = `<h2>${e(r.title)}</h2><p>${e(r.summary)}</p>${url(r.link) ? '<a class="primary" href="' + url(r.link) + '">Ətraflı →</a>' : slide === 0 ? apply("İdeyanı təqdim et") : '<a class="primary" href="#' + (slide === 1 ? "programs" : "events") + '">Ətraflı →</a>'}`;
  if (!reduced.matches)
    copy.animate(
      [
        {
          opacity: 0,
          transform: "translateX(" + (change < 0 ? -24 : 24) + "px)",
        },
        { opacity: 1, transform: "none" },
      ],
      { duration: 520, easing: "ease-out" },
    );
  box.dataset.slide = slide;
  box.querySelector("aside span").innerHTML = list
    .map(
      (_, i) =>
        `<button aria-current="${slide === i}" aria-label="Slayd ${i + 1}" data-dot="${i}"></button>`,
    )
    .join("");
}
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const reveal = new IntersectionObserver((entries) =>
  entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    reveal.unobserve(target);
    if (!reduced.matches)
      target.animate(
        [
          { opacity: 0.45, transform: "translateY(15px)" },
          { opacity: 1, transform: "none" },
        ],
        {
          duration: 480,
          delay:
            (Array.from(target.parentElement.children).indexOf(target) % 4) *
            55,
          easing: "ease-out",
          fill: "backwards",
        },
      );
  }),
);
function catalog(type, filter, num) {
  const past = filter === "past",
    list = rows(type).filter((r) => !!r.past === past),
    count = Math.max(1, Math.ceil(list.length / 6)),
    page = Math.min(count, Math.max(1, parseInt(num) || 1));
  const pageLink = (n, label) =>
    `<a class="${page === n ? "primary" : "soft"}" href="#list/${type}/${past ? "past" : "active"}/${n}">${label}</a>`;
  return `<section class="catalog"><a href="#${type}">← Geri</a><h2>${sections[type]}</h2>${type !== "news" ? `<p><a class="${!past ? "primary" : "soft"}" href="#list/${type}">Aktiv</a> <a class="${past ? "primary" : "soft"}" href="#list/${type}/past">Arxiv</a></p>` : ""}${cards(list.slice((page - 1) * 6, page * 6), "three")}<div class="pages">${page > 1 ? pageLink(page - 1, "←") : ""}${Array.from({ length: count }, (_, i) => pageLink(i + 1, i + 1)).join("")}${page < count ? pageLink(page + 1, "→") : ""}</div></section>`;
}
function footer(s) {
  const links = (heading, ids) =>
    `<div class="footer-links"><h3>${heading}</h3>${ids.map((id) => `<a href="#${id}">${nav[id]}</a>`).join("")}</div>`;
  const socials = ["Instagram", "LinkedIn", "Facebook"].map((name) => {
    const href = url(s[name]);
    return href
      ? `<a href="${href}" target="_blank" rel="noopener noreferrer">${name}</a>`
      : e(name);
  });
  return `<footer>
    <div class="wrap footer-content">
      ${links("İBİ haqqında", ["about", "road", "mentors"])}
      <div class="footer-contact">
        <a href="#" aria-label="Ana səhifə">${logo}</a>
        <h3>İnnovativ Biznes İnkubatoru</h3>
        <div>${e(s.address)}</div>
        <div class="footer-email">${s.email ? `<a href="mailto:${e(s.email)}">${e(s.email)}</a>` : "Əlaqə məlumatları təsdiqlənəcək"}</div>
        <div class="socials">${socials.join(" &nbsp;·&nbsp; ")}</div>
      </div>
      ${links("Sürətli keçidlər", ["programs", "startups", "events", "news"])}
    </div>
    <div class="copyright">© AzMİU İnnovativ Biznes İnkubatoru</div>
  </footer>`;
}
function render() {
  clearInterval(timer);
  const s = settings(),
    [route, type, filter, num] = location.hash.slice(1).split("/"),
    listing = route === "list" && Object.hasOwn(buttons, type);
  app.innerHTML = `<header><div class="utility wrap"><a href="https://azmiu.edu.az/" target="_blank" rel="noopener">AzMİU ↗</a><div>AZ &nbsp;/&nbsp; <a href="#english" data-english>EN</a></div></div><a class="brands" href="#"><img src="header.png" alt="AzMİU · İnnovativ Biznes İnkubatoru · AzUAC INNOHUB">${logo}</a></header><nav><div class="wrap"><button id="menu" aria-label="Menyu">☰</button><div class="links">${Object.entries(
    nav,
  )
    .map(([k, v]) => `<a href="#${k}">${v}</a>`)
    .join(
      "",
    )}</div>${apply()}</div></nav><main>${listing ? catalog(type, filter, num) : home(s)}</main>${footer(s)}`;
  if (!listing) {
    reveal.disconnect();
    document
      .querySelectorAll("main section:not(#about) article,.shortcuts a")
      .forEach((el) => reveal.observe(el));
    carousel();
    timer = setInterval(() => {
      if (
        !reduced.matches &&
        !document.hidden &&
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
  const link = event.target.closest("a");
  if (link) document.querySelector(".links")?.classList.remove("open");
  if (link?.hasAttribute("data-english")) {
    event.preventDefault();
    const translated = content().filter(
      (r) => live(r) && r.titleEn && r.bodyEn,
    );
    popup(
      "<h2>Available in English</h2>" +
        (translated
          .map(
            (r) =>
              `<button data-lang="${r.id}" data-en="true">${e(r.titleEn)} →</button>`,
          )
          .join(" ") || "<p>No translations yet.</p>"),
    );
    return;
  }
  const b = event.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if (b.id === "menu")
    document.querySelector(".links").classList.toggle("open");
  if (d.step) carousel(+d.step);
  if ("dot" in d) {
    carousel(Number(d.dot) - slide);
    document
      .querySelector('[data-dot="' + slide + '"]')
      .focus({ preventScroll: true });
  }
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
window.onhashchange = () => {
  const id = location.hash.slice(1);
  if (document.querySelector("#about") && (!id || Object.hasOwn(nav, id))) {
    if (id) document.getElementById(id)?.scrollIntoView();
    else scrollTo(0, 0);
  } else render();
};
window.onstorage = render;
render();
