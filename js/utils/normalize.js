// normalizeEmail, normalizePhone
(function (root) {
  const App = (root.App = root.App || {});
  App.utils = App.utils || {};

  /*
   * Chuẩn hoá email
   * Param: value - email cần chuẩn hoá
   * Created by Dung - 17/12/2023
   */
  const normalizeEmail = (value) => String(value || "").trim().toLowerCase();

  /*
   * Chuẩn hoá số điện thoại (loại bỏ ký tự, chuẩn hoá +84/84 về 0)
   * Param: value - số điện thoại cần chuẩn hoá
   * Created by Dung - 17/12/2023
   */
  const normalizePhone = (value) =>
    String(value || "")
      .trim()
      .replace(/[^\d+]/g, "")
      .replace(/^(\+84|84)/, "0");

  App.utils.normalize = { normalizeEmail, normalizePhone };
})(window);
