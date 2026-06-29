(function () {
  var UI = window.UI || {};

  UI.storeResponseTokens = function (response) {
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
  };

  UI.initAuthPages = function () {
    UI.initPasswordToggles();
    UI.initOtpInputs();
    UI.init2FASetup();
    UI.init2FATabs();
    UI.initApiResponsePage();
    UI.initRetryButtons();
  };

  window.UI = UI;
})();
