/**
 * Admin Login / Quote Builder front-end interactions.
 */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("admin-login-form");
    const subtitle = document.getElementById("admin-subtitle");
    const passwordWrap = document.getElementById("admin-password-wrap");
    const submitBtn = document.getElementById("admin-submit-btn");
    const toggleBtn = document.getElementById("admin-toggle-btn");
    const emailInput = document.getElementById("admin-email");
    const passwordInput = document.getElementById("admin-password");
    const msgEl = document.getElementById("admin-msg");
    const errEl = document.getElementById("admin-err");

    if (!form) return;

    let mode = "signin";

    function clearMessages() {
      msgEl.textContent = "";
      msgEl.style.display = "none";
      errEl.textContent = "";
      errEl.style.display = "none";
    }

    function updateMode() {
      const isReset = mode === "reset";
      subtitle.textContent = isReset ? "Reset your password" : "Owner access";
      passwordWrap.style.display = isReset ? "none" : "block";
      submitBtn.textContent = isReset ? "Send reset link" : "Sign in";
      toggleBtn.textContent = isReset ? "Back to sign in" : "Forgot your password?";
      clearMessages();
    }

    toggleBtn.addEventListener("click", function () {
      mode = mode === "reset" ? "signin" : "reset";
      updateMode();
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearMessages();

      const email = (emailInput.value || "").trim();
      const password = passwordInput.value || "";

      if (mode === "reset") {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          errEl.textContent = "Could not send the reset email. Check the address and try again.";
          errEl.style.display = "block";
          return;
        }
        msgEl.textContent = "Check your email for a link to set a new password.";
        msgEl.style.display = "block";
        return;
      }

      if (!email || !password) {
        errEl.textContent = "Email or password is incorrect.";
        errEl.style.display = "block";
        return;
      }

      errEl.textContent = "Email or password is incorrect.";
      errEl.style.display = "block";
    });
  });
})();
