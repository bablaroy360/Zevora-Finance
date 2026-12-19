/* ==========================================================================
   ZevoraFinance — Global UI Interactions & Form Handlers
   File: js/app.js
   ========================================================================== */

(function () {
  "use strict";

  function bindMobileNav() {
    const toggle = document.getElementById("navMobileToggle");
    const nav = document.getElementById("primaryNav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  function bindSearchForms() {
    const formIds = ["headerSearchForm", "heroSearchForm"];
    const inputIds = ["headerSearchInput", "heroSearchInput"];

    formIds.forEach((formId, index) => {
      const form = document.getElementById(formId);
      const input = document.getElementById(inputIds[index]);
      if (!form || !input) return;

      form.addEventListener("submit", function (event) {
        event.preventDefault();
        const query = input.value.trim();
        if (!query) {
          input.focus();
          return;
        }
        window.location.href = `pages/guides.html?q=${encodeURIComponent(query)}`;
      });
    });
  }

  function bindNewsletterForms() {
    const sidebarForm = document.getElementById("sidebarNewsletterForm");
    const sidebarEmail = document.getElementById("sidebarNewsletterEmail");
    const sidebarStatus = document.getElementById("sidebarNewsletterStatus");

    if (sidebarForm && sidebarEmail) {
      sidebarForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const email = sidebarEmail.value.trim();
        if (!email) return;

        if (sidebarStatus) {
          sidebarStatus.textContent = `Subscribed ${email} for weekly wealth notes.`;
        }
        sidebarForm.reset();
      });
    }

    const footerForm = document.getElementById("footerNewsletterForm");
    const footerEmail = document.getElementById("footerEmail");

    if (footerForm && footerEmail) {
      footerForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const email = footerEmail.value.trim();
        if (!email) return;

        footerForm.reset();
        const notice = document.createElement("p");
        notice.textContent = `Subscribed ${email}.`;
        notice.style.cssText = "color:#4ade80;font-size:12px;margin-top:8px;font-weight:600;";
        footerForm.insertAdjacentElement("afterend", notice);
      });
    }
  }

  function initApp() {
    bindMobileNav();
    bindSearchForms();
    bindNewsletterForms();
  }

  document.addEventListener("components:all-loaded", initApp);
  window.ZevoraApp = { initApp };
})();
