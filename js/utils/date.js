// toInputDate, formatDate
(function (root) {
  const App = (root.App = root.App || {});
  App.utils = App.utils || {};

  /*
   * Chuyển ngày dạng "dd/MM/yyyy" -> "yyyy-MM-dd" (phục vụ input[type="date"])
   * Param: ddMmYyyy - ngày theo định dạng dd/MM/yyyy
   * Created by Dung - 17/12/2023
   */
  const toInputDate = (ddMmYyyy) => {
    // Convert "dd/MM/yyyy" -> "yyyy-MM-dd" cho <input type="date">
    if (!ddMmYyyy) return "";
    const parts = String(ddMmYyyy).split("/");
    if (parts.length !== 3) return ddMmYyyy;
    const [dd, mm, yyyy] = parts;
    if (!yyyy || !mm || !dd) return "";
    return `${yyyy}-${String(mm).padStart(2, "0")}-${String(dd).padStart(2, "0")}`;
  };

  /*
   * Chuyển ngày dạng "yyyy-MM-dd" -> "dd/MM/yyyy" (để hiển thị giống data seed)
   * Param: yyyyMmDd - ngày theo định dạng yyyy-MM-dd
   * Created by Dung - 17/12/2023
   */
  const formatDate = (yyyyMmDd) => {
    // Convert "yyyy-MM-dd" -> "dd/MM/yyyy" để hiển thị giống data seed
    if (!yyyyMmDd) return "";
    const parts = String(yyyyMmDd).split("-");
    if (parts.length !== 3) return yyyyMmDd;
    const [yyyy, mm, dd] = parts;
    return `${dd}/${mm}/${yyyy}`;
  };

  App.utils.date = { toInputDate, formatDate };
})(window);
