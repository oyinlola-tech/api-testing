(function () {
  var UI = window.UI;
  if (!UI) return;

  UI.mqttModule = {
    endpoints: {
    "mqttBrokerCreate": "/mqtt/brokers",
    "mqttBrokerList": "/mqtt/brokers",
    "mqttBrokerGet": "/mqtt/brokers/:brokerId",
    "mqttBrokerUpdate": "/mqtt/brokers/:brokerId",
    "mqttBrokerDelete": "/mqtt/brokers/:brokerId",
    "mqttConnect": "/mqtt/connect",
    "mqttDisconnect": "/mqtt/disconnect",
    "mqttStatus": "/mqtt/status",
    "mqttTopicCreate": "/mqtt/topics",
    "mqttTopicList": "/mqtt/topics",
    "mqttTopicGet": "/mqtt/topics/:topicId",
    "mqttTopicDelete": "/mqtt/topics/:topicId",
    "mqttPublish": "/mqtt/publish",
    "mqttPublishBulk": "/mqtt/publish/bulk",
    "mqttSubscribe": "/mqtt/subscribe",
    "mqttUnsubscribe": "/mqtt/unsubscribe",
    "mqttSubscriptions": "/mqtt/subscriptions",
    "mqttQosSet": "/mqtt/qos",
    "mqttQosGet": "/mqtt/qos",
    "mqttRetainedCreate": "/mqtt/retained",
    "mqttRetainedList": "/mqtt/retained",
    "mqttRetainedDelete": "/mqtt/retained/:id",
    "mqttMetrics": "/mqtt/metrics",
    "mqttAnalytics": "/mqtt/analytics",
    "mqttHistory": "/mqtt/history",
    "mqttImport": "/mqtt/import",
    "mqttExport": "/mqtt/export",
    "mqttShare": "/mqtt/share",
    "mqttAIAnalysis": "/mqtt/ai-analysis"
},
    keys: ["mqttBrokerCreate","mqttBrokerList","mqttBrokerGet","mqttBrokerUpdate","mqttBrokerDelete","mqttConnect","mqttDisconnect","mqttStatus","mqttTopicCreate","mqttTopicList","mqttTopicGet","mqttTopicDelete","mqttPublish","mqttPublishBulk","mqttSubscribe","mqttUnsubscribe","mqttSubscriptions","mqttQosSet","mqttQosGet","mqttRetainedCreate","mqttRetainedList","mqttRetainedDelete","mqttMetrics","mqttAnalytics","mqttHistory","mqttImport","mqttExport","mqttShare","mqttAIAnalysis"],
  };

  window.UI = UI;
})();
