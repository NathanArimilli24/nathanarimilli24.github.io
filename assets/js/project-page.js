/* ===========================================================
   Nathan Arimilli — Project detail page renderer
   Reads ?id=<repo> from the URL and builds the page from
   data/projects.js (card data) + data/projects-detail.js (deep content).
   =========================================================== */
(function () {
  "use strict";

  var FIA = "Financial & Investment Analytics";

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function focusLabels(focus) {
    return focus === FIA
      ? [["finance", "Finance"], ["investments", "Investments"], ["analytics", "Analytics"]]
      : [["business", "Business"], ["analytics", "Analytics"]];
  }
  function icon(name) {
    var p = {
      github: '<path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2 0 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/>',
      external: '<path d="M14 3h7v7h-2V6.4l-9.3 9.3-1.4-1.4L17.6 5H14V3zM5 5h5v2H7v10h10v-3h2v5H5V5z"/>',
      back: '<path d="M15 18l-6-6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    };
    return '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">' + (p[name] || "") + "</svg>";
  }
  function qparam(name) {
    var m = new RegExp("[?&]" + name + "=([^&]*)").exec(window.location.search);
    return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : null;
  }
  function section(title, inner) {
    return '<section class="proj-section"><h2>' + esc(title) + "</h2>" + inner + "</section>";
  }
  function list(items) {
    return '<ul class="proj-list">' + (items || []).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
  }
  function table(rows) {
    if (!rows || !rows.length) return "";
    var head = rows[0], body = rows.slice(1);
    var thead = "<thead><tr>" + head.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr></thead>";
    var tbody = "<tbody>" + body.map(function (r) {
      return "<tr>" + r.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>";
    }).join("") + "</tbody>";
    return '<table class="results-table">' + thead + tbody + "</table>";
  }

  function render() {
    var id = qparam("id");
    var root = document.getElementById("projectRoot");
    var card = (window.PROJECTS || []).filter(function (p) { return p.id === id; })[0];
    var d = (window.PROJECT_DETAILS || {})[id];

    if (window.PROFILE) document.getElementById("footerName").textContent = "© " + (window.PROFILE.name || "Nathan Arimilli");
    else document.getElementById("footerName").textContent = "© Nathan Arimilli";

    if (!card || !d) {
      root.innerHTML = '<a class="back-link" href="index.html#projects">' + icon("back") + ' All projects</a>' +
        '<div class="proj-section"><h2>Project not found</h2><p>Sorry, this project could not be loaded. Head back to the full list.</p></div>';
      return;
    }

    document.title = card.title + " — Nathan Arimilli";

    var labels = focusLabels(card.focus).map(function (l) { return '<span class="tag ' + l[0] + '">' + l[1] + "</span>"; }).join("");
    var tools = (card.tools || []).map(function (t) { return '<span class="tool">' + esc(t) + "</span>"; }).join("");
    var cta = '<a class="btn btn-primary" href="' + esc(card.repo) + '" target="_blank" rel="noopener">' + icon("github") + " View code on GitHub</a>";
    if (card.live) cta += '<a class="btn btn-outline" href="' + esc(card.live) + '" target="_blank" rel="noopener">' + icon("external") + " Live app</a>";

    var imgs = d.images || [];
    var banner = imgs.length
      ? '<figure class="proj-banner"><img src="' + esc(imgs[0].src) + '" alt="' + esc(imgs[0].caption || card.title) + '" />' +
        (imgs[0].caption ? "<figcaption>" + esc(imgs[0].caption) + "</figcaption>" : "") + "</figure>"
      : "";
    var moreFigs = imgs.slice(1);
    var figuresSection = moreFigs.length
      ? section("Figures", '<div class="figures-grid">' + moreFigs.map(function (im) {
          return '<figure class="figure"><img src="' + esc(im.src) + '" alt="' + esc(im.caption || "") + '" />' +
            (im.caption ? "<figcaption>" + esc(im.caption) + "</figcaption>" : "") + "</figure>";
        }).join("") + "</div>")
      : "";

    var resultsInner = "<p>" + esc(d.results) + "</p>" + (d.results_table ? table(d.results_table) : "");

    root.innerHTML =
      '<a class="back-link" href="index.html#projects">' + icon("back") + " All projects</a>" +
      '<div class="proj-head">' +
        '<div class="proj-labels">' + labels + "</div>" +
        '<h1 class="proj-title">' + esc(card.title) + "</h1>" +
        '<p class="proj-type">' + esc(card.type) + "</p>" +
        '<div class="proj-tools">' + tools + "</div>" +
        '<div class="proj-cta">' + cta + "</div>" +
      "</div>" +
      banner +
      section("Overview", "<p>" + esc(d.overview) + "</p>") +
      section("The problem", "<p>" + esc(d.problem) + "</p>") +
      section("Approach", "<p>" + esc(d.approach) + "</p>") +
      section("Methodology", list(d.methodology)) +
      section("Results", resultsInner) +
      section("Key takeaways", list(d.takeaways)) +
      figuresSection +
      '<div class="proj-footer-cta"><span class="note">Want the full code, data, and write-up?</span>' + cta + "</div>";

    window.scrollTo(0, 0);
  }

  document.addEventListener("DOMContentLoaded", render);
})();
