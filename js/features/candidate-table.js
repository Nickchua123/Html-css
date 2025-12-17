// render table + edit action
(function (root) {
  const App = (root.App = root.App || {});
  App.features = App.features || {};

  /*
   * Render bảng ứng viên + gắn action sửa
   * Param: options - cấu hình tbody/candidates/duplicateIds/onEditCandidate
   * Created by Dung - 17/12/2023
   */
  function renderCandidateTable({
    tbodyId = "candidate-table-body",
    candidates = [],
    duplicateIds = new Set(),
    onEditCandidate,
  } = {}) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;

    tbody.innerHTML = "";

    const getInitial = (name) => {
      if (!name) return "?";
      const parts = String(name).trim().split(/\s+/);
      if (parts.length === 1) return parts[0][0].toUpperCase();
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    };

    const getPersonaClass = (personaFit) => {
      if (!personaFit) return "tag-neutral";
      const fit = String(personaFit).toLowerCase();
      if (fit.includes("cao") || fit.includes("high")) return "tag-success";
      if (fit.includes("trung")) return "tag-neutral";
      return "tag-warning";
    };

    const createCell = (content, className) => {
      const td = document.createElement("td");
      if (className) td.className = className;
      if (content instanceof Node) td.appendChild(content);
      else {
        const isEmpty =
          content === null ||
          content === undefined ||
          (typeof content === "string" && content.trim() === "");
        td.textContent = isEmpty ? "- -" : String(content);
      }
      return td;
    };

    const parseRating = (rating) => {
      if (typeof rating === "number") return rating;
      if (!rating) return 0;
      const m = String(rating).match(/(\d+(\.\d+)?)/);
      return m ? parseFloat(m[1]) : 0;
    };

    const createRatingStars = (ratingValue) => {
      const rating = Math.max(0, Math.min(5, parseRating(ratingValue)));
      const rounded = Math.round(rating * 2) / 2;

      const wrap = document.createElement("div");
      wrap.className = "rating-stars";
      wrap.setAttribute("aria-label", `Đánh giá ${rounded}/5`);

      for (let i = 1; i <= 5; i++) {
        const star = document.createElement("span");
        star.className = "star";
        if (rounded >= i) star.classList.add("filled");
        else if (rounded >= i - 0.5) star.classList.add("half");
        star.textContent = "★";
        wrap.appendChild(star);
      }
      return wrap;
    };

    candidates.forEach((candidate) => {
      const row = document.createElement("tr");
      if (candidate?.highlight || (candidate?.id && duplicateIds.has(candidate.id))) {
        row.classList.add("row-highlight");
      }

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      row.appendChild(createCell(checkbox, "col-check"));

      const nameCell = document.createElement("div");
      nameCell.className = "name-cell";
      const avatar = document.createElement("span");
      avatar.className = `avatar ${candidate.avatarColor || "avatar-blue"}`;
      avatar.textContent = getInitial(candidate.fullName);
      const nameInfo = document.createElement("div");
      nameInfo.className = "name-info";
      const fullName = document.createElement("div");
      fullName.className = "full-name";
      fullName.textContent = candidate.fullName || "";
      nameInfo.appendChild(fullName);
      nameCell.appendChild(avatar);
      nameCell.appendChild(nameInfo);
      row.appendChild(createCell(nameCell));

      row.appendChild(createCell(candidate.email));
      row.appendChild(createCell(candidate.phone));
      row.appendChild(createCell(candidate.source));
      row.appendChild(createCell(candidate.campaign));
      row.appendChild(createCell(candidate.position));
      row.appendChild(createCell(candidate.jobPosting));
      row.appendChild(createCell(candidate.stage));
      row.appendChild(createCell(createRatingStars(candidate.rating)));
      row.appendChild(createCell(candidate.appliedDate));
      row.appendChild(createCell(candidate.educationLevel));
      row.appendChild(createCell(candidate.school));
      row.appendChild(createCell(candidate.major));
      row.appendChild(createCell(candidate.recentWorkplace));
      row.appendChild(createCell(candidate.recruiter));
      row.appendChild(createCell(candidate.department));

      const personaTag = document.createElement("span");
      personaTag.className = `tag ${getPersonaClass(candidate.personaFit)}`;
      personaTag.textContent = candidate.personaFit || "N/A";
      row.appendChild(createCell(personaTag));

      row.appendChild(createCell(candidate.region));
      row.appendChild(createCell(candidate.referrer));
      row.appendChild(createCell(candidate.intakeInfo));
      row.appendChild(createCell(candidate.talentPool));

      const editBtn = document.createElement("button");
      editBtn.className = "action-btn edit-btn";
      editBtn.title = "Chỉnh sửa ứng viên";
      const editIcon = document.createElement("span");
      editIcon.className = "icon icon-edit";
      editBtn.appendChild(editIcon);
      editBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        onEditCandidate?.(candidate);
      });
      row.appendChild(createCell(editBtn, "col-actions"));

      tbody.appendChild(row);
    });
  }

  App.features.candidateTable = { renderCandidateTable };
})(window);
