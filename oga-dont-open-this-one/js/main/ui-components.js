(function () {
  var UI = window.UI || {};

  UI.initPasswordToggles = function () {
    UI.qsa("[data-toggle-password]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var input = document.getElementById(btn.dataset.target);
        if (!input) return;
        var isPassword = input.type === "password";
        input.type = isPassword ? "text" : "password";
        var icon = btn.querySelector(".material-symbols-outlined");
        if (icon)
          icon.textContent = isPassword ? "visibility" : "visibility_off";
      });
    });
  };

  UI.initCopyButtons = function () {
    UI.qsa("[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = document.querySelector(btn.dataset.copy);
        if (target) {
          navigator.clipboard.writeText(target.textContent).catch(function () {});
          var original = btn.innerHTML;
          btn.innerHTML =
            '<span class="material-symbols-outlined text-[16px]">check</span>';
          setTimeout(function () {
            btn.innerHTML = original;
          }, 1500);
        }
      });
    });
  };

  UI.initClearResponse = function () {
    UI.qsa("[data-clear-response]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var container = document.querySelector(
          ".api-response-container",
        );
        if (container) {
          container.classList.add("hidden");
          UI.qsa(".response-body", container).forEach(function (el) {
            el.textContent = "";
          });
          UI.qsa(".response-headers", container).forEach(function (el) {
            el.textContent = "";
          });
          UI.qsa(".request-payload", container).forEach(function (el) {
            el.textContent = "";
          });
        }
      });
    });
  };

  UI.initDownloadResponse = function () {
    UI.qsa("[data-download-response]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var container = document.querySelector(
          ".api-response-container",
        );
        if (!container) return;
        var bodyEl = container.querySelector(".response-body");
        if (!bodyEl) return;
        var blob = new Blob([bodyEl.textContent], {
          type: "application/json",
        });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "response-" + Date.now() + ".json";
        a.click();
        URL.revokeObjectURL(url);
      });
    });
  };

  UI.initOtpInputs = function () {
    UI.qsa('input[maxlength="1"]').forEach(function (input, index, inputs) {
      input.addEventListener("input", function (e) {
        e.target.value = e.target.value.replace(/[^0-9]/g, "");
        if (e.target.value && index < inputs.length - 1) {
          inputs[index + 1].focus();
        }
      });
      input.addEventListener("keydown", function (e) {
        if (e.key === "Backspace" && !e.target.value && index > 0) {
          inputs[index - 1].focus();
        }
      });
    });
    var firstInput = UI.qs('input[maxlength="1"]');
    if (firstInput) firstInput.focus();
  };

  UI.handleSocialLogin = function (provider) {
    var callbackUrl = encodeURIComponent(
      window.location.origin +
        "/authentication/social-auth-callback.html",
    );
    return async function () {
      var btn = this;
      UI.setLoading(btn, true);
      var url = await window.API.getOAuthUrl(provider, callbackUrl);
      UI.setLoading(btn, false);
      if (url) {
        window.location.href = url;
      } else {
        var fallbackUrl =
          window.API.getBaseUrl() +
          "/auth/oauth/" +
          provider +
          "?redirect_uri=" +
          callbackUrl;
        window.location.href = fallbackUrl;
      }
    };
  };

  UI.init2FASetup = function () {
    var qrContainer = document.getElementById("qr-code-container");
    var secretEl = document.getElementById("totp-secret");
    var setupKeyEl = document.getElementById("setup-key");
    if (!qrContainer && !secretEl) return;
    var loadBtn =
      document.getElementById("load-setup") ||
      document.querySelector("[data-load-2fa-setup]");
    if (loadBtn) {
      loadBtn.addEventListener("click", async function () {
        UI.setLoading(loadBtn, true);
        var response = await window.API.get2FASecret();
        UI.setLoading(loadBtn, false);
        if (response.success) {
          var data =
            response.responseBody?.data || response.responseBody || {};
          var secret = data.secret || data.totp_secret || "";
          var qrUrl = data.qr_code_url || data.qr_url || "";
          var otpUrl = data.otp_url || "";
          if (secretEl) secretEl.textContent = secret;
          if (setupKeyEl) setupKeyEl.textContent = secret;
          if (qrContainer && (qrUrl || otpUrl)) {
            qrContainer.innerHTML =
              '<img src="' +
              (qrUrl || otpUrl) +
              '" alt="Scan with Google Authenticator" class="mx-auto" />';
          } else if (qrContainer && secret) {
            qrContainer.innerHTML =
              '\n              <div class="bg-surface-container-low rounded-lg p-4 text-center">\n                <p class="font-code-block text-code-block text-on-surface-variant mb-2">No QR URL returned. Use secret manually:</p>\n                <p class="font-code-block text-code-block text-primary font-bold text-lg select-all">' +
              secret +
              '</p>\n              </div>';
          }
        } else {
          var msg =
            response.responseBody?.error?.message ||
            "Failed to generate 2FA secret";
          if (secretEl)
            secretEl.textContent = "Error: " + msg;
          if (qrContainer) {
            qrContainer.innerHTML =
              '<div class="bg-error-container/20 text-error rounded-lg p-4 text-center">' +
              msg +
              "</div>";
          }
        }
        var container = document.querySelector(
          ".api-response-container",
        );
        if (container) UI.displayResponse(container, response);
      });
    }
  };

  UI.init2FATabs = function () {
    var tablist = document.querySelector('[role="tablist"]');
    if (!tablist) return;
    var tabs = tablist.querySelectorAll('[role="tab"]');
    var desc = document.getElementById("code-description");
    var methodSelect = document.getElementById("method");
    var descriptions = {
      authenticator:
        "Enter the 6-digit code from Google Authenticator.",
      sms: "Enter the code sent via SMS to your registered phone.",
      email: "Enter the code sent to your registered email.",
      backup_code: "Enter one of your backup recovery codes.",
    };
    var methodMap = {
      "Google Auth": "authenticator",
      SMS: "sms",
      Email: "email",
      "Backup Code": "backup_code",
    };
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) {
          t.setAttribute("aria-selected", "false");
          t.classList.remove(
            "bg-surface-container-low",
            "border-primary/20",
            "text-primary",
          );
          t.classList.add("text-on-surface-variant");
        });
        tab.setAttribute("aria-selected", "true");
        tab.classList.add(
          "bg-surface-container-low",
          "border-primary/20",
          "text-primary",
        );
        tab.classList.remove("text-on-surface-variant");
        var label = tab.textContent.trim();
        var method = methodMap[label] || "authenticator";
        if (desc && descriptions[method])
          desc.textContent = descriptions[method];
        if (methodSelect) methodSelect.value = method;
      });
    });
  };

  UI.initRetryButtons = function () {
    document
      .querySelectorAll('button[onclick="window.history.back()"]')
      .forEach(function (btn) {
        btn.addEventListener("click", function () {
          window.history.back();
        });
      });
    document.querySelectorAll("button").forEach(function (btn) {
      if (
        btn.textContent.trim().toLowerCase().includes("retry")
      ) {
        btn.addEventListener("click", function () {
          window.history.back();
        });
      }
    });
  };

  UI.initFormWithEndpointCheck = function (formId, endpointKey, method) {
    if (!UI.checkEndpoint(endpointKey)) {
      var container = document.querySelector(".api-response-container");
      if (container) {
        UI.showComingSoonOverlay(container.parentElement || document.body);
      } else {
        UI.showComingSoonOverlay();
      }
      return false;
    }
    return true;
  };

  UI.initApiResponsePage = function () {
    var lastResponse = sessionStorage.getItem("last_response");
    var lastError = sessionStorage.getItem("last_error");

    if (lastResponse) {
      try {
        var resp = JSON.parse(lastResponse);
        UI.populateSuccessPage(resp);
        if (window.UI.saveToHistory) window.UI.saveToHistory(resp);
        var container = document.querySelector(
          ".api-response-container",
        );
        if (container) UI.displayResponse(container, resp);
        sessionStorage.removeItem("last_response");
      } catch (e) {}
    } else if (lastError) {
      try {
        var resp = JSON.parse(lastError);
        UI.populateErrorPage(resp);
        if (window.UI.saveToHistory) window.UI.saveToHistory(resp);
        var container = document.querySelector(
          ".api-response-container",
        );
        if (container) UI.displayResponse(container, resp);
        sessionStorage.removeItem("last_error");
      } catch (e) {}
    }

    UI.initCopyButtons();
  };

  window.UI = UI;
})();
