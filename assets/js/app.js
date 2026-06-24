/* ===========================================================
   Nathan Arimilli — Portfolio app
   Renders the page from data/profile.js, experience.js, projects.js.
   You normally never need to touch this file: to change content,
   edit the data/*.js files. To restyle, edit assets/css/styles.css.
   =========================================================== */
(function () {
  "use strict";

  var FIA = "Financial & Investment Analytics";
  var BA = "Business Analytics";
  // Label chips shown on each project, derived from its focus area.
  function focusLabels(focus) {
    return focus === FIA
      ? [["finance", "Finance"], ["investments", "Investments"], ["analytics", "Analytics"]]
      : [["business", "Business"], ["analytics", "Analytics"]];
  }

  // small helpers
  function el(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function svgIcon(name) {
    var p = {
      github: '<path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2 0 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/>',
      external: '<path d="M14 3h7v7h-2V6.4l-9.3 9.3-1.4-1.4L17.6 5H14V3zM5 5h5v2H7v10h10v-3h2v5H5V5z"/>',
      mail: '<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7L4.5 7h15L12 12zm-8 5h16V8.2l-8 5.3-8-5.3V17z"/>',
      linkedin: '<path d="M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0zM.2 8.3h4.5V24H.2V8.3zM8 8.3h4.3v2.1h.1c.6-1.1 2-2.3 4.2-2.3 4.5 0 5.3 3 5.3 6.8V24h-4.5v-6.6c0-1.6 0-3.6-2.2-3.6s-2.5 1.7-2.5 3.5V24H8V8.3z"/>',
      doc: '<path d="M6 2h8l6 6v14a0 0 0 0 1 0 0H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm7 1.5V9h5.5L13 3.5z"/>'
    };
    return '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">' + (p[name] || "") + "</svg>";
  }

  /* ---------- Profile / hero / about / skills / contact ---------- */
  function renderProfile() {
    var p = window.PROFILE || {};
    el("heroName").textContent = p.name || "";
    el("heroTagline").textContent = p.tagline || "";
    el("heroHeadline").textContent = p.headline || "";
    el("heroLocation").textContent = p.location || "";
    el("footerName").textContent = "© " + (p.name || "");

    // hero headshot (hidden gracefully if the image file is missing)
    var photoWrap = el("heroPhoto"), photoImg = el("heroPhotoImg");
    if (photoWrap && photoImg && p.photo) {
      photoImg.onerror = function () { photoWrap.hidden = true; };
      photoImg.onload = function () { photoWrap.hidden = false; };
      photoImg.src = p.photo;
    }

    // hero CTAs
    var cta = [];
    cta.push('<a class="btn btn-ghost" href="#projects">View projects</a>');
    if (p.linkedin) cta.push('<a class="btn btn-ghost" href="' + esc(p.linkedin) + '" target="_blank" rel="noopener">' + svgIcon("linkedin") + ' LinkedIn</a>');
    if (p.github) cta.push('<a class="btn btn-ghost" href="' + esc(p.github) + '" target="_blank" rel="noopener">' + svgIcon("github") + ' GitHub</a>');
    if (p.email) cta.push('<a class="btn btn-ghost" href="mailto:' + esc(p.email) + '">' + svgIcon("mail") + ' Email</a>');
    el("heroCta").innerHTML = cta.join("");

    // about
    el("aboutText").innerHTML = (p.about || []).map(function (x) { return "<p>" + esc(x) + "</p>"; }).join("");

    // education
    el("educationList").innerHTML = (p.education || []).map(function (e) {
      return '<div class="edu-item"><div class="edu-school">' + esc(e.school) + '</div>' +
        '<div class="edu-degree">' + esc(e.degree) + (e.detail ? " · " + esc(e.detail) : "") + '</div>' +
        '<div class="edu-meta">' + esc(e.date) + (e.location ? " · " + esc(e.location) : "") + '</div></div>';
    }).join("");

    // activities / highlights
    el("activitiesList").innerHTML = (p.activities || []).map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("");

    // skills — each group is a card; consecutive groups marked `stack:true`
    // are grouped into one vertical column so short cards stack together.
    function skillCard(s) {
      return '<div class="skill-card"><h3>' + esc(s.group) + '</h3><div class="skill-chips">' +
        (s.items || []).map(function (i) { return '<span class="skill-chip">' + esc(i) + "</span>"; }).join("") +
        "</div></div>";
    }
    var skillsHtml = "", stackBuf = [];
    function flushStack() {
      if (stackBuf.length) { skillsHtml += '<div class="skill-stack">' + stackBuf.join("") + "</div>"; stackBuf = []; }
    }
    (p.skills || []).forEach(function (s) {
      if (s.stack) { stackBuf.push(skillCard(s)); }
      else { flushStack(); skillsHtml += skillCard(s); }
    });
    flushStack();
    el("skillsGrid").innerHTML = skillsHtml;
    el("interestsList").textContent = (p.interests || []).join(", ") + ".";

    // contact
    var c = [];
    if (p.email) c.push('<a class="btn btn-ghost" href="mailto:' + esc(p.email) + '">' + svgIcon("mail") + " " + esc(p.email) + "</a>");
    if (p.linkedin) c.push('<a class="btn btn-ghost" href="' + esc(p.linkedin) + '" target="_blank" rel="noopener">' + svgIcon("linkedin") + " LinkedIn</a>");
    if (p.github) c.push('<a class="btn btn-ghost" href="' + esc(p.github) + '" target="_blank" rel="noopener">' + svgIcon("github") + " GitHub</a>");
    el("contactLinks").innerHTML = c.join("");

    el("year").textContent = "";
  }

  /* ---------- Experience ---------- */
  function renderExperience() {
    var data = window.EXPERIENCE || [];
    el("timeline").innerHTML = data.map(function (x) {
      return '<div class="tl-item">' +
        '<div class="tl-head"><span class="tl-role">' + esc(x.role) + '</span>' +
        '<span class="tl-company">· ' + esc(x.company) + '</span></div>' +
        '<div class="tl-meta">' + esc(x.date) + (x.location ? " · " + esc(x.location) : "") + '</div>' +
        '<ul class="tl-bullets">' + (x.bullets || []).map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + '</ul>' +
        '</div>';
    }).join("");
  }

  /* ---------- Projects ---------- */
  var state = { track: "all", q: "" };

  function cardHTML(p) {
    var tags = focusLabels(p.focus).map(function (l) {
      return '<span class="tag ' + l[0] + '">' + l[1] + "</span>";
    }).join("");
    var tools = (p.tools || []).slice(0, 4).map(function (t) { return '<span class="tool">' + esc(t) + "</span>"; }).join("");
    var img = p.image
      ? '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy" onerror="this.style.display=\'none\'" />'
      : "";
    var result = p.result ? '<div class="card-result">' + esc(p.result) + "</div>" : "";
    return '<article class="card" data-id="' + esc(p.id) + '" tabindex="0">' +
      '<div class="card-img">' + img + "</div>" +
      '<div class="card-body">' +
      '<div class="card-tags">' + tags + "</div>" +
      '<h3 class="card-title">' + esc(p.title) + "</h3>" +
      '<p class="card-type">' + esc(p.type) + "</p>" +
      '<p class="card-hook">' + esc(p.hook) + "</p>" +
      result +
      '<div class="card-tools">' + tools + "</div>" +
      "</div></article>";
  }

  function matches(p) {
    if (state.track !== "all" && p.focus !== state.track) return false;
    if (state.q) {
      var hay = (p.title + " " + p.type + " " + p.hook + " " + p.description + " " + (p.tools || []).join(" ")).toLowerCase();
      if (hay.indexOf(state.q) === -1) return false;
    }
    return true;
  }

  function renderProjects() {
    var all = (window.PROJECTS || []).filter(matches);
    el("projectGrid").innerHTML = all.map(cardHTML).join("");
    el("emptyMsg").hidden = all.length !== 0;
  }

  function goToProject(id) {
    if (id) window.location.href = "project.html?id=" + encodeURIComponent(id);
  }

  /* ---------- Events ---------- */
  function wire() {
    // project card click / keyboard -> open the project's own detail page
    document.addEventListener("click", function (e) {
      var card = e.target.closest && e.target.closest(".card");
      if (card) goToProject(card.getAttribute("data-id"));
    });
    document.addEventListener("keydown", function (e) {
      if ((e.key === "Enter" || e.key === " ") && document.activeElement && document.activeElement.classList.contains("card")) {
        e.preventDefault(); goToProject(document.activeElement.getAttribute("data-id"));
      }
    });

    // filters
    el("trackFilter").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      state.track = b.getAttribute("data-track");
      Array.prototype.forEach.call(el("trackFilter").children, function (c) { c.classList.toggle("is-active", c === b); });
      renderProjects();
    });
    el("projectSearch").addEventListener("input", function (e) {
      state.q = e.target.value.trim().toLowerCase(); renderProjects();
    });

    // mobile menu
    el("menuToggle").addEventListener("click", function () { el("navLinks").classList.toggle("open"); });
    el("navLinks").addEventListener("click", function (e) { if (e.target.tagName === "A") el("navLinks").classList.remove("open"); });
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    try { renderProfile(); } catch (e) { console.error("profile", e); }
    try { renderExperience(); } catch (e) { console.error("experience", e); }
    try { renderProjects(); } catch (e) { console.error("projects", e); }
    wire();
  });
})();
