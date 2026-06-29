document.addEventListener("DOMContentLoaded", function () {
  var API = window.API;

  function getFormData(form) {
    var data = {};
    var fd = new FormData(form);
    fd.forEach(function (value, key) {
      data[key] = value;
    });
    return data;
  }

  function setLoading(btn, loading, text) {
    if (!btn) return;
    btn.disabled = loading;
    if (loading) {
      btn._origText = btn._origText || btn.innerHTML;
      btn.innerHTML =
        '<span class="material-symbols-outlined animate-spin text-[18px]">progress_activity</span> ' +
        (text || "Processing...");
      btn.classList.add("opacity-70", "cursor-not-allowed");
    } else {
      btn.innerHTML = btn._origText || text || "Submit";
      btn.classList.remove("opacity-70", "cursor-not-allowed");
    }
  }

  function showMessage(container, type, text) {
    if (!container) return;
    container.classList.remove("hidden", "border-l-primary-container", "border-l-error", "bg-[#F0F4FF]", "bg-error-container/10");
    container.classList.add("flex");
    if (type === "error") {
      container.classList.add("border-l-error", "bg-error-container/10");
    } else {
      container.classList.add("border-l-primary-container", "bg-[#F0F4FF]");
    }
    var icon = container.querySelector(".msg-icon");
    var textEl = container.querySelector(".msg-text");
    if (icon) icon.textContent = type === "error" ? "warning" : "check_circle";
    if (textEl) textEl.textContent = text;
  }

  function hideMessage(container) {
    if (!container) return;
    container.classList.add("hidden");
    container.classList.remove("flex");
  }

  function navigate(url) {
    if (url.startsWith('/')) {
      var path = window.location.pathname;
      var relativePath;
      if (path.includes('public/')) {
        var publicIndex = path.indexOf('public/');
        relativePath = path.substring(publicIndex + 7);
      } else {
        relativePath = path.substring(1);
      }
      var depth = (relativePath.match(/\//g) || []).length;
      var prefix = '../'.repeat(depth);
      url = prefix + url.substring(1);
    }
    window.location.href = url;
  }

  function getParam(name) {
    var params = new URLSearchParams(window.location.search);
    return params.get(name);
  }

  function updateApiPanel(result) {
    var endpointEl = document.getElementById("api-endpoint");
    var methodEl = document.getElementById("api-method");
    var reqHeadersEl = document.getElementById("api-req-headers");
    var reqPayloadEl = document.getElementById("api-req-payload");
    var statusEl = document.getElementById("api-status");
    var timeEl = document.getElementById("api-time");
    var resHeadersEl = document.getElementById("api-res-headers");
    var resBodyEl = document.getElementById("api-res-body");
    var panel = document.getElementById("api-panel");

    if (!panel) return;
    panel.classList.remove("hidden");

    var method = (result.method || "POST").toUpperCase();

    if (endpointEl) endpointEl.textContent = "/api/" + (result.endpoint || "");
    if (methodEl) {
      methodEl.textContent = method;
      var colorMap = {
        GET: "text-green-600",
        POST: "text-blue-600",
        PUT: "text-orange-600",
        PATCH: "text-purple-600",
        DELETE: "text-red-600",
      };
      methodEl.className =
        "font-code text-code font-bold " +
        (colorMap[method] || "text-blue-600");
    }
    if (reqHeadersEl)
      reqHeadersEl.textContent = JSON.stringify(
        { "Content-Type": "application/json", Accept: "application/json" },
        null,
        2
      );
    if (reqPayloadEl)
      reqPayloadEl.textContent = result.requestData
        ? JSON.stringify(result.requestData, null, 2)
        : "{}";
    if (statusEl) {
      statusEl.textContent = result.status + " " + (result.statusText || "");
      var statusColor =
        result.status >= 200 && result.status < 300
          ? "text-green-600"
          : "text-red-600";
      statusEl.className = "font-code text-code font-bold " + statusColor;
    }
    if (timeEl) timeEl.textContent = result.responseTime + "ms";
    if (resHeadersEl)
      resHeadersEl.textContent = result.responseHeaders
        ? JSON.stringify(result.responseHeaders, null, 2)
        : "{}";
    if (resBodyEl)
      resBodyEl.textContent = result.responseBody
        ? JSON.stringify(result.responseBody, null, 2)
        : "{}";
  }

  function copyResponse() {
    var el = document.getElementById("api-res-body");
    if (!el) return;
    var text = el.textContent;
    navigator.clipboard.writeText(text).catch(function () {});
    var btn = document.getElementById("copy-response-btn");
    if (btn) {
      var orig = btn.innerHTML;
      btn.innerHTML = '<span class="material-symbols-outlined text-[16px]">done</span>';
      setTimeout(function () {
        btn.innerHTML = orig;
      }, 1500);
    }
  }

  function downloadResponse() {
    var el = document.getElementById("api-res-body");
    if (!el) return;
    var text = el.textContent;
    var blob = new Blob([text], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "response.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  function clearResponse() {
    var panel = document.getElementById("api-panel");
    if (panel) panel.classList.add("hidden");
  }

  var copyBtn = document.getElementById("copy-response-btn");
  if (copyBtn) copyBtn.addEventListener("click", copyResponse);
  var dlBtn = document.getElementById("download-response-btn");
  if (dlBtn) dlBtn.addEventListener("click", downloadResponse);
  var clearBtn = document.getElementById("clear-response-btn");
  if (clearBtn) clearBtn.addEventListener("click", clearResponse);

  function setupInputFocus(containerSelector) {
    var container =
      typeof containerSelector === "string"
        ? document.querySelector(containerSelector)
        : containerSelector;
    if (!container) return;
    var inputs = container.querySelectorAll("input");
    inputs.forEach(function (input) {
      input.addEventListener("focus", function () {
        var label = input
          .closest(".flex.flex-col")
          ?.querySelector("label");
        if (label) label.classList.add("text-primary");
      });
      input.addEventListener("blur", function () {
        var label = input
          .closest(".flex.flex-col")
          ?.querySelector("label");
        if (label) label.classList.remove("text-primary");
      });
    });
  }

  window.togglePassword = function (inputId) {
    var input = document.getElementById(inputId);
    if (!input) return;
    var icon = input
      .closest(".relative")
      ?.querySelector(".material-symbols-outlined");
    if (input.type === "password") {
      input.type = "text";
      if (icon) icon.textContent = "visibility_off";
    } else {
      input.type = "password";
      if (icon) icon.textContent = "visibility";
    }
  };

  function setupOtpInputs() {
    var container = document.getElementById("otp-container");
    if (!container) return;
    var inputs = container.querySelectorAll("input");
    inputs.forEach(function (input, index) {
      input.addEventListener("keyup", function (e) {
        if (e.key >= "0" && e.key <= "9") {
          if (index < inputs.length - 1) inputs[index + 1].focus();
        } else if (e.key === "Backspace") {
          if (index > 0) inputs[index - 1].focus();
        }
      });
      input.addEventListener("input", function () {
        input.value = input.value.replace(/[^0-9]/g, "");
      });
    });
  }

  function getOtpValue() {
    var container = document.getElementById("otp-container");
    if (!container) return "";
    var inputs = container.querySelectorAll("input");
    var val = "";
    inputs.forEach(function (inp) {
      val += inp.value;
    });
    return val;
  }

  function startOtpCountdown(duration, displayEl, resendBtn) {
    if (!displayEl) return;
    var timer = duration;
    var interval = setInterval(function () {
      var m = Math.floor(timer / 60);
      var s = timer % 60;
      displayEl.textContent =
        String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
      if (resendBtn) resendBtn.disabled = true;
      if (--timer < 0) {
        clearInterval(interval);
        if (displayEl) displayEl.textContent = "00:00";
        if (resendBtn) {
          resendBtn.disabled = false;
          resendBtn.textContent = "Resend Code";
        }
      }
    }, 1000);
    return interval;
  }

  window.select2FAOption = function (id) {
    document.querySelectorAll(".option-card").forEach(function (c) {
      c.classList.remove("selected");
    });
    var card = document.getElementById(id);
    if (card) card.classList.add("selected");
    var btn = document.getElementById("proceed-button");
    if (btn) {
      btn.disabled = false;
      btn.classList.remove("opacity-50", "cursor-not-allowed");
    }
  };

  var registerForm = document.getElementById("register-form");
  if (registerForm) {
    var registerMsg = document.getElementById("register-status-message");
    setupInputFocus(registerForm);

    registerForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      hideMessage(registerMsg);
      var btn = registerForm.querySelector('button[type="submit"]');
      var data = getFormData(registerForm);

      if (data.password !== data.confirm_password) {
        showMessage(registerMsg, "error", "Passwords do not match.");
        return;
      }

      setLoading(btn, true, "Creating Account...");
      var result = await API.register(data);
      setLoading(btn, false);
      updateApiPanel(result);

      if (result.success) {
        navigate("/register/register-success.html");
      } else {
        showMessage(
          registerMsg,
          "error",
          result.message || "Registration failed."
        );
      }
    });
  }

  var loginForm = document.getElementById("login-form");
  if (loginForm) {
    var loginMsg = document.getElementById("login-status-message");
    setupInputFocus(loginForm);

    loginForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      hideMessage(loginMsg);
      var btn = loginForm.querySelector('button[type="submit"]');
      var data = getFormData(loginForm);

      setLoading(btn, true, "Signing In...");
      var result = await API.login(data);
      setLoading(btn, false);
      updateApiPanel(result);

      if (result.success) {
        var resp = result.responseBody;
        if (resp && resp.requires_otp) {
          navigate("/otp/otp-verification.html?email=" + encodeURIComponent(data.email));
        } else if (resp && resp.requires_2fa) {
          navigate("/2fa/two-factor.html");
        } else {
          navigate("/login/login-success.html");
        }
      } else {
        showMessage(
          loginMsg,
          "error",
          result.message || "Login failed."
        );
      }
    });
  }

  var forgotForm = document.getElementById("forgot-password-form");
  if (forgotForm) {
    var forgotMsg = document.getElementById("forgot-status-message");
    setupInputFocus(forgotForm);

    var forgotBtnText = document.getElementById("forgot-btn-text");
    var methodCards = forgotForm.querySelectorAll(".reset-method-card");
    var selectedRadio = forgotForm.querySelector('input[name="reset_method"]:checked');
    var currentMethod = selectedRadio ? selectedRadio.value : "otp";

    function updateForgotUI(method) {
      methodCards.forEach(function (card) {
        card.classList.remove("selected");
        var radio = card.querySelector('input[type="radio"]');
        var icon = card.querySelector(".material-symbols-outlined");
        var text = card.querySelector("span:last-child");
        if (radio && radio.value === method) {
          card.classList.add("selected");
          if (icon) {
            icon.classList.remove("text-secondary");
            icon.classList.add("text-primary");
          }
          if (text) text.classList.add("text-on-surface");
        } else {
          if (icon) {
            icon.classList.remove("text-primary");
            icon.classList.add("text-secondary");
          }
          if (text) text.classList.remove("text-on-surface");
        }
      });
      if (forgotBtnText) {
        forgotBtnText.textContent = method === "otp" ? "Send Reset Code" : "Send Reset Link";
      }
    }

    updateForgotUI(currentMethod);

    methodCards.forEach(function (card) {
      var radio = card.querySelector('input[type="radio"]');
      if (radio) {
        radio.addEventListener("change", function () {
          currentMethod = radio.value;
          updateForgotUI(currentMethod);
        });
      }
    });

    forgotForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      hideMessage(forgotMsg);
      var btn = forgotForm.querySelector('button[type="submit"]');
      var data = getFormData(forgotForm);
      data.method = currentMethod;

      setLoading(btn, true, "Sending...");
      var result = await API.forgotPassword(data);
      setLoading(btn, false);
      updateApiPanel(result);

      if (result.success) {
        if (currentMethod === "link") {
          navigate(
            "/forgotpassword/reset-password-link.html?email=" +
              encodeURIComponent(data.email)
          );
        } else {
          navigate(
            "/otp/otp-verification.html?email=" +
              encodeURIComponent(data.email) +
              "&type=reset"
          );
        }
      } else {
        showMessage(
          forgotMsg,
          "error",
          result.message || "Request failed."
        );
      }
    });
  }

  var otpForm = document.getElementById("otp-verify-form");
  if (otpForm) {
    var otpMsg = document.getElementById("otp-status-message");
    var timerEl = document.getElementById("otp-timer");
    var resendBtn = document.getElementById("otp-resend-btn");
    var otpType = getParam("type") || "";
    var otpEmail = getParam("email") || "";
    setupOtpInputs();
    var countdownInterval;

    if (otpType === "reset") {
      var otpHeading = otpForm.querySelector("h1");
      var otpDesc = otpForm.querySelector(".otp-desc");
      if (otpHeading) otpHeading.textContent = "Reset your password";
      if (otpDesc)
        otpDesc.textContent =
          "We've sent a password reset code to " +
          otpEmail +
          ". Enter the 6-digit code below.";
    }

    function startOtpTimer() {
      if (countdownInterval) clearInterval(countdownInterval);
      countdownInterval = startOtpCountdown(120, timerEl, resendBtn);
    }
    startOtpTimer();

    otpForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      hideMessage(otpMsg);
      var btn = otpForm.querySelector('button[type="submit"]');
      var otp = getOtpValue();
      var email = otpEmail;

      if (otp.length !== 6) {
        showMessage(otpMsg, "error", "Please enter the complete 6-digit code.");
        return;
      }

      setLoading(btn, true, "Verifying...");
      var result = await API.verifyOtp({ otp: otp, email: email });
      setLoading(btn, false);
      updateApiPanel(result);

      if (result.success) {
        var token =
          (result.responseBody && (result.responseBody.reset_token || result.responseBody.token)) || "";
        if (otpType === "reset") {
          navigate(
            "/changepassword/change-password.html?email=" +
              encodeURIComponent(email) +
              "&token=" +
              encodeURIComponent(token) +
              "&type=reset"
          );
        } else {
          navigate("/otp/otp-success.html" + (email ? "?email=" + encodeURIComponent(email) : ""));
        }
      } else {
        showMessage(otpMsg, "error", result.message || "Verification failed.");
      }
    });

    if (resendBtn) {
      resendBtn.addEventListener("click", async function () {
        var email = getParam("email") || "";
        resendBtn.disabled = true;
        resendBtn.textContent = "Sending...";
        var result = await API.resendOtp({ email: email });
        if (result.success) {
          resendBtn.textContent = "Code Sent!";
          startOtpTimer();
          setTimeout(function () {
            resendBtn.textContent = "Resend Code";
          }, 2000);
        } else {
          resendBtn.textContent = "Resend Code";
          resendBtn.disabled = false;
          showMessage(
            otpMsg,
            "error",
            result.message || "Failed to resend code."
          );
        }
      });
    }
  }

  var changePwForm = document.getElementById("change-password-form");
  if (changePwForm) {
    var changePwMsg = document.getElementById("change-pw-status-message");
    var cpType = getParam("type") || "";
    var cpEmail = getParam("email") || "";
    var cpToken = getParam("token") || "";
    var isReset = cpType === "reset";

    if (isReset) {
      var oldPwGroup = document.getElementById("old_password");
      if (oldPwGroup) {
        var oldPwContainer = oldPwGroup.closest(".flex.flex-col");
        if (oldPwContainer) oldPwContainer.classList.add("hidden");
        oldPwGroup.removeAttribute("required");
      }
      var titleEl = changePwForm.querySelector("h1");
      if (titleEl) titleEl.textContent = "Set New Password";
      var descEl = changePwForm.querySelector(".cp-desc");
      if (descEl)
        descEl.textContent =
          "Choose a new password for your account. You'll use it to sign in going forward.";
      var btnText = changePwForm.querySelector('button[type="submit"] span');
      if (btnText) btnText.textContent = "Reset Password";
    }

    setupInputFocus(changePwForm);

    changePwForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      hideMessage(changePwMsg);
      var btn = changePwForm.querySelector('button[type="submit"]');
      var data = getFormData(changePwForm);

      if (data.new_password !== data.confirm_password) {
        showMessage(changePwMsg, "error", "New passwords do not match.");
        return;
      }

      setLoading(btn, true, isReset ? "Resetting..." : "Updating...");
      var result;
      if (isReset && cpToken) {
        result = await API.resetPassword({
          email: cpEmail,
          token: cpToken,
          password: data.new_password,
        });
      } else {
        result = await API.changePassword(data);
      }
      setLoading(btn, false);
      updateApiPanel(result);

      if (result.success) {
        navigate("/changepassword/change-password-success.html");
      } else {
        showMessage(
          changePwMsg,
          "error",
          result.message || "Failed to change password."
        );
      }
    });
  }

  var twoFaForm = document.getElementById("two-factor-form");
  if (twoFaForm) {
    var twoFaMsg = document.getElementById("2fa-status-message");
    var twoFaBtn = twoFaForm.querySelector('button[type="submit"]');
    setupOtpInputs();

    twoFaForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      hideMessage(twoFaMsg);
      var code = getOtpValue();

      if (code.length !== 6) {
        showMessage(twoFaMsg, "error", "Please enter the complete 6-digit code from your Authenticator app.");
        return;
      }

      setLoading(twoFaBtn, true, "Verifying...");
      var result = await API.verify2FA({ code: code });
      setLoading(twoFaBtn, false);
      updateApiPanel(result);

      if (result.success) {
        navigate("/2fa/two-factor-success.html");
      } else {
        showMessage(twoFaMsg, "error", result.message || "Verification failed.");
      }
    });
  }

  var twoFaSetupForm = document.getElementById("two-factor-setup-form");
  if (twoFaSetupForm) {
    var twoFaSetupMsg = document.getElementById("2fa-setup-status-message");
    setupInputFocus(twoFaSetupForm);

    twoFaSetupForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      hideMessage(twoFaSetupMsg);
      var btn = twoFaSetupForm.querySelector('button[type="submit"]');
      var data = getFormData(twoFaSetupForm);
      data.code = getOtpValue();

      if (!data.code || data.code.length !== 6) {
        showMessage(twoFaSetupMsg, "error", "Please enter the complete 6-digit code from your Google Authenticator app.");
        return;
      }

      setLoading(btn, true, "Verifying Setup...");
      var result = await API.enable2FA(data);
      setLoading(btn, false);
      updateApiPanel(result);

      if (result.success) {
        navigate("/2fa/2fa-setup-success.html");
      } else {
        showMessage(twoFaSetupMsg, "error", "Failed to enable Google Authenticator.");
      }
    });
  }

  var resendForm = document.getElementById("resend-otp-form");
  if (resendForm) {
    var resendMsg = document.getElementById("resend-status-message");
    setupInputFocus(resendForm);

    resendForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      hideMessage(resendMsg);
      var btn = resendForm.querySelector('button[type="submit"]');
      var data = getFormData(resendForm);

      setLoading(btn, true, "Sending...");
      var result = await API.resendOtp(data);
      setLoading(btn, false);
      updateApiPanel(result);

      if (result.success) {
        navigate("/otp/resend-otp-success.html");
      } else {
        showMessage(
          resendMsg,
          "error",
          result.message || "Failed to resend code."
        );
      }
    });
  }

  var resetLinkForm = document.getElementById("reset-link-form");
  if (resetLinkForm) {
    var resetLinkMsg = document.getElementById("reset-link-status-message");
    setupInputFocus(resetLinkForm);

    resetLinkForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      hideMessage(resetLinkMsg);
      var btn = resetLinkForm.querySelector('button[type="submit"]');
      var data = getFormData(resetLinkForm);

      if (data.new_password !== data.confirm_password) {
        showMessage(resetLinkMsg, "error", "Passwords do not match.");
        return;
      }

      setLoading(btn, true, "Resetting...");
      var result = await API.resetPassword({
        email: data.email,
        token: data.token,
        password: data.new_password,
      });
      setLoading(btn, false);
      updateApiPanel(result);

      if (result.success) {
        navigate("/changepassword/change-password-success.html");
      } else {
        showMessage(
          resetLinkMsg,
          "error",
          result.message || "Failed to reset password."
        );
      }
    });
  }

  var successMessageEl = document.getElementById("generic-success-message");
  if (successMessageEl) {
    var msg = getParam("message");
    if (msg) successMessageEl.textContent = msg;
  }

  var errorMessageEl = document.getElementById("generic-error-message");
  if (errorMessageEl) {
    var errMsg = getParam("message");
    if (errMsg) errorMessageEl.textContent = errMsg;
    var errCode = getParam("code") || "";
    var errCodeEl = document.getElementById("generic-error-code");
    if (errCodeEl && errCode) errCodeEl.textContent = errCode;
  }

  var otpSuccessRedirect = document.getElementById("otp-success-redirect");
  if (otpSuccessRedirect) {
    otpSuccessRedirect.addEventListener("click", function () {
      navigate("/login/login.html");
    });
  }

  var continueBtn = document.getElementById("continue-btn");
  if (continueBtn) {
    continueBtn.addEventListener("click", function () {
      var href = continueBtn.getAttribute("data-href") || "/login/login.html";
      navigate(href);
    });
  }
});
