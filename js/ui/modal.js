// open/close modal + reset state
(function (root) {
  const App = (root.App = root.App || {});
  App.ui = App.ui || {};

  /*
   * Khởi tạo modal ứng viên (open/close + click overlay để đóng)
   * Param: options - cấu hình id/selector
   * Created by Dung - 17/12/2023
   */
  function initCandidateModal({
    toggleId = "candidate-modal-toggle",
    overlaySelector = ".modal-overlay",
    openButtonId = "open-candidate-modal",
    closeSelectors = [".modal-close", ".btn-cancel"],
  } = {}) {
    const toggle = document.getElementById(toggleId);
    const overlay = document.querySelector(overlaySelector);
    const openBtn = document.getElementById(openButtonId);
    const closeEls = closeSelectors.flatMap((sel) =>
      Array.from(document.querySelectorAll(sel))
    );

    const open = () => {
      if (toggle) toggle.checked = true;
      overlay?.classList.add("show");
    };

    const close = () => {
      if (toggle) toggle.checked = false;
      overlay?.classList.remove("show");
    };

    openBtn?.addEventListener("click", () => {
      open();
    });

    closeEls.forEach((closeElement) => closeElement.addEventListener("click", close));

    overlay?.addEventListener("click", (e) => {
      if (e.target === overlay) close();
    });

    return { open, close };
  }

  App.ui.modal = { initCandidateModal };
})(window);
