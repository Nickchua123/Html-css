// showToast
(function (root) {
  const App = (root.App = root.App || {});
  App.ui = App.ui || {};
  const { TOAST_TYPE } = App.constants || {};

  /*
   * Hiển thị toast thông báo
   * Param: type - loại thông báo (success/error)
   * Param: message - nội dung thông báo
   * Created by Dung - 17/12/2023
   */
  function showToast(type = TOAST_TYPE.SUCCESS, message = "") {
    let container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");

    const icon = document.createElement("span");
    icon.className =
      type === TOAST_TYPE.SUCCESS ? "icon-toast-success" : "icon-toast-error";

    const text = document.createElement("div");
    text.className = "toast-message";
    text.textContent = message;

    toast.appendChild(icon);
    toast.appendChild(text);
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(-10px)";
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  App.ui.toast = { showToast };
  root.showToast = showToast; // tiện dùng global
})(window);
