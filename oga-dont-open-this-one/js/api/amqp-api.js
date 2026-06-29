(function () {
  var A = window.API;
  if (!A) return;

  A.amqpConnectionCreate = async function (data, method) {
    return A.request("amqpConnectionCreate", data, method || "POST");
  };

  A.amqpConnectionList = async function (data, method) {
    return A.request("amqpConnectionList", data, method || "POST");
  };

  A.amqpConnectionGet = async function (data, method) {
    return A.request("amqpConnectionGet", data, method || "POST");
  };

  A.amqpConnectionUpdate = async function (data, method) {
    return A.request("amqpConnectionUpdate", data, method || "POST");
  };

  A.amqpConnectionDelete = async function (data, method) {
    return A.request("amqpConnectionDelete", data, method || "POST");
  };

  A.amqpExchangeCreate = async function (data, method) {
    return A.request("amqpExchangeCreate", data, method || "POST");
  };

  A.amqpExchangeList = async function (data, method) {
    return A.request("amqpExchangeList", data, method || "POST");
  };

  A.amqpExchangeGet = async function (data, method) {
    return A.request("amqpExchangeGet", data, method || "POST");
  };

  A.amqpExchangeDelete = async function (data, method) {
    return A.request("amqpExchangeDelete", data, method || "POST");
  };

  A.amqpQueueCreate = async function (data, method) {
    return A.request("amqpQueueCreate", data, method || "POST");
  };

  A.amqpQueueList = async function (data, method) {
    return A.request("amqpQueueList", data, method || "POST");
  };

  A.amqpQueueGet = async function (data, method) {
    return A.request("amqpQueueGet", data, method || "POST");
  };

  A.amqpQueueDelete = async function (data, method) {
    return A.request("amqpQueueDelete", data, method || "POST");
  };

  A.amqpBindingCreate = async function (data, method) {
    return A.request("amqpBindingCreate", data, method || "POST");
  };

  A.amqpBindingList = async function (data, method) {
    return A.request("amqpBindingList", data, method || "POST");
  };

  A.amqpBindingDelete = async function (data, method) {
    return A.request("amqpBindingDelete", data, method || "POST");
  };

  A.amqpPublish = async function (data, method) {
    return A.request("amqpPublish", data, method || "POST");
  };

  A.amqpPublishBulk = async function (data, method) {
    return A.request("amqpPublishBulk", data, method || "POST");
  };

  A.amqpConsumeStart = async function (data, method) {
    return A.request("amqpConsumeStart", data, method || "POST");
  };

  A.amqpConsumeStop = async function (data, method) {
    return A.request("amqpConsumeStop", data, method || "POST");
  };

  A.amqpMessages = async function (data, method) {
    return A.request("amqpMessages", data, method || "POST");
  };

  A.amqpDlqCreate = async function (data, method) {
    return A.request("amqpDlqCreate", data, method || "POST");
  };

  A.amqpDlqList = async function (data, method) {
    return A.request("amqpDlqList", data, method || "POST");
  };

  A.amqpMetrics = async function (data, method) {
    return A.request("amqpMetrics", data, method || "POST");
  };

  A.amqpThroughput = async function (data, method) {
    return A.request("amqpThroughput", data, method || "POST");
  };

  A.amqpErrors = async function (data, method) {
    return A.request("amqpErrors", data, method || "POST");
  };

  A.amqpAnalytics = async function (data, method) {
    return A.request("amqpAnalytics", data, method || "POST");
  };

  A.amqpImport = async function (data, method) {
    return A.request("amqpImport", data, method || "POST");
  };

  A.amqpExport = async function (data, method) {
    return A.request("amqpExport", data, method || "POST");
  };

  A.amqpAIAnalysis = async function (data, method) {
    return A.request("amqpAIAnalysis", data, method || "POST");
  };

  window.API = A;
})();
