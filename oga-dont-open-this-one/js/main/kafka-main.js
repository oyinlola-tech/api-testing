(function () {
  var UI = window.UI;
  if (!UI) return;

  UI.kafkaModule = {
    endpoints: {
    "kafkaClusterCreate": "/kafka/clusters",
    "kafkaClusterList": "/kafka/clusters",
    "kafkaClusterGet": "/kafka/clusters/:clusterId",
    "kafkaClusterUpdate": "/kafka/clusters/:clusterId",
    "kafkaClusterDelete": "/kafka/clusters/:clusterId",
    "kafkaTopicCreate": "/kafka/topics",
    "kafkaTopicList": "/kafka/topics",
    "kafkaTopicGet": "/kafka/topics/:topicId",
    "kafkaTopicUpdate": "/kafka/topics/:topicId",
    "kafkaTopicDelete": "/kafka/topics/:topicId",
    "kafkaProducerCreate": "/kafka/producers",
    "kafkaProducerSend": "/kafka/producers/send",
    "kafkaConsumerCreate": "/kafka/consumers",
    "kafkaConsumerStart": "/kafka/consumers/start",
    "kafkaConsumerStop": "/kafka/consumers/stop",
    "kafkaConsumerGroups": "/kafka/consumer-groups",
    "kafkaConsumerGroupGet": "/kafka/consumer-groups/:groupId",
    "kafkaOffsets": "/kafka/offsets",
    "kafkaOffsetsReset": "/kafka/offsets/reset",
    "kafkaMetrics": "/kafka/metrics",
    "kafkaLag": "/kafka/lag",
    "kafkaThroughput": "/kafka/throughput",
    "kafkaErrors": "/kafka/errors",
    "kafkaImport": "/kafka/import",
    "kafkaExport": "/kafka/export",
    "kafkaAIAnalysis": "/kafka/ai-analysis"
},
    keys: ["kafkaClusterCreate","kafkaClusterList","kafkaClusterGet","kafkaClusterUpdate","kafkaClusterDelete","kafkaTopicCreate","kafkaTopicList","kafkaTopicGet","kafkaTopicUpdate","kafkaTopicDelete","kafkaProducerCreate","kafkaProducerSend","kafkaConsumerCreate","kafkaConsumerStart","kafkaConsumerStop","kafkaConsumerGroups","kafkaConsumerGroupGet","kafkaOffsets","kafkaOffsetsReset","kafkaMetrics","kafkaLag","kafkaThroughput","kafkaErrors","kafkaImport","kafkaExport","kafkaAIAnalysis"],
  };

  window.UI = UI;
})();
