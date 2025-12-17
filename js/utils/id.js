// toId
(function (root) {
  const App = (root.App = root.App || {});
  App.utils = App.utils || {};

  /*
   * Sinh ID cho ứng viên / bản ghi
   * Created by Dung - 17/12/2023
   */
  const toId = () => {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  };

  App.utils.id = { toId };
})(window);
