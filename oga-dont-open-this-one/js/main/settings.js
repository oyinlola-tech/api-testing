(function () {
  var UI = window.UI || {};

  UI.initApiBaseUrl = function () {
    var urlInput = document.getElementById("api-base-url");
    if (urlInput) {
      urlInput.value = window.API.getBaseUrl();
      urlInput.addEventListener("change", function () {
        window.API.setBaseUrl(urlInput.value);
      });
    }
  };

  UI.initApiUrlSettings = function () {
    var headerButtons = UI.qsa(
      'header button, [class*="header"] button',
    );
    var settingsBtns = Array.from(headerButtons).filter(function (b) {
      return (
        b.title === "Settings" ||
        b.classList.contains("header-settings-btn") ||
        (b.querySelector(".material-symbols-outlined:first-child") &&
          b
            .querySelector(".material-symbols-outlined:first-child")
            .textContent.trim() === "settings")
      );
    });
    settingsBtns.forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var modal = document.getElementById("api-url-settings-modal");
        if (!modal) {
          modal = document.createElement("div");
          modal.id = "api-url-settings-modal";
          modal.className =
            "fixed inset-0 z-[100] flex items-center justify-center hidden";
          var endpoints = window.API.getAllEndpoints();
          var endpointRows = Object.entries(endpoints)
            .map(function (entry) {
              var key = entry[0];
              var path = entry[1];
              return (
                '<div class="flex gap-2 mb-2"><span class="font-label-sm text-label-sm text-on-surface-variant w-28 shrink-0 py-2">' +
                key +
                '</span><input class="flex-1 bg-surface-container-low border border-outline-variant rounded px-2 py-1 font-code-block text-code-block text-on-surface text-xs endpoint-input" data-endpoint-key="' +
                key +
                '" value="' +
                path +
                '" /></div>'
              );
            })
            .join("");
          modal.innerHTML =
            '\n            <div class="absolute inset-0 bg-black/30" onclick="document.getElementById(\'api-url-settings-modal\').classList.add(\'hidden\')"></div>\n            <div class="relative bg-surface-container-lowest rounded-xl border border-outline-variant shadow-lg p-stack-lg w-full max-w-lg mx-4 max-h-[90vh] flex flex-col">\n              <h2 class="font-headline-md text-headline-md text-on-surface mb-stack-md">Configuration</h2>\n              <div class="overflow-y-auto flex-1">\n                <div class="mb-stack-md">\n                  <h3 class="font-label-sm text-label-sm text-on-surface font-semibold mb-stack-sm">Base URL</h3>\n                  <input class="w-full bg-surface-container-low border border-outline-variant rounded px-3 py-2 font-code-block text-code-block text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 mb-stack-md" id="api-base-url" type="text" />\n                </div>\n                <div class="border-t border-outline-variant pt-stack-md">\n                  <h3 class="font-label-sm text-label-sm text-on-surface font-semibold mb-stack-sm">API Endpoints</h3>\n                  <p class="font-body-md text-body-md text-on-surface-variant mb-stack-sm text-xs">Customize endpoint paths relative to base URL.</p>\n                  ' +
            endpointRows +
            '\n                </div>\n              </div>\n              <div class="flex justify-end gap-stack-sm pt-stack-md border-t border-outline-variant mt-stack-md">\n                <button class="px-4 py-2 bg-surface-container-low text-on-surface rounded font-label-sm text-label-sm hover:bg-surface-container transition-colors modal-cancel">Cancel</button>\n                <button class="px-4 py-2 bg-error text-on-error rounded font-label-sm text-label-sm hover:bg-error/90 transition-colors modal-reset">Reset All</button>\n                <button class="px-4 py-2 bg-primary text-on-primary rounded font-label-sm text-label-sm hover:bg-on-primary-fixed-variant transition-colors modal-save">Save</button>\n              </div>\n            </div>';
          document.body.appendChild(modal);
          var input = modal.querySelector("#api-base-url");
          input.value = window.API.getBaseUrl();
          modal
            .querySelector(".modal-cancel")
            .addEventListener("click", function () {
              modal.classList.add("hidden");
            });
          modal
            .querySelector(".modal-reset")
            .addEventListener("click", function () {
              window.API.setAllEndpoints(window.API.getDefaultEndpoints());
              modal.querySelectorAll(".endpoint-input").forEach(function (el) {
                el.value = window.API.getEndpoint(el.dataset.endpointKey);
              });
            });
          modal
            .querySelector(".modal-save")
            .addEventListener("click", function () {
              window.API.setBaseUrl(input.value);
              var updated = {};
              modal.querySelectorAll(".endpoint-input").forEach(function (el) {
                updated[el.dataset.endpointKey] = el.value;
              });
              window.API.setAllEndpoints(updated);
              UI.populateEndpointDisplays();
              modal.classList.add("hidden");
            });
        }
        modal.querySelector("#api-base-url").value = window.API.getBaseUrl();
        modal.querySelectorAll(".endpoint-input").forEach(function (el) {
          el.value = window.API.getEndpoint(el.dataset.endpointKey);
        });
        modal.classList.remove("hidden");
      });
    });
  };

  window.UI = UI;
})();
