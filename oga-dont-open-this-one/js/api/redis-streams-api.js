(function () {
  var A = window.API;
  if (!A) return;

  A.rsStreamCreate = async function (data, method) {
    return A.request("rsStreamCreate", data, method || "POST");
  };

  A.rsStreamList = async function (data, method) {
    return A.request("rsStreamList", data, method || "POST");
  };

  A.rsStreamGet = async function (data, method) {
    return A.request("rsStreamGet", data, method || "POST");
  };

  A.rsStreamUpdate = async function (data, method) {
    return A.request("rsStreamUpdate", data, method || "POST");
  };

  A.rsStreamDelete = async function (data, method) {
    return A.request("rsStreamDelete", data, method || "POST");
  };

  A.rsMessageCreate = async function (data, method) {
    return A.request("rsMessageCreate", data, method || "POST");
  };

  A.rsMessageList = async function (data, method) {
    return A.request("rsMessageList", data, method || "POST");
  };

  A.rsMessageGet = async function (data, method) {
    return A.request("rsMessageGet", data, method || "POST");
  };

  A.rsConsumerCreate = async function (data, method) {
    return A.request("rsConsumerCreate", data, method || "POST");
  };

  A.rsConsumerList = async function (data, method) {
    return A.request("rsConsumerList", data, method || "POST");
  };

  A.rsGroupCreate = async function (data, method) {
    return A.request("rsGroupCreate", data, method || "POST");
  };

  A.rsGroupList = async function (data, method) {
    return A.request("rsGroupList", data, method || "POST");
  };

  A.rsGroupDelete = async function (data, method) {
    return A.request("rsGroupDelete", data, method || "POST");
  };

  A.rsPending = async function (data, method) {
    return A.request("rsPending", data, method || "POST");
  };

  A.rsPendingClaim = async function (data, method) {
    return A.request("rsPendingClaim", data, method || "POST");
  };

  A.rsMetrics = async function (data, method) {
    return A.request("rsMetrics", data, method || "POST");
  };

  A.rsAnalytics = async function (data, method) {
    return A.request("rsAnalytics", data, method || "POST");
  };

  A.rsHistory = async function (data, method) {
    return A.request("rsHistory", data, method || "POST");
  };

  A.rsImport = async function (data, method) {
    return A.request("rsImport", data, method || "POST");
  };

  A.rsExport = async function (data, method) {
    return A.request("rsExport", data, method || "POST");
  };

  A.rsAIAnalysis = async function (data, method) {
    return A.request("rsAIAnalysis", data, method || "POST");
  };

  window.API = A;
})();
