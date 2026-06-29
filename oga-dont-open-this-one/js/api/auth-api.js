(function () {
  var A = window.API || {};
  var BASE = A.getBaseUrl();

  A.register = async function (data) {
    return A.request("register", data);
  };

  A.login = async function (data) {
    return A.request("login", data);
  };

  A.logout = async function () {
    var r = await A.request("logout", {});
    A.clearTokens();
    return r;
  };

  A.forgotPassword = async function (data) {
    return A.request("forgotPassword", data);
  };

  A.resetPassword = async function (data) {
    return A.request("resetPassword", data);
  };

  A.resendOtp = async function (data) {
    return A.request("resendOtp", data);
  };

  A.verifyOtp = async function (data) {
    return A.request("verifyOtp", data);
  };

  A.changePassword = async function (data) {
    return A.request("changePassword", data);
  };

  A.refreshToken = async function () {
    return A.request("refreshToken", {});
  };

  A.getCurrentUser = async function () {
    return A.request("getCurrentUser", {});
  };

  A.getOAuthUrl = async function (data) {
    return A.request("getOAuthUrl", data);
  };

  A.exchangeOAuthCode = async function (data) {
    return A.request("exchangeOAuthCode", data);
  };

  A.socialLogin = async function (data) {
    return A.request("socialLogin", data);
  };

  A.socialRegister = async function (data) {
    return A.request("socialRegister", data);
  };

  A.get2FASecret = async function () {
    return A.request("get2FASecret", {});
  };

  A.enable2FA = async function (data) {
    return A.request("enable2FA", data);
  };

  A.verify2FA = async function (data) {
    return A.request("verify2FA", data);
  };

  A.disable2FA = async function (data) {
    return A.request("disable2FA", data);
  };

  window.API = A;
})();
