(function () {
  var bar = document.getElementById("home-vv-bar");
  var badge = document.getElementById("home-vv-badge");
  var txt = document.getElementById("home-vv-text");
  var tm = document.getElementById("home-vv-time");
  if (!bar || !badge || !txt || !tm) return;

  function setBadge(status) {
    badge.className = "fy-vv-badge " + (
      status === "PASS" ? "fy-vv-pass" : (status === "FAIL" ? "fy-vv-fail" : "fy-vv-warn")
    );
    badge.textContent = status;
  }

  fetch(bar.dataset.source, { cache: "no-store" })
    .then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then(function (doc) {
      var ts = Date.parse(doc.updated_at || "");
      var isStale = !isNaN(ts) && (Date.now() - ts > 48 * 3600 * 1000);
      var eff = isStale ? "STALE" : (doc.status || "WARN");
      setBadge(eff);

      var counts = doc.counts || {};
      var cov = doc.coverage || {};
      var mod = cov.module || {};
      var wf = cov.workflow || {};
      var total = (counts.PASS || 0) + (counts.FAIL || 0) + (counts.OPEN_DEFECT || 0) + (counts.BLOCKED || 0) + (counts.STALE || 0);
      txt.textContent =
        "Nightly (" + (doc.tag || "-") + "): " +
        (counts.PASS || 0) + "/" + total + " PASS · " +
        bar.dataset.module + " " + (mod.registered || 0) + "/" + (mod.expected || 0) + " · " +
        bar.dataset.workflow + " " + (wf.registered || 0) + "/" + (wf.expected || 0);
      tm.textContent = doc.updated_at ? (bar.dataset.updated + " " + doc.updated_at) : "";
    })
    .catch(function () {
      setBadge("WARN");
      txt.textContent = bar.dataset.error;
    });
})();
