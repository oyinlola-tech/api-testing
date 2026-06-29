(function () {
  var UI = window.UI || {};

  UI.initRequestBuilderPage = function () {
    UI.initSidebar();
    UI.populateEndpointDisplays();
    UI.initApiUrlSettings();
    UI.initCopyButtons();
    UI.initClearResponse();
    UI.initDownloadResponse();
  };

  window.UI = UI;
})();
