(function () {
  var EMAIL = [115, 117, 112, 112, 111, 114, 116, 64, 122, 101, 114, 111, 118, 101, 120, 108, 97, 98, 46, 99, 111, 109]
    .map(function (c) { return String.fromCharCode(c); })
    .join("");
  var zh = document.documentElement.lang.indexOf("zh") === 0;
  var mail = document.getElementById("mail");
  if (mail) {
    mail.textContent = EMAIL;
    mail.href = "mailto:" + EMAIL;
  }
  var copyBtn = document.getElementById("copy");
  if (copyBtn) {
    var copyLabel = document.getElementById("copy-label");
    var copyText = copyLabel.textContent;
    var resetTimer = null;
    var showCopied = function () {
      clearTimeout(resetTimer);
      copyLabel.textContent = zh ? "已复制 ✓" : "Copied ✓";
      resetTimer = setTimeout(function () { copyLabel.textContent = copyText; }, 1800);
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
