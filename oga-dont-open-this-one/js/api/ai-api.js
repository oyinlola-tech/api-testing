(function () {
  var A = window.API || {};

  A.generateRequest = function (data) {
    return A.request("aiGenerateRequest", data);
  };
  A.generateTests = function (data) {
    return A.request("aiGenerateTests", data);
  };
  A.explainError = function (data) {
    return A.request("aiExplainError", data);
  };
  A.generateOpenApi = function (data) {
    return A.request("aiGenerateOpenApi", data);
  };
  A.convertCurl = function (data) {
    return A.request("aiConvertCurl", data);
  };
  A.generateSdk = function (data) {
    return A.request("aiGenerateSdk", data);
  };
  A.generateMock = function (data) {
    return A.request("aiGenerateMock", data);
  };
  A.generateBody = function (data) {
    return A.request("aiGenerateBody", data);
  };
  A.generateSchema = function (data) {
    return A.request("aiGenerateSchema", data);
  };
  A.securityReview = function (data) {
    return A.request("aiSecurityReview", data);
  };
  A.performanceAnalysis = function (data) {
    return A.request("aiPerformanceAnalysis", data);
  };
  A.aiChat = function (data) {
    return A.request("aiChat", data);
  };

  window.API = A;
})();
