(function () {
  var KEY = "zvl_lang";
  var saved = null;
  try {
    saved = localStorage.getItem(KEY) || localStorage.getItem("sw_lang") || localStorage.getItem("zw-lang");
  } catch (e) {}
  if (saved !== "zh" && saved !== "en") saved = null;
  if (saved) {
    try { if (!localStorage.getItem(KEY)) localStorage.setItem(KEY, saved); } catch (e) {}
    var root = null;
    var cs = document.currentScript;
    var src = cs && cs.src ? cs.src : "";
    var href = location.href.split("#")[0].split("?")[0];
    if (src) {
      var r = src.replace(/[^/]*$/, "");
      if (href.indexOf(r) === 0) root = r;
    }
    var rel = root !== null ? href.slice(root.length) : location.pathname.replace(/^\//, "");
    var isZh = /^zh(\/|$)/.test(rel);
    if (saved !== (isZh ? "zh" : "en")) {
      var out = saved === "zh" ? "zh/" + rel : rel.replace(/^zh\/?/, "");
      location.replace((root !== null ? root : "/") + out + location.search + location.hash);
      return;
    }
  }
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[data-l]") : null;
    if (!a) return;
    try { localStorage.setItem(KEY, a.getAttribute("data-l")); } catch (err) {}
  });
})();
