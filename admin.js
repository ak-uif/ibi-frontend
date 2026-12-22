import {
  app,
  dialog,
  sections,
  settings,
  content,
  applications,
  save,
  esc as e,
  photo,
  logo,
  popup,
  uid,
  live,
} from "./data.js";
const menu = {
  home: "İcmal",
  news: "Xəbərlər",
  events: "Tədbirlər",
  programs: "Proqramlar",
  requests: "Müraciətlər",
  mentors: "Mentorlar",
  startups: "Startaplar",
  partners: "Tərəfdaşlar",
  slides: "Slayder",
  settings: "Sayt ayarları",
};
const states = {
  draft: "Qaralama",
  published: "Dərcdə",
  scheduled: "Planlanıb",
  archive: "Arxiv",
};
const field = (name, label, value = "", type = "text") =>
  `<label>${label}${type === "area" ? `<textarea name="${name}">${e(value)}</textarea>` : `<input name="${name}" type="${type}" value="${e(value)}">`}</label>`;
const select = (name, label, list, val) =>
  `<label>${label}<select name="${name}">${Object.entries(list)
    .map(
      ([k, v]) =>
        `<option value="${k}" ${val === k ? "selected" : ""}>${v}</option>`,
    )
    .join("")}</select></label>`;
const action = (name, label, cls = "") =>
  `<button type="button" class="${cls}" data-action="${name}">${label}</button>`;
let route;
function render() {
  if (!sessionStorage.ibiDemo) {
    app.innerHTML = `<div class="login"><div class="loginArt"><b>İBİ &nbsp; / &nbsp; İdarə paneli</b><svg viewBox="0 0 480 480" aria-hidden="true">${Array.from({ length: 30 }, (_, i) => `<ellipse cx="240" cy="240" rx="209" ry="104" stroke="#c5baff" stroke-opacity=".6" fill="none" transform="rotate(${6 * i} 240 240)"/>`).join("")}<circle cx="240" cy="31" r="7" fill="#c5baff"/></svg><span>© İBİ · Məzmunun idarə edilməsi</span></div><article><h1>Admin girişi</h1><p>Demo rejimi · Sınaq hesabı hazırdır. Real şifrə daxil etmə.</p><form>${field("user", "İstifadəçi adı", "demo")}${field("pass", "Şifrə", "demo", "password")}<button class="primary">Daxil ol →</button><p role="alert"></p></form><a href="./">← Sayta qayıt</a></article></div>`;
    const password = app.querySelector("[name=pass]");
    password.parentElement.insertAdjacentHTML(
      "beforeend",
      '<button type="button" class="eye" aria-label="Şifrəni göstər" aria-pressed="false"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 12Q12-4 22 12Q12 28 2 12Z"/><circle cx="12" cy="12" r="3"/></svg></button>',
    );
    app.querySelector(".eye").onclick = function () {
      password.type = password.type === "text" ? "password" : "text";
      this.setAttribute("aria-pressed", password.type === "text");
      this.setAttribute(
        "aria-label",
        password.type === "text" ? "Şifrəni gizlət" : "Şifrəni göstər",
      );
    };
    app.querySelector("form").onsubmit = (ev) => {
      ev.preventDefault();
      const f = ev.target;
      if (f.user.value === "demo" && f.pass.value === "demo") {
        sessionStorage.ibiDemo = "yes";
        render();
      } else
        f.querySelector("p").textContent =
          "Demo hesabı üçün hər iki xanaya demo yazın.";
    };
    return;
  }
  route = location.hash.slice(1) || "home";
  if (!Object.hasOwn(menu, route)) route = "home";
  app.innerHTML = `<header><div class="wrap">${logo}<b>İdarə paneli</b><a href="./" target="_blank">Sayta bax ↗</a>${action("out", "Çıxış")}</div></header><div class="layout"><aside>${Object.entries(
    menu,
  )
    .map(
      ([k, v]) =>
        `<a href="#${k}" class="${route === k ? "active" : ""}">${v}</a>`,
    )
    .join(
      "",
    )}</aside><main><small>DEMO · BU BRAUZERDƏ SAXLANIR</small><div class="bar"><h1>${menu[route]}</h1>${sections[route] ? action("new", "+ Əlavə et", "primary") : route === "home" ? action("new", "+ Xəbər əlavə et", "primary") : route === "requests" ? action("csv", "CSV yüklə") : ""}</div><div id="body"></div></main></div>`;
  const body = document.querySelector("#body");
  if (route === "settings") return config(body);
  if (route === "requests" || route === "home") {
    const records = content();
    body.innerHTML =
      (route === "home"
        ? '<div class="grid">' +
          [
            [
              "Yeni müraciət",
              applications().filter((x) => x.status === "Yeni").length,
            ],
            ["Dərcdə", records.filter(live).length],
            ["Qaralama", records.filter((r) => r.status === "draft").length],
            [
              "EN gözləyir",
              records.filter((r) => r.type === "news" && !r.bodyEn).length,
            ],
          ]
            .map(([k, v]) => `<article>${k}<strong>${v}</strong></article>`)
            .join("") +
          "</div><h2>Son müraciətlər</h2>"
        : "") +
      "<article>" +
      (applications()
        .slice(0, route === "home" ? 5 : undefined)
        .map(
          (r) =>
            `<div class="row"><b>${e(r.title)}</b><span>${e(r.data["Ad və soyad"])}</span><span>${r.date} · ${e(r.status)}</span>${action("request/" + r.id, "Bax")}</div>`,
        )
        .join("") || "Hələ müraciət yoxdur.") +
      "</article>";
    return;
  }
  body.innerHTML = `<article><div class="filters">${field("search", "Axtarış")}${select("status", "Status", { "": "Hamısı", ...states }, "")}</div><div id="results"></div></article>`;
  const filter = () => {
    const query = body.querySelector("input").value.toLocaleLowerCase("az"),
      state = body.querySelector("select").value;
    document.querySelector("#results").innerHTML =
      content()
        .filter(
          (r) =>
            r.type === route &&
            (!state || state === r.status) &&
            (r.title + " " + (r.titleEn || ""))
              .toLocaleLowerCase("az")
              .includes(query),
        )
        .map(
          (r) =>
            `<div class="row"><img src="${photo(r.image)}" alt=""><b>${e(r.title)}</b><span>${r.titleEn ? "AZ · EN" : "AZ"}</span><small>${states[r.status]}</small>${action("edit/" + r.id, "Redaktə")}${action("archive/" + r.id, r.status === "archive" ? "Bərpa et" : "Arxivlə")}</div>`,
        )
        .join("") || "Nəticə yoxdur.";
  };
  body.oninput = filter;
  filter();
}
function config(body) {
  const s = settings();
  body.innerHTML = `<form class="panel">${field("title", "Başlıq", s.title)}${field("about", "Haqqımızda", s.about, "area")}<h3>Əlaqə və sosial şəbəkələr</h3>${field("address", "Ünvan", s.address)}${field("email", "Əlaqə e-poçtu", s.email, "email")}${["Instagram", "LinkedIn", "Facebook"].map((name) => field(name, name + " linki", s[name], "url")).join("")}<h3>Yol xəritəsi</h3>${s.roadmap.map((v, i) => field("step" + i, "Mərhələ " + (i + 1), v)).join("")}<h3>Nümunə göstəricilər</h3>${s.stats.map((v, i) => field("stat" + i, v.label, v.value)).join("")}<button class="primary">Yadda saxla</button> <output></output></form>`;
  body.querySelector("form").onsubmit = (ev) => {
    ev.preventDefault();
    const d = Object.fromEntries(new FormData(ev.target));
    if (
      save("settings", {
        ...d,
        roadmap: s.roadmap.map((_, i) => d["step" + i]),
        stats: s.stats.map((v, i) => ({ ...v, value: d["stat" + i] })),
      })
    )
      ev.target.querySelector("output").value = "Saxlanıldı";
  };
}
function editor(r) {
  const pane = (lang) =>
    `<div data-pane="${lang}" ${lang ? "hidden" : ""}>${[
      ["title", "Başlıq / ad"],
      ["category", "Kateqoriya"],
      ["summary", "Qısa təsvir"],
      ["body", "Tam mətn"],
      ["alt", "Şəkil təsviri"],
    ]
      .map(([k, v]) =>
        field(k + lang, v, r[k + lang], k === "body" ? "area" : "text"),
      )
      .join("")}</div>`;
  popup(
    `<h2>${sections[r.type]} · ${r.title ? "Redaktə" : "Yeni qeyd"}</h2><form><div class="edit"><div><div class="tabs">${action("az", "Azərbaycan dili", "active")}${action("en", "English")}</div>${pane("")}${pane("En")}</div><div><h3>Dərc parametrləri</h3>${select("status", "Status", states, r.status)}${field("date", "Dərc vaxtı · yerli vaxt", r.date, "datetime-local")}${field("link", "Sayt ünvanı", r.link, "url")}<img class="thumb" src="${photo(r.image)}" alt=""><label>Üz qabığı<input type="file" accept="image/png,image/jpeg,image/webp"></label>${["events", "programs"].includes(r.type) ? field("info", "Tarix, məkan və müddət", r.info) + '<label><input name="past" type="checkbox" ' + (r.past ? "checked" : "") + '> Keçmiş</label><label><input name="closed" type="checkbox" ' + (r.closed ? "checked" : "") + "> Qeydiyyat bağlıdır</label>" : ""}</div></div><p role="alert"></p>${action("preview", "Önbaxış")} <button class="primary">Yadda saxla</button></form><div id="preview" hidden></div>`,
  );
  const f = dialog.querySelector("form"),
    preview = dialog.querySelector("#preview"),
    error = f.querySelector("p");
  let image = r.image,
    lang = "",
    loading = false;
  f.querySelector("[type=file]").onchange = (ev) => {
    const file = ev.target.files[0];
    if (!file) return;
    if (
      !["image/png", "image/jpeg", "image/webp"].includes(file.type) ||
      file.size > 1500000
    ) {
      error.textContent = "PNG, JPEG və ya WebP seçin, maksimum 1,5 MB.";
      ev.target.value = "";
      return;
    }
    const reader = new FileReader();
    loading = true;
    reader.onload = () => {
      image = reader.result;
      f.querySelector("img").src = image;
      error.textContent = "";
    };
    reader.onerror = () => (error.textContent = "Şəkil oxunmadı");
    reader.onloadend = () => (loading = false);
    reader.readAsDataURL(file);
  };
  dialog.onclick = (ev) => {
    const a = ev.target.dataset.action;
    if (a === "az" || a === "en") {
      lang = a === "az" ? "" : "En";
      f.querySelectorAll("[data-pane]").forEach(
        (p) => (p.hidden = p.dataset.pane !== lang),
      );
      f.querySelectorAll(".tabs button").forEach((b) =>
        b.classList.toggle("active", b.dataset.action === a),
      );
    }
    if (a === "preview") {
      const d = new FormData(f);
      preview.innerHTML = `<img class="cover" src="${photo(image)}" alt=""><h2>${e(d.get("title" + lang))}</h2><p>${e(d.get("summary" + lang))}</p><p class="prose">${e(d.get("body" + lang))}</p>${action("back", "Redaktəyə qayıt")}`;
      preview.hidden = false;
      f.hidden = true;
      dialog.scrollTop = 0;
    }
    if (a === "back") {
      f.hidden = false;
      preview.hidden = true;
    }
  };
  f.onsubmit = (ev) => {
    ev.preventDefault();
    const d = Object.fromEntries(new FormData(f));
    if (loading || !d.title.trim())
      return (error.textContent =
        "Şəklin yüklənməsini gözləyin və Azərbaycan dilində başlığı yazın.");
    if (d.status === "scheduled" && !(Date.parse(d.date) > Date.now()))
      return (error.textContent = "Gələcək tarix seçin.");
    if (
      r.type === "news" &&
      ["scheduled", "published"].includes(d.status) &&
      (!d.body.trim() || !!d.titleEn.trim() !== !!d.bodyEn.trim())
    )
      return (error.textContent =
        "Xəbərin başlığını və tam mətnini hər seçilmiş dildə doldurun.");
    const records = content(),
      next = { ...r, ...d, image, past: !!d.past, closed: !!d.closed },
      index = records.findIndex((x) => x.id === r.id);
    if (index === -1) records.unshift(next);
    else records[index] = next;
    if (save("content", records)) {
      dialog.close();
      location.hash = r.type;
      render();
    }
  };
}
dialog.onclose = () => (dialog.onclick = null);
app.onclick = (ev) => {
  const [a, id] = (ev.target.closest("button")?.dataset.action || "").split(
    "/",
  );
  if (a === "out") {
    sessionStorage.removeItem("ibiDemo");
    render();
  }
  if (a === "new")
    editor({
      id: uid(),
      type: route === "home" ? "news" : route,
      status: "draft",
    });
  if (a === "edit") editor(content().find((x) => x.id === id));
  if (a === "archive") {
    const list = content(),
      r = list.find((x) => x.id === id);
    r.status = r.status === "archive" ? "draft" : "archive";
    if (save("content", list)) render();
  }
  if (a === "request") {
    const list = applications(),
      r = list.find((x) => x.id === id);
    popup(
      "<h2>" +
        e(r.title) +
        "</h2>" +
        Object.entries(r.data)
          .map(([k, v]) => "<p><b>" + e(k) + "</b> · " + e(v) + "</p>")
          .join("") +
        "<form>" +
        select(
          "status",
          "Status",
          Object.fromEntries(
            ["Yeni", "Baxılır", "Qəbul edilib", "İmtina", "Arxiv"].map((v) => [
              v,
              v,
            ]),
          ),
          r.status,
        ) +
        field("note", "Daxili qeyd", r.note, "area") +
        '<button class="primary">Yadda saxla</button></form>',
    );
    dialog.querySelector("form").onsubmit = (event) => {
      event.preventDefault();
      Object.assign(r, Object.fromEntries(new FormData(event.target)));
      if (save("applications", list)) {
        dialog.close();
        render();
      }
    };
  }
  if (a === "csv") {
    const list = applications().map((r) => ({
      Tarix: r.date,
      Mövzu: r.title,
      Status: r.status,
      ...r.data,
      Qeyd: r.note,
    }));
    const cols = [...new Set(list.flatMap(Object.keys))];
    if (!cols.length) return alert("Müraciət yoxdur.");
    const csv = [cols, ...list.map((r) => cols.map((k) => r[k]))]
      .map((row) =>
        row
          .map(
            (v) =>
              '"' +
              String(v ?? "")
                .replace(/^([\s]*[=+@-])/, "'$1")
                .replaceAll('"', '""') +
              '"',
          )
          .join(","),
      )
      .join("\r\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob(["\ufeff" + csv], { type: "text/csv" }),
    );
    link.download = "muracietler.csv";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }
};
window.onhashchange = render;
window.onstorage = () => {
  if (!dialog.open) render();
};
render();
