/* 幀彩片場 PixSet — 前端互動腳本（純靜態展示版，無後端連接） */

(function () {
  "use strict";

  // 1. 手機版導航欄開關
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. 產品分類篩選
  const filterBtns = document.querySelectorAll("[data-filter]");
  const productCards = document.querySelectorAll(".product-card[data-category]");
  if (filterBtns.length && productCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const target = btn.getAttribute("data-filter");
        filterBtns.forEach(function (b) {
          b.classList.remove("active");
        });
        btn.classList.add("active");

        productCards.forEach(function (card) {
          const cat = card.getAttribute("data-category");
          if (target === "all" || cat === target) {
            card.classList.remove("is-hidden");
          } else {
            card.classList.add("is-hidden");
          }
        });
      });
    });
  }

  // 3. 產品卡片「預約此項」自動帶入下拉選項並跳轉
  const bookServiceSelect = document.getElementById("bookService");
  document.querySelectorAll("[data-book-service]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const serviceName = btn.getAttribute("data-book-service");
      if (bookServiceSelect && serviceName) {
        bookServiceSelect.value = serviceName;
      }
      const bookingSection = document.getElementById("booking");
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // 4. 預設預約日期為明天，並綁定時段按鈕
  const bookDateInput = document.getElementById("bookDate");
  if (bookDateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const dd = String(tomorrow.getDate()).padStart(2, "0");
    const minStr = yyyy + "-" + mm + "-" + dd;
    bookDateInput.min = minStr;
    if (!bookDateInput.value) {
      bookDateInput.value = minStr;
    }
  }

  const slotInput = document.getElementById("bookSlot");
  const slotPills = document.querySelectorAll(".slot-pill[data-slot]");
  if (slotPills.length && slotInput) {
    slotPills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        slotPills.forEach(function (p) {
          p.classList.remove("selected");
        });
        pill.classList.add("selected");
        slotInput.value = pill.getAttribute("data-slot");
      });
    });
  }

  // 5. 共用展示確認彈窗
  const modal = document.getElementById("demoModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalNote = document.getElementById("modalNote");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  function openDemoModal(title, rows, noteText) {
    if (!modal || !modalSummary) return;
    if (modalTitle) modalTitle.textContent = title;
    modalSummary.innerHTML = "";
    rows.forEach(function (row) {
      const div = document.createElement("div");
      const strong = document.createElement("strong");
      strong.textContent = row.label + "：";
      const span = document.createElement("span");
      span.textContent = row.value;
      div.appendChild(strong);
      div.appendChild(span);
      modalSummary.appendChild(div);
    });
    if (modalNote) modalNote.textContent = noteText;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeDemoModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeDemoModal);
  }
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeDemoModal();
    });
  }

  // 6. 網上預約表單（純前端展示，不送出至伺服器）
  const bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    bookingForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const branch = document.getElementById("bookBranch").value;
      const service = document.getElementById("bookService").value;
      const dateVal = document.getElementById("bookDate").value || "未選擇";
      const slotVal = (slotInput && slotInput.value) || "14:00";
      const nameVal = document.getElementById("bookName").value.trim() || "客人";
      const phoneVal = document.getElementById("bookPhone").value.trim() || "未填寫";

      openDemoModal(
        "預約意向已預覽（介面展示）",
        [
          { label: "分店", value: branch },
          { label: "服務項目", value: service },
          { label: "預約時間", value: dateVal + " " + slotVal },
          { label: "聯絡人", value: nameVal + "（" + phoneVal + "）" }
        ],
        "提示：此為網上預約介面靜態展示版，尚未接駁後端資料庫與即時 WhatsApp 通知功能。"
      );
    });
  }

  // 7. 加盟合作申請表單（純前端展示，不送出至伺服器）
  const franchiseForm = document.getElementById("franchiseForm");
  if (franchiseForm) {
    franchiseForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("franName").value.trim() || "意向夥伴";
      const contact = document.getElementById("franContact").value.trim() || "未填寫";
      const district = document.getElementById("franDistrict").value;
      const budget = document.getElementById("franBudget").value;

      openDemoModal(
        "加盟諮詢資料已預覽（介面展示）",
        [
          { label: "聯絡人", value: name + "（" + contact + "）" },
          { label: "意向地區", value: district },
          { label: "預計投入預算", value: budget }
        ],
        "提示：此為加盟諮詢介面靜態展示版，未接駁後端系統；實際加盟以線下簽署披露文件與 2 週見習評估為準。"
      );
    });
  }

  // 8. 加盟頁 FAQ 手風琴開關
  document.querySelectorAll("[data-faq-btn]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const item = btn.closest(".faq-item");
      if (item) {
        item.classList.toggle("open");
      }
    });
  });
})();
