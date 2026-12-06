/* APW — ورود مستقیم غیرفعال شد (امنیت)
 * فقط ورود با نام کاربری و رمز از صفحه اصلی مجاز است.
 */
(function () {
  try {
    var params = new URLSearchParams(window.location.search || "");
    if (params.get("t") || params.get("token")) {
      var clean = window.location.pathname + (window.location.hash || "");
      window.history.replaceState({}, document.title, clean);
      var err = document.getElementById("login-error");
      if (err) err.textContent = "ورود مستقیم غیرفعال است. لطفاً با نام کاربری و رمز وارد شوید.";
    }
  } catch (e) {}
  // API قبلی حذف شد — هیچ توکن یا رمزی در کلاینت نیست
  window.APW_ACCESS_LINKS = {};
})();
