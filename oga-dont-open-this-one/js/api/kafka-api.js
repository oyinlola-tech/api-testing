(function () {
  var A = window.API;
  if (!A) return;

  A.kafkaClusterCreate = async function (data, method) {
    return A.request("kafkaClusterCreate", data, method || "POST");
  };

  A.kafkaClusterList = async function (data, method) {
    return A.request("kafkaClusterList", data, method || "POST");
  };

  A.kafkaClusterGet = async function (data, method) {
    return A.request("kafkaClusterGet", data, method || "POST");
  };

  A.kafkaClusterUpdate = async function (data, method) {
    return A.request("kafkaClusterUpdate", data, method || "POST");
  };

  A.kafkaClusterDelete = async function (data, method) {
    return A.request("kafkaClusterDelete", data, method || "POST");
  };

  A.kafkaTopicCreate = async function (data, method) {
    return A.request("kafkaTopicCreate", data, method || "POST");
  };

  A.kafkaTopicList = async function (data, method) {
    return A.request("kafkaTopicList", data, method || "POST");
  };

  A.kafkaTopicGet = async function (data, method) {
    return A.request("kafkaTopicGet", data, method || "POST");
  };

  A.kafkaTopicUpdate = async function (data, method) {
    return A.request("kafkaTopicUpdate", data, method || "POST");
  };

  A.kafkaTopicDelete = async function (data, method) {
    return A.request("kafkaTopicDelete", data, method || "POST");
  };

  A.kafkaProducerCreate = async function (data, method) {
    return A.request("kafkaProducerCreate", data, method || "POST");
  };

  A.kafkaProducerSend = async function (data, method) {
    return A.request("kafkaProducerSend", data, method || "POST");
  };

  A.kafkaConsumerCreate = async function (data, method) {
    return A.request("kafkaConsumerCreate", data, method || "POST");
  };

  A.kafkaConsumerStart = async function (data, method) {
    return A.request("kafkaConsumerStart", data, method || "POST");
  };

  A.kafkaConsumerStop = async function (data, method) {
    return A.request("kafkaConsumerStop", data, method || "POST");
  };

  A.kafkaConsumerGroups = async function (data, method) {
    return A.request("kafkaConsumerGroups", data, method || "POST");
  };

  A.kafkaConsumerGroupGet = async function (data, method) {
    return A.request("kafkaConsumerGroupGet", data, method || "POST");
  };

  A.kafkaOffsets = async function (data, method) {
    return A.request("kafkaOffsets", data, method || "POST");
  };

  A.kafkaOffsetsReset = async function (data, method) {
    return A.request("kafkaOffsetsReset", data, method || "POST");
  };

  A.kafkaMetrics = async function (data, method) {
    return A.request("kafkaMetrics", data, method || "POST");
  };

  A.kafkaLag = async function (data, method) {
    return A.request("kafkaLag", data, method || "POST");
  };

  A.kafkaThroughput = async function (data, method) {
    return A.request("kafkaThroughput", data, method || "POST");
  };

  A.kafkaErrors = async function (data, method) {
    return A.request("kafkaErrors", data, method || "POST");
  };

  A.kafkaImport = async function (data, method) {
    return A.request("kafkaImport", data, method || "POST");
  };

  A.kafkaExport = async function (data, method) {
    return A.request("kafkaExport", data, method || "POST");
  };

  A.kafkaAIAnalysis = async function (data, method) {
    return A.request("kafkaAIAnalysis", data, method || "POST");
  };

  window.API = A;
})();
