// Verify a Coach: searches /data/coaches.json in the browser. Nothing is sent to a server.
(function () {
  "use strict";

  var form = document.getElementById("verify-form");
  var input = document.getElementById("q");
  var results = document.getElementById("results");
  var registry = null;

  var MEANING = {
    Active: "The credential is current and in good standing.",
    Lapsed: "Earned, but not renewed. The training happened; the holder hasn't kept up with continuing education.",
    Suspended: "Under review after a complaint.",
    Revoked: "Removed for a serious ethics violation. This person may not use the CLC title or badge."
  };

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    }
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function formatDate(iso) {
    if (!iso) return "";
    var parts = iso.split("-");
    var d = new Date(Date.UTC(+parts[0], +parts[1] - 1, +parts[2]));
    return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  }

  function message(text) {
    results.textContent = "";
    results.appendChild(el("p", null, text));
  }

  function render(matches) {
    results.textContent = "";
    var count = el("p", null, matches.length === 1 ? "1 credential found." : matches.length + " credentials found.");
    results.appendChild(count);
    matches.forEach(function (c) {
      var card = el("article", { "class": "record", "data-status": c.status });
      var h = el("h3", null, c.showName === false ? "Name withheld at the coach's request" : c.name);
      if (c.sample) h.appendChild(el("span", { "class": "sample" }, "Sample record"));
      card.appendChild(h);
      var dl = el("dl");
      [["Credential", "Certified Life Coach (CLC)"],
       ["Credential ID", c.id],
       ["Status", c.status],
       ["Earned", formatDate(c.earned)],
       ["Active through", formatDate(c.activeThrough)]].forEach(function (row) {
        if (!row[1]) return;
        dl.appendChild(el("dt", null, row[0]));
        var dd = el("dd", null, row[1]);
        if (row[0] === "Status") dd.className = "status-text";
        dl.appendChild(dd);
      });
      card.appendChild(dl);
      if (MEANING[c.status]) card.appendChild(el("p", { "class": "meaning" }, MEANING[c.status]));
      results.appendChild(card);
    });
  }

  function search(raw) {
    var q = (raw || "").trim();
    if (!q) { message("Enter a credential ID or a name."); return; }
    var list = (registry && registry.coaches) || [];
    var idQuery = q.toUpperCase().replace(/\s+/g, "");
    var matches;
    if (/^SGCI-?\d{4}-?\d{4}$/.test(idQuery)) {
      var norm = idQuery.replace(/^SGCI-?(\d{4})-?(\d{4})$/, "SGCI-$1-$2");
      matches = list.filter(function (c) { return c.id.toUpperCase() === norm; });
      if (!matches.length) {
        message("No coach found with credential ID " + norm + ". Check the ID for typos. If someone gave you this ID and it isn't listed, they don't hold a CLC from Steady Ground.");
        return;
      }
    } else {
      if (q.length < 3) { message("Enter at least 3 letters of a name, or a full credential ID such as SGCI-2027-0042."); return; }
      var lower = q.toLowerCase();
      matches = list.filter(function (c) {
        return c.showName !== false && c.name && c.name.toLowerCase().indexOf(lower) !== -1;
      });
      if (!matches.length) {
        message("No coach found named \u201c" + q + "\u201d. Try their credential ID instead: some coaches list only their ID.");
        return;
      }
    }
    render(matches);
  }

  function load() {
    if (registry) return Promise.resolve(registry);
    return fetch("/data/coaches.json", { cache: "no-cache" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (data) { registry = data; return data; });
  }

  function run(q) {
    message("Searching\u2026");
    load().then(function () { search(q); }).catch(function () {
      message("The list of coaches didn't load. Refresh the page and try again.");
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var q = input.value;
    var url = new URL(window.location.href);
    url.searchParams.set("id", q.trim());
    window.history.replaceState(null, "", url);
    run(q);
  });

  var initial = new URLSearchParams(window.location.search).get("id");
  if (initial) {
    input.value = initial;
    run(initial);
  }
})();
