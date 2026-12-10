(function () {
  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* 아래 글은 모두 공약집 원문 그대로입니다(data.js). 굵은 글씨(<b>)도 공약집 표시를 따릅니다. */
  const ps = (arr) => arr.map((t) => `<p>${t}</p>`).join("");
  const NO = { 첫째: 1, 둘째: 2, 셋째: 3, 넷째: 4, 다섯째: 5 };

  /* 첫 화면 아래: 만들어 나갈 서울시립대의 모습 */
  $("#shapeTitle").innerHTML = S.vision.title.map(esc).join("<br>");
  $("#shapeRows").innerHTML = S.vision.items.map((v) =>
    `<li class="lr"><span class="ol-n num">${NO[v.ord]}</span><a href="#v-${NO[v.ord]}">${esc(v.key)}</a></li>`).join("");

  /* 드리는 말씀 */
  $("#hello").textContent = S.hello;
  $("#intro").innerHTML = ps(S.intro);
  const olist = (arr, pre) => arr.map((v) =>
    `<li class="lr" id="${pre}-${NO[v.ord]}"><span class="ol-n num">${NO[v.ord]}</span>
      <div><h4 class="ol-h">${v.head ? `<small>${esc(v.ord)},</small> ${esc(v.head)}` : esc(v.key)}</h4><div class="ol-b">${ps(v.head ? v.body : [v.ord + ", " + v.body[0]].concat(v.body.slice(1)))}</div></div></li>`).join("");
  $("#principles").innerHTML = olist(S.principles, "p");
  $("#coreTitle").textContent = S.coreTitle;
  $("#coreLead").innerHTML = S.coreLead;
  $("#core").innerHTML = olist(S.core, "c");
  $("#outro").innerHTML = ps(S.outro);
  $("#sign").innerHTML = esc(S.sign).replace("최 원 석", "<strong>최 원 석</strong>");

  /* 비전 */
  $("#vSlogan").innerHTML = S.vision.slogan.map(esc).join("<br>");
  $("#vSub").innerHTML = S.vision.sub.map(esc).join("<br>");
  $("#vMotto").textContent = S.vision.motto;
  $("#vLine").textContent = S.vision.line;
  $("#vTitle").textContent = S.vision.title.join(" ");
  $("#vLead").innerHTML = ps(S.vision.lead);
  $("#vItems").innerHTML = olist(S.vision.items, "v");

  /* 주요 경력사항 */
  $("#careerCols").innerHTML = S.career.map((c) =>
    `<div class="cr${c.dated ? " cr-d" : ""}"><h4>${esc(c.h)}</h4><ul>${c.items.map((i) =>
      c.dated ? `<li><span>${esc(i[0])}</span><span>${esc(i[1])}</span></li>` : `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("");

  /* 비전체계: 공약집 인포그래픽의 글을 표로 옮긴 것(그림 아님). 실천 과제를 누르면 해당 공약으로 간다 */
  const V = S.system, lab = (i, r) => `<p class="vs-l vs-r${r}">${esc(V.labels[i])}</p>`;
  $("#vsys").innerHTML = lab(0, 1) + `<p class="vs-vision vs-r1">${esc(V.vision)}</p>` +
    lab(1, 2) + `<p class="vs-goal vs-r2">${esc(V.goal)}</p>` +
    lab(2, 3) + lab(3, 4) + lab(4, 5) + lab(5, 6) +
    V.cols.map((c, i) => `<div class="vs-col" style="--c:${c.color};grid-column:${i + 2}">
      <a class="vs-f" href="#f-${c.id}"><strong>${esc(c.name)}</strong>${c.tag ? `<span>${esc(c.tag)}</span>` : ""}</a>
      <p class="vs-g">${esc(c.goal)}</p>
      <p class="vs-s">${c.strategy.map(esc).join("<br>")}</p>
      <ul class="vs-k">${c.tasks.map((t) => `<li><a href="#${c.id}-${t[1]}">${esc(t[0])}</a></li>`).join("")}</ul></div>`).join("") +
    lab(6, 7) + `<div class="vs-lead vs-r7"><p class="vs-motto">${esc(V.motto)}</p><div class="vs-p">${V.principles.map((x) =>
      `<p><strong>${esc(x[0])}</strong><span>${esc(x[1])}</span></p>`).join("")}</div></div>`;

  /* 공약: 왼쪽은 분야 소개(따라 내려옴), 오른쪽은 번호 붙은 공약 */
  $("#chips").innerHTML = S.fields.map((f) => `<a href="#f-${f.id}" style="--c:${f.color}">${esc(f.name)}<small>${f.items.length}</small></a>`).join("");
  $("#chapters").innerHTML = S.fields.map((f) =>
    `<article class="chapter" id="f-${f.id}" style="--c:${f.color}">
      <header class="ch-head"><div class="ch-panel"><p class="ch-no">${f.letter}.</p><h3>${esc(f.name)}</h3>
          <p class="ch-title">${f.title.map(esc).join("<br>")}</p>${f.tag ? `<p class="ch-who">[${esc(f.tag)}]</p>` : ""}</div>
        <img class="ch-img" src="${f.img}" alt="" loading="lazy"></header>
      <p class="ch-lead">${f.lead}</p>
      <div class="ch-body">
        <ol class="ch-toc">${f.items.map((it) => `<li><a href="#${f.id}-${it.n}"><span class="num">${it.n}</span>${esc(it.t)}</a></li>`).join("")}</ol>
        <ol class="ledger plist">${f.items.map((it) => `
          <li class="pl" id="${f.id}-${it.n}"><span class="pl-n num">${it.n}</span>
            <div><h4 class="pl-t">${esc(it.t)}</h4>
              <ul class="pl-b">${it.points.map((p) => `<li${p.m ? ` class="mk"><i>${p.m}</i>` : ">"}${p.h}</li>`).join("")}</ul>
              <button class="fig fig-wide" data-fig="${it.fig}" data-cap="${esc(f.name)} ${it.n}. ${esc(it.t)}"><img src="${it.fig}" alt="${esc(it.t)} 인포그래픽" loading="lazy"><span>도표 크게 보기</span></button>
            </div></li>`).join("")}
        </ol>
      </div>
    </article>`).join("");

  /* 요약표 */
  $("#sumTitle").innerHTML = `<small>${esc(S.summaryTitle[0])}</small>${esc(S.summaryTitle[1])}`;
  $("#sumTable").innerHTML = `<thead><tr>${S.summaryHead.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>` +
    S.summary.map((r) => `<tr style="--c:${r.color}"><td><a href="#f-${r.id}"><i class="num">${esc(r.no)}</i>${esc(r.name)}<small>${esc(r.key)}</small></a></td><td>${r.strategy.map(esc).join("<br>")}</td><td><ul>${r.tasks.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></td></tr>`).join("") + "</tbody>";

  /* 카드뉴스 */
  const cn = window.CARDNEWS || [];
  $("#decks").innerHTML = cn.length ? cn.map((c, i) =>
    `<div class="deck" style="--c:${c.color}"><div><h4>${esc(c.title)}</h4><p>${c.slides.length}장</p></div>
      <div class="strip">${c.slides.map((s, j) => `<button data-cn="${i}" data-i="${j}" aria-label="${esc(c.title)} ${j + 1}번째 카드"><img src="${s}" alt="" loading="lazy"></button>`).join("")}</div></div>`).join("")
    : `<p>카드뉴스를 준비하고 있습니다.</p>`;

  /* 크게 보기 */
  const lb = $("#lb"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
  let set = [], idx = 0, last = null;
  function show() { lbImg.src = set[idx].src; lbCap.textContent = set[idx].cap + (set.length > 1 ? ` (${idx + 1}/${set.length})` : ""); $("#lbPrev").hidden = $("#lbNext").hidden = set.length < 2; }
  function open(s, i, wide) { last = document.activeElement; set = s; idx = i || 0; lb.classList.toggle("wide", !!wide); show(); lb.hidden = false; document.body.style.overflow = "hidden"; $("#lbX").focus(); }
  function close() { lb.hidden = true; document.body.style.overflow = ""; if (last) last.focus(); }
  document.addEventListener("click", (e) => {
    const f = e.target.closest("[data-fig]");
    if (f) return open([{ src: f.dataset.fig, cap: f.dataset.cap }], 0, true);
    const c = e.target.closest("[data-cn]");
    if (c) { const d = cn[+c.dataset.cn]; open(d.slides.map((s) => ({ src: s, cap: d.title })), +c.dataset.i); }
  });
  $("#lbX").onclick = close;
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  $("#lbPrev").onclick = () => { idx = (idx - 1 + set.length) % set.length; show(); };
  $("#lbNext").onclick = () => { idx = (idx + 1) % set.length; show(); };
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") $("#lbPrev").click();
    if (e.key === "ArrowRight") $("#lbNext").click();
  });

  /* 좁은 화면 메뉴 */
  const nav = $("#nav"), nb = $("#navBtn");
  nb.onclick = () => nb.setAttribute("aria-expanded", nav.classList.toggle("open"));
  nav.addEventListener("click", (e) => { if (e.target.tagName === "A") { nav.classList.remove("open"); nb.setAttribute("aria-expanded", false); } });

  /* 현재 위치 표시 */
  const secs = ["about", "vision", "career", "pledges", "summary", "media"].map((id) => document.getElementById(id));
  const chs = S.fields.map((f) => document.getElementById("f-" + f.id));
  function mark() {
    const y = scrollY + 140;
    let cur = null; secs.forEach((s) => { if (s.offsetTop <= y) cur = s.id; });
    nav.querySelectorAll("a").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + cur));
    let cc = null; chs.forEach((s) => { if (s.offsetTop <= y + 60) cc = s.id; });
    document.querySelectorAll("#chips a").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + cc));
  }
  addEventListener("scroll", mark, { passive: true }); mark();
})();

/* 본편 영상: 누르면 그 자리에서 재생한다. 파일로 연 경우에는 유튜브로 넘어간다. */
(function () {
  const a = document.getElementById("filmPlay");
  if (!a || !/^https?:$/.test(location.protocol)) return;
  a.addEventListener("click", function (e) {
    e.preventDefault();
    const f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + a.dataset.yt + "?autoplay=1&rel=0&playsinline=1";
    f.title = "최원석의 약속 – 본편";
    f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    f.referrerPolicy = "strict-origin-when-cross-origin";
    f.allowFullscreen = true;
    const box = document.createElement("div");
    box.className = "film-play";
    box.appendChild(f);
    a.replaceWith(box);
  });
})();
