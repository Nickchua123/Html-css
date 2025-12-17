// localStorage CRUD cho danh sách ứng viên
(function (root) {
  const App = (root.App = root.App || {});
  App.data = App.data || {};

  const CANDIDATE_STORAGE_KEY = "candidates";

  /*
   * Khởi tạo dữ liệu ứng viên mặc định (chỉ chạy 1 lần)
   * Param: defaultData - danh sách ứng viên mặc định
   * Created by Dung - 17/12/2023
   */
  function initCandidateStorage(defaultData = []) {
    if (!root.localStorage) return;
    if (!localStorage.getItem(CANDIDATE_STORAGE_KEY)) {
      localStorage.setItem(CANDIDATE_STORAGE_KEY, JSON.stringify(defaultData));
    }
  }

  /*
   * Lấy danh sách ứng viên
   * Created by Dung - 17/12/2023
   */
  function getCandidates() {
    if (!root.localStorage) return [];
    try {
      return JSON.parse(localStorage.getItem(CANDIDATE_STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  /*
   * Lưu danh sách ứng viên
   * Param: candidateList - danh sách ứng viên
   * Created by Dung - 17/12/2023
   */
  function setCandidates(candidateList) {
    if (!root.localStorage) return;
    localStorage.setItem(
      CANDIDATE_STORAGE_KEY,
      JSON.stringify(candidateList || [])
    );
  }

  /*
   * Lưu thông tin ứng viên
   * Param: candidate - thông tin ứng viên
   * Created by Dung - 17/12/2023
   */
  function addCandidate(candidate) {
    const candidateList = getCandidates();
    candidateList.unshift(candidate);
    setCandidates(candidateList);
  }

  /*
   * Xoá tất cả dữ liệu ứng viên (phục vụ debug)
   * Created by Dung - 17/12/2023
   */
  function clearCandidates() {
    if (!root.localStorage) return;
    localStorage.removeItem(CANDIDATE_STORAGE_KEY);
  }

  const api = {
    initCandidateStorage,
    getCandidates,
    setCandidates,
    addCandidate,
    clearCandidates,
  };

  App.data.candidateStorage = api;
  // Backwards compatibility (code cũ đang dùng)
  root.candidateStorage = api;
})(window);
