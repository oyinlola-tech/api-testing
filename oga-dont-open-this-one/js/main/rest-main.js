(function () {
  var UI = window.UI || {};

  UI.initRestPage = function () {
    UI.initSidebar();
    UI.populateEndpointDisplays();
    UI.initApiUrlSettings();
    UI.initCopyButtons();
    UI.initClearResponse();
    UI.initDownloadResponse();
  };

  window.UI = UI;
})();
