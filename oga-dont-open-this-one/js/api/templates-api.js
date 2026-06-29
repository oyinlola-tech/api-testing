(function () {
  var A = window.API || {};

  A.createTemplate = function (data) { return A.request("templatesCreate", data); };
  A.listTemplates = function () { return A.request("templatesList", {}, "GET"); };
  A.getTemplate = function (id) { return A.request("templatesGet", { id: id }, "GET"); };
  A.updateTemplate = function (data) { return A.request("templatesUpdate", data, "PATCH"); };
  A.deleteTemplate = function (data) { return A.request("templatesDelete", data, "DELETE"); };

  window.API = A;
})();
