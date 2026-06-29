(function () {
  var A = window.API;
  if (!A) return;

  A.mqttBrokerCreate = async function (data, method) {
    return A.request("mqttBrokerCreate", data, method || "POST");
  };

  A.mqttBrokerList = async function (data, method) {
    return A.request("mqttBrokerList", data, method || "POST");
  };

  A.mqttBrokerGet = async function (data, method) {
    return A.request("mqttBrokerGet", data, method || "POST");
  };

  A.mqttBrokerUpdate = async function (data, method) {
    return A.request("mqttBrokerUpdate", data, method || "POST");
  };

  A.mqttBrokerDelete = async function (data, method) {
    return A.request("mqttBrokerDelete", data, method || "POST");
  };

  A.mqttConnect = async function (data, method) {
    return A.request("mqttConnect", data, method || "POST");
  };

  A.mqttDisconnect = async function (data, method) {
    return A.request("mqttDisconnect", data, method || "POST");
  };

  A.mqttStatus = async function (data, method) {
    return A.request("mqttStatus", data, method || "POST");
  };

  A.mqttTopicCreate = async function (data, method) {
    return A.request("mqttTopicCreate", data, method || "POST");
  };

  A.mqttTopicList = async function (data, method) {
    return A.request("mqttTopicList", data, method || "POST");
  };

  A.mqttTopicGet = async function (data, method) {
    return A.request("mqttTopicGet", data, method || "POST");
  };

  A.mqttTopicDelete = async function (data, method) {
    return A.request("mqttTopicDelete", data, method || "POST");
  };

  A.mqttPublish = async function (data, method) {
    return A.request("mqttPublish", data, method || "POST");
  };

  A.mqttPublishBulk = async function (data, method) {
    return A.request("mqttPublishBulk", data, method || "POST");
  };

  A.mqttSubscribe = async function (data, method) {
    return A.request("mqttSubscribe", data, method || "POST");
  };

  A.mqttUnsubscribe = async function (data, method) {
    return A.request("mqttUnsubscribe", data, method || "POST");
  };

  A.mqttSubscriptions = async function (data, method) {
    return A.request("mqttSubscriptions", data, method || "POST");
  };

  A.mqttQosSet = async function (data, method) {
    return A.request("mqttQosSet", data, method || "POST");
  };

  A.mqttQosGet = async function (data, method) {
    return A.request("mqttQosGet", data, method || "POST");
  };

  A.mqttRetainedCreate = async function (data, method) {
    return A.request("mqttRetainedCreate", data, method || "POST");
  };

  A.mqttRetainedList = async function (data, method) {
    return A.request("mqttRetainedList", data, method || "POST");
  };

  A.mqttRetainedDelete = async function (data, method) {
    return A.request("mqttRetainedDelete", data, method || "POST");
  };

  A.mqttMetrics = async function (data, method) {
    return A.request("mqttMetrics", data, method || "POST");
  };

  A.mqttAnalytics = async function (data, method) {
    return A.request("mqttAnalytics", data, method || "POST");
  };

  A.mqttHistory = async function (data, method) {
    return A.request("mqttHistory", data, method || "POST");
  };

  A.mqttImport = async function (data, method) {
    return A.request("mqttImport", data, method || "POST");
  };

  A.mqttExport = async function (data, method) {
    return A.request("mqttExport", data, method || "POST");
  };

  A.mqttShare = async function (data, method) {
    return A.request("mqttShare", data, method || "POST");
  };

  A.mqttAIAnalysis = async function (data, method) {
    return A.request("mqttAIAnalysis", data, method || "POST");
  };

  window.API = A;
})();
