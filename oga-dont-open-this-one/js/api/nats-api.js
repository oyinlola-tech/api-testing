(function () {
  var A = window.API;
  if (!A) return;

  A.natsServerCreate = async function (data, method) {
    return A.request("natsServerCreate", data, method || "POST");
  };

  A.natsServerList = async function (data, method) {
    return A.request("natsServerList", data, method || "POST");
  };

  A.natsServerGet = async function (data, method) {
    return A.request("natsServerGet", data, method || "POST");
  };

  A.natsServerUpdate = async function (data, method) {
    return A.request("natsServerUpdate", data, method || "POST");
  };

  A.natsServerDelete = async function (data, method) {
    return A.request("natsServerDelete", data, method || "POST");
  };

  A.natsSubjectCreate = async function (data, method) {
    return A.request("natsSubjectCreate", data, method || "POST");
  };

  A.natsSubjectList = async function (data, method) {
    return A.request("natsSubjectList", data, method || "POST");
  };

  A.natsSubjectDelete = async function (data, method) {
    return A.request("natsSubjectDelete", data, method || "POST");
  };

  A.natsPublish = async function (data, method) {
    return A.request("natsPublish", data, method || "POST");
  };

  A.natsSubscribe = async function (data, method) {
    return A.request("natsSubscribe", data, method || "POST");
  };

  A.natsUnsubscribe = async function (data, method) {
    return A.request("natsUnsubscribe", data, method || "POST");
  };

  A.natsRequest = async function (data, method) {
    return A.request("natsRequest", data, method || "POST");
  };

  A.natsReply = async function (data, method) {
    return A.request("natsReply", data, method || "POST");
  };

  A.natsJetStreamCreate = async function (data, method) {
    return A.request("natsJetStreamCreate", data, method || "POST");
  };

  A.natsJetStreamList = async function (data, method) {
    return A.request("natsJetStreamList", data, method || "POST");
  };

  A.natsMetrics = async function (data, method) {
    return A.request("natsMetrics", data, method || "POST");
  };

  A.natsAnalytics = async function (data, method) {
    return A.request("natsAnalytics", data, method || "POST");
  };

  A.natsErrors = async function (data, method) {
    return A.request("natsErrors", data, method || "POST");
  };

  A.natsImport = async function (data, method) {
    return A.request("natsImport", data, method || "POST");
  };

  A.natsExport = async function (data, method) {
    return A.request("natsExport", data, method || "POST");
  };

  A.natsAIAnalysis = async function (data, method) {
    return A.request("natsAIAnalysis", data, method || "POST");
  };

  window.API = A;
})();
