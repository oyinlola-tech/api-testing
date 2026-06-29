(function () {
  var A = window.API;
  if (!A) return;

  A.whCreate = async function (data, method) {
    return A.request("whCreate", data, method || "POST");
  };

  A.whList = async function (data, method) {
    return A.request("whList", data, method || "POST");
  };

  A.whGet = async function (data, method) {
    return A.request("whGet", data, method || "POST");
  };

  A.whUpdate = async function (data, method) {
    return A.request("whUpdate", data, method || "POST");
  };

  A.whDelete = async function (data, method) {
    return A.request("whDelete", data, method || "POST");
  };

  A.whSend = async function (data, method) {
    return A.request("whSend", data, method || "POST");
  };

  A.whRetry = async function (data, method) {
    return A.request("whRetry", data, method || "POST");
  };

  A.whTest = async function (data, method) {
    return A.request("whTest", data, method || "POST");
  };

  A.whEventCreate = async function (data, method) {
    return A.request("whEventCreate", data, method || "POST");
  };

  A.whEventList = async function (data, method) {
    return A.request("whEventList", data, method || "POST");
  };

  A.whEventGet = async function (data, method) {
    return A.request("whEventGet", data, method || "POST");
  };

  A.whSignatures = async function (data, method) {
    return A.request("whSignatures", data, method || "POST");
  };

  A.whVerify = async function (data, method) {
    return A.request("whVerify", data, method || "POST");
  };

  A.whSecrets = async function (data, method) {
    return A.request("whSecrets", data, method || "POST");
  };

  A.whLogs = async function (data, method) {
    return A.request("whLogs", data, method || "POST");
  };

  A.whFailures = async function (data, method) {
    return A.request("whFailures", data, method || "POST");
  };

  A.whAnalytics = async function (data, method) {
    return A.request("whAnalytics", data, method || "POST");
  };

  A.whMetrics = async function (data, method) {
    return A.request("whMetrics", data, method || "POST");
  };

  A.whImport = async function (data, method) {
    return A.request("whImport", data, method || "POST");
  };

  A.whExport = async function (data, method) {
    return A.request("whExport", data, method || "POST");
  };

  A.whAIAnalysis = async function (data, method) {
    return A.request("whAIAnalysis", data, method || "POST");
  };

  window.API = A;
})();
