(function () {
  var UI = window.UI || {};

  UI.getEl = function (id) {
    return document.getElementById(id);
  };

  UI.qs = function (selector, parent) {
    return (parent || document).querySelector(selector);
  };

  UI.qsa = function (selector, parent) {
    return (parent || document).querySelectorAll(selector);
  };

  UI.showElement = function (el) {
    if (el) el.classList.remove("hidden");
  };

  UI.hideElement = function (el) {
    if (el) el.classList.add("hidden");
  };

  UI.setLoading = function (btn, loading, label) {
    if (!btn) return;
    if (loading) {
      btn._originalHTML = btn.innerHTML;
      btn.innerHTML =
        '<span class="material-symbols-outlined animate-spin text-[20px]">progress_activity</span> Processing...';
      btn.disabled = true;
      btn.style.opacity = "0.7";
    } else {
      if (btn._originalHTML) btn.innerHTML = btn._originalHTML;
      btn.disabled = false;
      btn.style.opacity = "1";
    }
  };

  UI.showError = function (inputId, message) {
    var input = UI.getEl(inputId);
    if (!input) return;
    var existing = input.parentElement.querySelector(".field-error");
    if (existing) existing.remove();
    var err = document.createElement("p");
    err.className =
      "field-error font-label-sm text-label-sm text-error mt-1";
    err.textContent = message;
    input.parentElement.appendChild(err);
    input.classList.add("border-error");
  };

  UI.clearErrors = function (form) {
    if (!form) return;
    form.querySelectorAll(".field-error").forEach(function (e) { e.remove(); });
    form
      .querySelectorAll(".border-error")
      .forEach(function (e) { e.classList.remove("border-error"); });
  };

  UI.validateRequired = function (value, name) {
    if (!value || !value.trim()) return name + " is required";
    return null;
  };

  UI.validateEmail = function (email) {
    if (!email) return null;
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(email)) return "Invalid email format";
    return null;
  };

  UI.validatePassword = function (password) {
    if (!password || password.length < 6)
      return "Password must be at least 6 characters";
    return null;
  };

  UI.validateOtp = function (code) {
    var digits = code.replace(/\s/g, "");
    if (digits.length !== 6 || !/^\d+$/.test(digits))
      return "OTP must be 6 digits";
    return null;
  };

  UI.displayResponse = function (container, response) {
    if (!container) return;
    if (UI.handleApiError(response, container)) return;

    var statusEl = container.querySelector(".response-status");
    if (statusEl) {
      var code = response.statusCode || 0;
      var text = response.statusText || "";
      var isError = response.error || code >= 400;
      statusEl.innerHTML =
        '<span class="font-bold ' +
        (isError ? "text-error" : "text-success") +
        '">' +
        code +
        " " +
        text +
        '</span><span class="font-code-block text-code-block text-on-surface-variant">' +
        response.responseTime +
        "ms</span>";
      statusEl.className =
        "response-status flex items-center gap-2 px-3 py-1 rounded-full font-code-block text-code-block " +
        (isError
          ? "bg-error-container/20 text-error"
          : "bg-success/10 text-success") +
        " border " +
        (isError ? "border-error/20" : "border-success/20");
    }

    var bodyEl = container.querySelector(".response-body");
    if (bodyEl) {
      bodyEl.textContent = JSON.stringify(response.responseBody, null, 2);
    }

    var headersEl = container.querySelector(".response-headers");
    if (headersEl) {
      var hText = "";
      if (response.responseHeaders) {
        for (var k in response.responseHeaders) {
          if (response.responseHeaders.hasOwnProperty(k))
            hText += k + ": " + response.responseHeaders[k] + "\n";
        }
      }
      headersEl.textContent = hText || "No headers";
    }

    var requestEl = container.querySelector(".request-payload");
    if (requestEl && response.request) {
      requestEl.textContent = JSON.stringify(
        response.request.body || {},
        null,
        2,
      );
    }

    var endpointEl = container.querySelector(".request-endpoint");
    if (endpointEl && response.request) {
      endpointEl.textContent =
        response.request.method + " " + response.request.url;
    }

    var timeEl = container.querySelector(".response-time");
    if (timeEl) {
      timeEl.textContent = response.responseTime + "ms";
    }

    var sizeEl = container.querySelector(".response-size");
    if (sizeEl) {
      var bodyStr = JSON.stringify(response.responseBody);
      var bytes = new Blob([bodyStr]).size;
      sizeEl.textContent = bytes + " B";
    }

    container.classList.remove("hidden");

    if (window.UI.saveToHistory) {
      window.UI.saveToHistory(response);
    }
  };

  UI.populateSuccessPage = function (response) {
    var data = response.responseBody?.data || response.responseBody || {};
    var user = data.user || data;
    var tokens = data.tokens || {};

    var userIdEl = document.querySelector("[data-user-id]");
    if (userIdEl) userIdEl.textContent = user.id || user.user_id || "—";

    var emailEl = document.querySelector("[data-user-email]");
    if (emailEl) emailEl.textContent = user.email || "—";

    var statusEl = document.querySelector("[data-status-code]");
    if (statusEl) {
      statusEl.textContent =
        response.statusCode + " " + response.statusText;
    }

    var timeEl = document.querySelector("[data-timestamp]");
    if (timeEl && data.timestamp) timeEl.textContent = data.timestamp;
    if (timeEl && data.created_at) timeEl.textContent = data.created_at;

    var accessTokenEl = document.querySelector("[data-access-token]");
    if (accessTokenEl && tokens.access_token) {
      accessTokenEl.textContent = tokens.access_token;
    }

    var refreshTokenEl = document.querySelector("[data-refresh-token]");
    if (refreshTokenEl && tokens.refresh_token) {
      refreshTokenEl.textContent = tokens.refresh_token;
    }

    var responseBodyEl = document.querySelector("[data-response-body]");
    if (responseBodyEl) {
      responseBodyEl.textContent = JSON.stringify(
        response.responseBody,
        null,
        2,
      );
    }

    var responseHeadersEl = document.querySelector(
      "[data-response-headers]",
    );
    if (responseHeadersEl && response.responseHeaders) {
      var text = "";
      for (var k in response.responseHeaders) {
        if (response.responseHeaders.hasOwnProperty(k))
          text += k + ": " + response.responseHeaders[k] + "\n";
      }
      responseHeadersEl.textContent = text;
    }

    var requestPayloadEl = document.querySelector("[data-request-payload]");
    if (requestPayloadEl && response.request) {
      requestPayloadEl.textContent = JSON.stringify(
        response.request.body || {},
        null,
        2,
      );
    }

    var requestUrlEl = document.querySelector("[data-request-url]");
    if (requestUrlEl && response.request) {
      requestUrlEl.textContent =
        response.request.method + " " + response.request.url;
    }

    if (response.responseTime) {
      var rtEl = document.querySelector("[data-response-time]");
      if (rtEl)
        rtEl.textContent = response.responseTime + "ms";
    }
  };

  UI.populateErrorPage = function (response) {
    var errBody =
      response.responseBody?.error || response.responseBody || {};
    var message =
      errBody.message || errBody.error || JSON.stringify(errBody);
    var code = errBody.code || response.statusCode || "";

    var msgEl = document.querySelector("[data-error-message]");
    if (msgEl)
      msgEl.textContent =
        typeof message === "string" ? message : JSON.stringify(message);

    var codeEl = document.querySelector("[data-error-code]");
    if (codeEl) codeEl.textContent = code;

    var statusEl = document.querySelector("[data-status-code]");
    if (statusEl)
      statusEl.textContent =
        response.statusCode + " " + response.statusText;

    var bodyEl = document.querySelector("[data-response-body]");
    if (bodyEl) {
      bodyEl.textContent = JSON.stringify(response.responseBody, null, 2);
    }

    var headersEl = document.querySelector("[data-response-headers]");
    if (headersEl && response.responseHeaders) {
      var text = "";
      for (var k in response.responseHeaders) {
        if (response.responseHeaders.hasOwnProperty(k))
          text += k + ": " + response.responseHeaders[k] + "\n";
      }
      headersEl.textContent = text;
    }

    var requestPayloadEl = document.querySelector("[data-request-payload]");
    if (requestPayloadEl && response.request) {
      requestPayloadEl.textContent = JSON.stringify(
        response.request.body || {},
        null,
        2,
      );
    }

    var requestUrlEl = document.querySelector("[data-request-url]");
    if (requestUrlEl && response.request) {
      requestUrlEl.textContent =
        response.request.method + " " + response.request.url;
    }

    var timeEl = document.querySelector("[data-response-time]");
    if (timeEl) timeEl.textContent = response.responseTime + "ms";
  };

  UI.getDepthPrefix = function () {
    var scripts = document.scripts;
    for (var i = 0; i < scripts.length; i++) {
      var src = scripts[i].getAttribute("src") || "";
      if (src.indexOf("js/api/index.js") > -1 || src.indexOf("js/main/index.js") > -1) {
        return src.substring(0, src.indexOf("js/"));
      }
    }
    return "";
  };

  UI.navigateTo = function (path) {
    // Strip any leading ../ for safety (path should be root-relative)
    while (path.indexOf("../") === 0) path = path.substring(3);
    window.location.href = UI.getDepthPrefix() + path;
  };

  UI.showValidationErrors = function (form, body) {
    var details = body?.error?.details || body?.details || [];
    if (Array.isArray(details)) {
      details.forEach(function (d) {
        var field = d.field || d.field_name;
        var issue = d.issue || d.message || "Invalid value";
        if (field && form.elements[field]) {
          UI.showError(field, issue);
        }
      });
    }
    if (body?.error?.message && !details.length) {
      var firstInput = form.querySelector("input");
      if (firstInput)
        UI.showError(
          firstInput.id || firstInput.name,
          body.error.message,
        );
    }
  };

  UI.handleFormSubmit = function (
    formId,
    apiCall,
    successPath,
    errorPath,
    transformData,
  ) {
    var form = UI.getEl(formId);
    if (!form) return;

    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      UI.clearErrors(form);

      var formData = new FormData(form);
      var data = {};
      formData.forEach(function (value, key) {
        data[key] = value;
      });

      if (transformData) {
        for (var k in transformData(data)) {
          data[k] = transformData(data)[k];
        }
      }

      var submitBtn = form.querySelector('button[type="submit"]');
      UI.setLoading(submitBtn, true);

      var response = await apiCall(data);

      UI.setLoading(submitBtn, false);

      if (response.success) {
        if (response.responseBody?.data?.access_token) {
          var d = response.responseBody.data;
          window.API.setTokens(d.access_token, d.refresh_token);
          window.API.storeUserData(d.user || d);
        }
        if (response.responseBody?.data?.tokens?.access_token) {
          var d = response.responseBody.data;
          window.API.setTokens(
            d.tokens.access_token,
            d.tokens.refresh_token,
          );
          window.API.storeUserData(d.user || d);
        }
        sessionStorage.setItem(
          "last_response",
          JSON.stringify(response),
        );
        if (successPath) UI.navigateTo(successPath);
      } else {
        sessionStorage.setItem("last_error", JSON.stringify(response));
        UI.showValidationErrors(form, response.responseBody);
        if (errorPath) {
          UI.navigateTo(errorPath);
        } else {
          var container = document.querySelector(
            ".api-response-container",
          );
          if (container) UI.displayResponse(container, response);
        }
      }
    });
  };

  UI.populateEndpointDisplays = function () {
    UI.qsa("[data-endpoint]").forEach(function (el) {
      var key = el.dataset.endpoint;
      if (key) el.textContent = window.API.getEndpoint(key);
    });
  };

  UI.checkEndpoint = function (endpointKey) {
    var path = window.API.getEndpoint(endpointKey);
    return !!(path && path.length > 0);
  };

  UI.redirectComingSoon = function () {
    UI.navigateTo("error-pages/coming-soon/index.html");
  };

  UI.redirectNotFound = function () {
    UI.navigateTo("error-pages/not-found/index.html");
  };

  UI.showErrorPage = function (type) {
    var map = {
      network: "error-pages/network-error/index.html",
      server: "error-pages/server-error/index.html",
      notfound: "error-pages/not-found/index.html",
      generic: "error-pages/generic-error/index.html",
      comingsoon: "error-pages/coming-soon/index.html",
    };
    UI.navigateTo(map[type] || map.generic);
  };

  UI.showComingSoonOverlay = function (container) {
    if (!container) container = document.body;
    var overlay = document.createElement("div");
    overlay.className =
      "fixed inset-0 z-[300] flex items-center justify-center bg-surface/80 backdrop-blur-sm";
    overlay.innerHTML =
      '<div class="bg-surface-container-lowest rounded-2xl border border-outline-variant shadow-xl p-stack-lg max-w-md w-full mx-4 text-center">\n      <div class="w-16 h-16 mx-auto mb-stack-md rounded-2xl bg-warning/10 flex items-center justify-center">\n        <span class="material-symbols-outlined text-[36px] text-warning">construction</span>\n      </div>\n      <h2 class="font-headline-md text-headline-md text-on-surface font-bold mb-stack-sm">Coming Soon</h2>\n      <p class="font-body-md text-body-md text-on-surface-variant mb-stack-md">This feature is under development and will be available in a future release.</p>\n      <button onclick="this.closest(\'.fixed\').remove()" class="px-6 py-2 bg-surface-container-low text-on-surface rounded-xl font-label-sm text-label-sm hover:bg-surface-container transition-colors">Dismiss</button>\n    </div>';
    container.appendChild(overlay);
  };

  UI.handleApiError = function (response, container) {
    if (!response || response.error === undefined) return;
    if (response.statusCode === 0 || response.statusText === "Network Error") {
      UI.showErrorPage("network");
      return true;
    }
    if (response.statusCode >= 500) {
      UI.showErrorPage("server");
      return true;
    }
    if (response.statusCode === 404) {
      UI.showErrorPage("notfound");
      return true;
    }
    return false;
  };

  UI.onReady = function (fn) {
    if (document.readyState !== "loading") {
      fn();
    } else {
      document.addEventListener("DOMContentLoaded", fn);
    }
  };

  window.UI = UI;
})();
