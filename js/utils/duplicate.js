// findDuplicateCandidates, buildDuplicateIdSet
(function (root) {
  const App = (root.App = root.App || {});
  App.utils = App.utils || {};

  const { normalizeEmail, normalizePhone } = App.utils.normalize || {};

  /*
   * Tìm danh sách ứng viên trùng (so sánh theo email/sđt), loại trừ theo id nếu có
   * Param: candidate - ứng viên cần so sánh
   * Param: candidateList - danh sách ứng viên để so sánh
   * Param: ignoreId - id cần loại trừ (không so sánh với chính mình)
   * Created by Dung - 17/12/2023
   */
  const findDuplicateCandidates = (candidate, candidateList, ignoreId) => {
    const ignoredCandidateId = ignoreId ?? candidate?.id ?? null;
    const candidateEmail = normalizeEmail ? normalizeEmail(candidate?.email) : "";
    const candidatePhone = normalizePhone ? normalizePhone(candidate?.phone) : "";

    return (candidateList || []).filter((otherCandidate) => {
      if (!otherCandidate) return false;
      if (
        ignoredCandidateId != null &&
        String(otherCandidate.id) === String(ignoredCandidateId)
      ) {
        return false;
      }

      const otherEmail = normalizeEmail
        ? normalizeEmail(otherCandidate.email)
        : "";
      const otherPhone = normalizePhone
        ? normalizePhone(otherCandidate.phone)
        : "";

      const emailMatch =
        candidateEmail && otherEmail && candidateEmail === otherEmail;
      const phoneMatch =
        candidatePhone && otherPhone && candidatePhone === otherPhone;

      return emailMatch || phoneMatch;
    });
  };

  /*
   * Tạo tập id của các ứng viên bị trùng (phục vụ highlight)
   * Param: candidateList - danh sách ứng viên
   * Created by Dung - 17/12/2023
   */
  const buildDuplicateIdSet = (candidateList) => {
    const duplicateIdSet = new Set();
    (candidateList || []).forEach((candidate) => {
      if (!candidate?.id) return;
      const matches = findDuplicateCandidates(
        candidate,
        candidateList,
        candidate.id
      );
      if (matches.length > 0) {
        duplicateIdSet.add(candidate.id);
        matches.forEach((match) => match?.id && duplicateIdSet.add(match.id));
      }
    });
    return duplicateIdSet;
  };

  App.utils.duplicate = { findDuplicateCandidates, buildDuplicateIdSet };
})(window);
