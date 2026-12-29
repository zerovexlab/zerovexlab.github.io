(function () {
  var KEY = "zvl_lang";
  var saved = null;
  try {
    saved = localStorage.getItem(KEY) || localStorage.getItem("sw_lang") || localStorage.getItem("zw-lang");
  } catch (e) {}
  if (saved !== "zh" && saved !== "en") saved = null;
  if (saved) {
    try { if (!localStorage.getItem(KEY)) localStorage.setItem(KEY, saved); } catch (e) {}
    var path = location.pathname;
    var current = /^\/zh(\/|$)/.test(path) ? "zh" : "en";
    if (saved !== current) {
      var target = saved === "zh"
        ? "/zh" + path
        : (path.replace(/^\/zh(?=\/|$)/, "") || "/");
      location.replace(target + location.search + location.hash);
      return;
    }
  }
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[data-l]") : null;
    if (!a) return;
    try { localStorage.setItem(KEY, a.getAttribute("data-l")); } catch (err) {}
  });
})();
