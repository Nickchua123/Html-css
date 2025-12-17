// Constants to avoid magic strings
(function (root) {
  const App = (root.App = root.App || {});

  const TOAST_TYPE = {
    SUCCESS: "success",
    ERROR: "error",
  };

  const STAGE = {
    NEW: "Mới",
  };

  const FORM_MODE = {
    ADD: "add",
    EDIT: "edit",
  };

  const DEFAULT_CANDIDATE = {
    campaign: "",
    jobPosting: "",
    stage: STAGE.NEW,
    rating: 0,
    department: "",
    personaFit: "Trung bình",
    intakeInfo: "",
    talentPool: "",
    highlight: false,
    avatarColor: "avatar-blue",
  };

  App.constants = { TOAST_TYPE, STAGE, FORM_MODE, DEFAULT_CANDIDATE };
})(window);
