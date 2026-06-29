(function () {
  var A = window.API || {};

  A.createApiKey = function (data) { return A.request("apiKeysCreate", data); };
  A.listApiKeys = function () { return A.request("apiKeysList", {}, "GET"); };
  A.updateApiKey = function (data) { return A.request("apiKeysUpdate", data, "PATCH"); };
  A.deleteApiKey = function (data) { return A.request("apiKeysDelete", data, "DELETE"); };

  window.API = A;
})();
