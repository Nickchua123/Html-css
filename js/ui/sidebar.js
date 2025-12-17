// toggle sidebar + localStorage
(function (root) {
  const App = (root.App = root.App || {});
  App.ui = App.ui || {};

  /*
   * Khởi tạo toggle thu gọn sidebar và lưu trạng thái vào localStorage
   * Param: options - cấu hình selector/key/class
   * Created by Dung - 17/12/2023
   */
  function initSidebarToggle({
    toggleButtonId = "toggleSidebar",
    containerSelector = ".content",
    storageKey = "SIDEBAR_COLLAPSED",
    collapsedClass = "sidebar-collapsed",
  } = {}) {
    const toggleBtn = document.getElementById(toggleButtonId);
    const container = document.querySelector(containerSelector);
    if (!container) return;

    if (localStorage.getItem(storageKey) === "true") {
      container.classList.add(collapsedClass);
    }

    toggleBtn?.addEventListener("click", () => {
      const collapsed = container.classList.toggle(collapsedClass);
      localStorage.setItem(storageKey, String(collapsed));
    });
  }

  App.ui.sidebar = { initSidebarToggle };
})(window);
