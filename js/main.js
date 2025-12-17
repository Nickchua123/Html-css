// Entry point: nối tất cả module
(function (root) {
  const App = (root.App = root.App || {});

  /*
   * Entry point: khởi tạo ứng dụng ứng viên (seed storage + init UI + render)
   * Created by Dung - 17/12/2023
   */
  const storage = App.data?.candidateStorage;
  const seedData = Array.isArray(root.candidateData) ? root.candidateData : [];

  // Seed + normalize id
  const { toId } = App.utils?.id || {};
  if (storage?.initCandidateStorage) {
    const seeded = seedData.map((c) => ({ ...c, id: c.id || toId?.() || Date.now() }));
    storage.initCandidateStorage(seeded);

    const storedCandidates = storage.getCandidates();
    let didNormalizeIds = false;
    const normalizedCandidates = (storedCandidates || []).map((candidate) => {
      if (candidate && !candidate.id) {
        didNormalizeIds = true;
        return { ...candidate, id: toId?.() || Date.now() };
      }
      return candidate;
    });
    if (didNormalizeIds) storage.setCandidates(normalizedCandidates);
  }

  const loadCandidates = () => storage?.getCandidates?.() || [];

  const modal = App.ui?.modal?.initCandidateModal?.() || { open() {}, close() {} };
  App.ui?.sidebar?.initSidebarToggle?.();

  const renderAll = () => {
    const candidates = loadCandidates();
    const duplicateIds = App.utils?.duplicate?.buildDuplicateIdSet
      ? App.utils.duplicate.buildDuplicateIdSet(candidates)
      : new Set();

    App.features?.candidateTable?.renderCandidateTable?.({
      candidates,
      duplicateIds,
      onEditCandidate: (candidate) => App.features?.candidateForm?.openEditCandidate?.(candidate),
    });
  };

  App.features?.candidateForm?.initCandidateForm?.({
    storage,
    modal,
    onSaved: renderAll,
  });

  renderAll();
})(window);
