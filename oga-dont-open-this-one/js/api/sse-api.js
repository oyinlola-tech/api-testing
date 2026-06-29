(function () {
  var A = window.API;
  if (!A) return;

  A.sseStreamCreate = async function (data, method) {
    return A.request("sseStreamCreate", data, method || "POST");
  };

  A.sseStreamList = async function (data, method) {
    return A.request("sseStreamList", data, method || "POST");
  };

  A.sseStreamGet = async function (data, method) {
    return A.request("sseStreamGet", data, method || "POST");
  };

  A.sseStreamUpdate = async function (data, method) {
    return A.request("sseStreamUpdate", data, method || "POST");
  };

  A.sseStreamDelete = async function (data, method) {
    return A.request("sseStreamDelete", data, method || "POST");
  };

  A.sseStreamConnect = async function (data, method) {
    return A.request("sseStreamConnect", data, method || "POST");
  };

  A.sseStreamDisconnect = async function (data, method) {
    return A.request("sseStreamDisconnect", data, method || "POST");
  };

  A.sseStreamReconnect = async function (data, method) {
    return A.request("sseStreamReconnect", data, method || "POST");
  };

  A.sseStreamStatus = async function (data, method) {
    return A.request("sseStreamStatus", data, method || "POST");
  };

  A.sseEventCreate = async function (data, method) {
    return A.request("sseEventCreate", data, method || "POST");
  };

  A.sseEventList = async function (data, method) {
    return A.request("sseEventList", data, method || "POST");
  };

  A.sseEventGet = async function (data, method) {
    return A.request("sseEventGet", data, method || "POST");
  };

  A.sseEventDelete = async function (data, method) {
    return A.request("sseEventDelete", data, method || "POST");
  };

  A.sseEventSend = async function (data, method) {
    return A.request("sseEventSend", data, method || "POST");
  };

  A.sseEventReplay = async function (data, method) {
    return A.request("sseEventReplay", data, method || "POST");
  };

  A.sseEventSimulate = async function (data, method) {
    return A.request("sseEventSimulate", data, method || "POST");
  };

  A.sseEventBulkSend = async function (data, method) {
    return A.request("sseEventBulkSend", data, method || "POST");
  };

  A.sseMetrics = async function (data, method) {
    return A.request("sseMetrics", data, method || "POST");
  };

  A.sseLatency = async function (data, method) {
    return A.request("sseLatency", data, method || "POST");
  };

  A.sseErrors = async function (data, method) {
    return A.request("sseErrors", data, method || "POST");
  };

  A.sseAnalytics = async function (data, method) {
    return A.request("sseAnalytics", data, method || "POST");
  };

  A.sseHistory = async function (data, method) {
    return A.request("sseHistory", data, method || "POST");
  };

  A.sseHistoryGet = async function (data, method) {
    return A.request("sseHistoryGet", data, method || "POST");
  };

  A.sseHistoryDelete = async function (data, method) {
    return A.request("sseHistoryDelete", data, method || "POST");
  };

  A.sseAuth = async function (data, method) {
    return A.request("sseAuth", data, method || "POST");
  };

  A.sseAuthJwt = async function (data, method) {
    return A.request("sseAuthJwt", data, method || "POST");
  };

  A.sseAuthOauth = async function (data, method) {
    return A.request("sseAuthOauth", data, method || "POST");
  };

  A.sseImport = async function (data, method) {
    return A.request("sseImport", data, method || "POST");
  };

  A.sseExport = async function (data, method) {
    return A.request("sseExport", data, method || "POST");
  };

  A.sseShare = async function (data, method) {
    return A.request("sseShare", data, method || "POST");
  };

  A.sseAIAnalysis = async function (data, method) {
    return A.request("sseAIAnalysis", data, method || "POST");
  };

  window.API = A;
})();
