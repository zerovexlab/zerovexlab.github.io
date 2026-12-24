(function () {
  var EMAIL = [115, 117, 112, 112, 111, 114, 116, 64, 122, 101, 114, 111, 118, 101, 120, 108, 97, 98, 46, 99, 111, 109]
    .map(function (c) { return String.fromCharCode(c); })
    .join("");
  var saved = null;
  try { saved = localStorage.getItem("sw_lang"); } catch (e) {}
  var zh = saved === "zh";
  var langBtn = document.getElementById("lang");
  var langOpts = document.querySelectorAll("[data-l]");
  function applyLang() {
    document.body.classList.toggle("zh", zh);
    document.documentElement.lang = zh ? "zh-CN" : "en";
    if (langBtn) langBtn.setAttribute("aria-pressed", zh ? "true" : "false");
    for (var i = 0; i < langOpts.length; i++) {
      var on = langOpts[i].getAttribute("data-l") === (zh ? "zh" : "en");
      langOpts[i].style.background = on ? "var(--surface)" : "transparent";
      langOpts[i].style.boxShadow = on ? "0 1px 4px rgba(0,0,0,.18)" : "none";
    }
  }
  applyLang();
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      zh = !zh;
      try { localStorage.setItem("sw_lang", zh ? "zh" : "en"); } catch (e) {}
      applyLang();
    });
  }
  var mail = document.getElementById("mail");
  if (mail) {
    mail.textContent = EMAIL;
    mail.href = "mailto:" + EMAIL;
  }
  var copyBtn = document.getElementById("copy");
  if (copyBtn) {
    var copyLabel = document.getElementById("copy-label");
    var copyHTML = copyLabel.innerHTML;
    var resetTimer = null;
    var showCopied = function () {
      clearTimeout(resetTimer);
      copyLabel.textContent = zh ? "已复制 ✓" : "Copied ✓";
      resetTimer = setTimeout(function () { copyLabel.innerHTML = copyHTML; }, 1800);
    };
    copyBtn.addEventListener("click", function () {
      var fallback = function () {
        var area = document.createElement("textarea");
        area.value = EMAIL;
        area.style.cssText = "position:fixed;opacity:0";
        document.body.appendChild(area);
        area.select();
        try { if (document.execCommand("copy")) showCopied(); } catch (e) {}
        area.remove();
      };
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(EMAIL).then(showCopied, fallback);
        } else {
          fallback();
        }
      } catch (e) {
        fallback();
      }
    });
  }
})();
