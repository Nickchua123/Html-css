// xử lý form add/edit
(function (root) {
  const App = (root.App = root.App || {});
  App.features = App.features || {};

  const { formatDate, toInputDate } = App.utils.date || {};
  const { toId } = App.utils.id || {};
  const { findDuplicateCandidates } = App.utils.duplicate || {};
  const { normalizeEmail, normalizePhone } = App.utils.normalize || {};
  const { showToast } = App.ui.toast || {};
  const { TOAST_TYPE, STAGE, FORM_MODE, DEFAULT_CANDIDATE } = App.constants || {};

  const ids = {
    fullName: "candidate-fullName",
    dob: "candidate-dob",
    gender: "candidate-gender",
    region: "candidate-region",
    phone: "candidate-phone",
    email: "candidate-email",
    address: "candidate-address",
    educationLevel: "candidate-educationLevel",
    school: "candidate-school",
    major: "candidate-major",
    appliedDate: "candidate-appliedDate",
    source: "candidate-source",
    recruiter: "candidate-recruiter",
    referrer: "candidate-referrer",
    quick: "candidate-quickAddReferrer",
    recentWorkplace: "candidate-recentWorkplace",
    workFrom: "candidate-workFrom",
    workTo: "candidate-workTo",
    position: "candidate-position",
    jobDescription: "candidate-jobDescription",
  };

  let editingId = null;
  let editingOriginal = { email: "", phone: "" };
  let modalApi = null;
  let storageApi = null;
  let onSaved = null;

  const getInputValue = (id) => {
    const inputElement = document.getElementById(id);
    return inputElement && "value" in inputElement
      ? String(inputElement.value).trim()
      : "";
  };

  const getSelectValue = (id) => {
    const selectElement = document.getElementById(id);
    if (!selectElement) return "";
    const value = String(selectElement.value || "").trim();
    if (
      value.toLowerCase().startsWith("chọn") ||
      value.toLowerCase().startsWith("nhập")
    ) {
      return "";
    }
    return value;
  };

  const setValue = (id, value) => {
    const formElement = document.getElementById(id);
    if (formElement && "value" in formElement) formElement.value = value ?? "";
  };

  const clearForm = () => {
    Object.values(ids).forEach((id) => {
      const formElement = document.getElementById(id);
      if (!formElement) return;
      if (formElement.type === "checkbox") formElement.checked = false;
      else formElement.value = "";
    });
  };

  const setMode = (mode, candidate) => {
    const titleEl = document.querySelector(".modal-title");
    const saveBtn = document.querySelector(".btn-save");
    if (mode === FORM_MODE.EDIT) {
      if (titleEl) titleEl.textContent = "Chỉnh sửa thông tin ứng viên";
      if (saveBtn) {
        saveBtn.textContent = "Cập nhật";
        saveBtn.dataset.mode = FORM_MODE.EDIT;
        saveBtn.dataset.editId = String(candidate?.id || "");
      }
    } else {
      if (titleEl) titleEl.textContent = "Thêm ứng viên";
      if (saveBtn) {
        saveBtn.textContent = "Lưu";
        saveBtn.dataset.mode = FORM_MODE.ADD;
        delete saveBtn.dataset.editId;
      }
    }
  };

  /*
   * Mở popup và bind dữ liệu ứng viên để chỉnh sửa
   * Param: candidate - thông tin ứng viên
   * Created by Dung - 17/12/2023
   */
  function openEditCandidate(candidate) {
    if (!candidate) return;
    editingId = candidate.id || null;
    editingOriginal = {
      email: normalizeEmail ? normalizeEmail(candidate.email) : "",
      phone: normalizePhone ? normalizePhone(candidate.phone) : "",
    };
    setMode(FORM_MODE.EDIT, candidate);

    setValue(ids.fullName, candidate.fullName || "");
    setValue(ids.dob, candidate.dob ? toInputDate(candidate.dob) : "");
    setValue(ids.gender, candidate.gender || "");
    setValue(ids.region, candidate.region || "");
    setValue(ids.phone, candidate.phone || "");
    setValue(ids.email, candidate.email || "");
    setValue(ids.address, candidate.address || "");
    setValue(ids.educationLevel, candidate.educationLevel || "");
    setValue(ids.school, candidate.school || "");
    setValue(ids.major, candidate.major || "");
    setValue(ids.appliedDate, candidate.appliedDate ? toInputDate(candidate.appliedDate) : "");
    setValue(ids.source, candidate.source || "");
    setValue(ids.recruiter, candidate.recruiter || "");
    setValue(ids.referrer, candidate.referrer || "");
    const quick = document.getElementById(ids.quick);
    if (quick) quick.checked = !!candidate.quickAddReferrerToPool;
    setValue(ids.recentWorkplace, candidate.recentWorkplace || "");
    setValue(ids.workFrom, candidate.workFrom || "");
    setValue(ids.workTo, candidate.workTo || "");
    setValue(ids.position, candidate.position || "");
    setValue(ids.jobDescription, candidate.jobDescription || "");

    modalApi?.open?.();
  }

  /*
   * Khởi tạo xử lý form thêm/sửa ứng viên (validate + lưu localStorage)
   * Param: options - { storage, modal, onSaved }
   * Created by Dung - 17/12/2023
   */
  function initCandidateForm({ storage, modal, onSaved: onSavedCb } = {}) {
    storageApi = storage;
    modalApi = modal;
    onSaved = onSavedCb;

    document.getElementById("open-candidate-modal")?.addEventListener("click", () => {
      editingId = null;
      editingOriginal = { email: "", phone: "" };
      clearForm();
      setMode(FORM_MODE.ADD);
    });

    document.querySelectorAll(".modal-close, .btn-cancel").forEach((closeElement) =>
      closeElement.addEventListener("click", () => {
        editingId = null;
        editingOriginal = { email: "", phone: "" };
        setMode(FORM_MODE.ADD);
      })
    );

    document.querySelector(".btn-save")?.addEventListener("click", () => {
      const fullName = getInputValue(ids.fullName);
      const dob = getInputValue(ids.dob);
      const gender = getSelectValue(ids.gender);
      const region = getSelectValue(ids.region);
      const phone = getInputValue(ids.phone);
      const email = getInputValue(ids.email);
      const address = getInputValue(ids.address);
      const educationLevel = getSelectValue(ids.educationLevel);
      const school = getSelectValue(ids.school);
      const major = getSelectValue(ids.major);

      const appliedDateRaw = getInputValue(ids.appliedDate);
      const appliedDate = formatDate ? formatDate(appliedDateRaw) : appliedDateRaw;

      const source = getSelectValue(ids.source);
      const recruiter = getSelectValue(ids.recruiter);
      const referrer = getSelectValue(ids.referrer);
      const quickAddReferrerToPool =
        document.getElementById(ids.quick)?.checked || false;

      const recentWorkplace = getInputValue(ids.recentWorkplace);
      const workFrom = getInputValue(ids.workFrom);
      const workTo = getInputValue(ids.workTo);
      const position = getInputValue(ids.position);
      const jobDescription = getInputValue(ids.jobDescription);

      if (!fullName) {
        showToast?.(TOAST_TYPE.ERROR, "Vui lòng nhập họ và tên");
        return;
      }
      if (!appliedDateRaw) {
        showToast?.(TOAST_TYPE.ERROR, "Vui lòng chọn ngày ứng tuyển");
        return;
      }

      const payload = {
        fullName,
        email,
        phone,
        source: source || "Thêm thủ công",
        position,
        appliedDate,
        educationLevel,
        school,
        major,
        recentWorkplace,
        recruiter,
        region,
        referrer,
        dob,
        gender,
        address,
        workFrom,
        workTo,
        jobDescription,
        quickAddReferrerToPool,
      };

      const saveBtn = document.querySelector(".btn-save");
      const mode = saveBtn?.dataset.mode || (editingId ? FORM_MODE.EDIT : FORM_MODE.ADD);
      const editId = saveBtn?.dataset.editId || editingId;

      const listForCheck = storageApi?.getCandidates?.() || [];
      const isEdit = mode === FORM_MODE.EDIT && Boolean(editId);
      const emailNow = normalizeEmail
        ? normalizeEmail(email)
        : String(email || "").trim().toLowerCase();
      const phoneNow = normalizePhone
        ? normalizePhone(phone)
        : String(phone || "").trim();

      const shouldCheckDuplicate =
        !isEdit ||
        emailNow !== editingOriginal.email ||
        phoneNow !== editingOriginal.phone;

      if (shouldCheckDuplicate) {
        const duplicates = findDuplicateCandidates
          ? findDuplicateCandidates(
              { id: editId || null, email, phone },
              listForCheck,
              editId || null
            )
          : [];
        if (duplicates.length > 0) {
          showToast?.(
            TOAST_TYPE.ERROR,
            `Phát hiện trùng theo email/số điện thoại với ${duplicates.length} ứng viên khác.`
          );
        }
      }

      if (
        mode === FORM_MODE.EDIT &&
        editId &&
        storageApi?.getCandidates &&
        storageApi?.setCandidates
      ) {
        const candidateList = storageApi.getCandidates();
        const candidateIndex = (candidateList || []).findIndex(
          (candidate) => String(candidate?.id) === String(editId)
        );
        if (candidateIndex >= 0) {
          candidateList[candidateIndex] = {
            ...candidateList[candidateIndex],
            ...payload,
            id: candidateList[candidateIndex].id,
          };
          storageApi.setCandidates(candidateList);
        } else {
          storageApi.addCandidate?.({
            id: toId ? toId() : Date.now(),
            ...DEFAULT_CANDIDATE,
            ...payload,
          });
        }
      } else {
        storageApi?.addCandidate?.({
          id: toId ? toId() : Date.now(),
          ...DEFAULT_CANDIDATE,
          ...payload,
        });
      }

      modalApi?.close?.();
      showToast?.(
        TOAST_TYPE.SUCCESS,
        mode === FORM_MODE.EDIT ? "Cập nhật thành công" : "Thêm ứng viên thành công"
      );
      onSaved?.();
    });
  }

  App.features.candidateForm = { initCandidateForm, openEditCandidate };
})(window);
