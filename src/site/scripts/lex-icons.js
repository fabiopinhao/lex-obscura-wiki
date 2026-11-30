/* Lex Obscura: the Lucide icons the site template uses, in place of the full
   library (120 KB compressed and 511 KB of script on every page, for three
   visible icons). Audit, round 2, 2026-11-30.
   Icons: lucide-static 1.84.0, ISC License, Copyright (c) Lucide Icons and
   Contributors. Same call as the library: lucide.createIcons({ attrs }) swaps
   each <i data-lucide="name"> for its SVG, keeping the element's attributes.
   An icon missing here is left as it was. */
(function () {
  var ICONS = {
        "calendar-clock": "<path d=\"M16 2v3\"/><path d=\"M17 15.5v1.7l1 .625\"/><path d=\"M21 8.936V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h3.935\"/><path d=\"M3 9h9.873\"/><path d=\"M8 2v3\"/><circle cx=\"17\" cy=\"17\" r=\"5\"/>",
        "calendar-plus": "<path d=\"M16 18h6\"/><path d=\"M16 2v3\"/><path d=\"M19 15v6\"/><path d=\"M21 11.5V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h8.3\"/><path d=\"M3 9h18\"/><path d=\"M8 2v3\"/>",
        "chevron-down": "<path d=\"m6 9 6 6 6-6\"/>",
        "chevron-right": "<path d=\"m9 18 6-6-6-6\"/>",
        "expand": "<path d=\"m15 15 6 6\"/><path d=\"m15 9 6-6\"/><path d=\"M21 16v5h-5\"/><path d=\"M21 8V3h-5\"/><path d=\"M3 16v5h5\"/><path d=\"m3 21 6-6\"/><path d=\"M3 8V3h5\"/><path d=\"M9 9 3 3\"/>",
        "file-text": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>",
        "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"/><path d=\"M2 12h20\"/>",
        "link": "<path d=\"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71\"/><path d=\"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71\"/>",
        "menu": "<path d=\"M4 5h16\"/><path d=\"M4 12h16\"/><path d=\"M4 19h16\"/>",
        "search": "<path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/>",
        "x": "<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>"
    };

  function createIcons(opts) {
    var attrs = (opts && opts.attrs) || {};
    var extra = [].concat(attrs["class"] || []);
    document.querySelectorAll("i[data-lucide]").forEach(function (el) {
      var name = el.getAttribute("data-lucide");
      var inner = ICONS[name];
      if (!inner) return;
      var ns = "http://www.w3.org/2000/svg";
      var svg = document.createElementNS(ns, "svg");
      svg.setAttribute("xmlns", ns);
      svg.setAttribute("width", "24");
      svg.setAttribute("height", "24");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "2");
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
      svg.setAttribute("aria-hidden", "true");
      Array.prototype.forEach.call(el.attributes, function (a) {
        if (a.name !== "class") svg.setAttribute(a.name, a.value);
      });
      var cls = ["lucide", "lucide-" + name].concat(extra, (el.getAttribute("class") || "").split(/\s+/).filter(Boolean));
      svg.setAttribute("class", cls.join(" "));
      svg.innerHTML = inner;
      el.parentNode.replaceChild(svg, el);
    });
  }

  window.lucide = { createIcons: createIcons };
})();
