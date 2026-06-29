(function () {
  var UI = window.UI || {};

  UI.initCollectionForm = function (formId, endpointKey, method, options) {
    var form = UI.getEl(formId);
    if (!form) return;
    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      UI.clearErrors(form);
      var formData = new FormData(form);
      var data = {};
      formData.forEach(function (value, key) { data[key] = value; });
      if (options && options.transform) {
        data = options.transform(data);
      }
      var submitBtn = form.querySelector('button[type="submit"]');
      UI.setLoading(submitBtn, true);
      var container = document.querySelector(".api-response-container");
      if (container) container.classList.add("hidden");
      var response = await window.API.request(endpointKey, data, method || "POST");
      UI.setLoading(submitBtn, false);
      if (container) UI.displayResponse(container, response);
      UI.saveToHistory(response);
      if (options && options.onComplete) options.onComplete(response);
    });
  };

  UI.initCollectionsPage = function () {
    UI.initSidebar();
    UI.populateEndpointDisplays();
    UI.initApiUrlSettings();
    UI.initCopyButtons();
    UI.initClearResponse();
    UI.initDownloadResponse();
  };

  window.UI = UI;
})();
