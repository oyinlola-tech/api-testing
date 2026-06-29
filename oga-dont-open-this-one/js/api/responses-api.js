(function () {
  var A = window.API || {};

  A.saveResponse = function (data) { return A.request("responsesCreate", data); };
  A.listResponses = function () { return A.request("responsesList", {}, "GET"); };
  A.getResponse = function (id) { return A.request("responsesGet", { id: id }, "GET"); };
  A.deleteResponse = function (data) { return A.request("responsesDelete", data, "DELETE"); };
  A.prettyJson = function (id) { return A.request("responsePrettyJson", { id: id }); };
  A.jsonTree = function (id) { return A.request("responseJsonTree", { id: id }); };
  A.getRawResponse = function (id) { return A.request("responseRaw", { id: id }, "GET"); };
  A.getResponseHeaders = function (id) { return A.request("responseHeaders", { id: id }, "GET"); };
  A.getResponseCookies = function (id) { return A.request("responseCookies", { id: id }, "GET"); };
  A.getResponseTiming = function (id) { return A.request("responseTiming", { id: id }, "GET"); };
  A.getResponseSize = function (id) { return A.request("responseSize", { id: id }, "GET"); };
  A.analyzeStatus = function (data) { return A.request("responseStatusAnalysis", data); };

  window.API = A;
})();
