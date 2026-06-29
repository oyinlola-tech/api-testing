(function () {
  var UI = window.UI;
  if (!UI) return;

  UI.amqpModule = {
    endpoints: {
    "amqpConnectionCreate": "/amqp/connections",
    "amqpConnectionList": "/amqp/connections",
    "amqpConnectionGet": "/amqp/connections/:connectionId",
    "amqpConnectionUpdate": "/amqp/connections/:connectionId",
    "amqpConnectionDelete": "/amqp/connections/:connectionId",
    "amqpExchangeCreate": "/amqp/exchanges",
    "amqpExchangeList": "/amqp/exchanges",
    "amqpExchangeGet": "/amqp/exchanges/:exchangeId",
    "amqpExchangeDelete": "/amqp/exchanges/:exchangeId",
    "amqpQueueCreate": "/amqp/queues",
    "amqpQueueList": "/amqp/queues",
    "amqpQueueGet": "/amqp/queues/:queueId",
    "amqpQueueDelete": "/amqp/queues/:queueId",
    "amqpBindingCreate": "/amqp/bindings",
    "amqpBindingList": "/amqp/bindings",
    "amqpBindingDelete": "/amqp/bindings/:bindingId",
    "amqpPublish": "/amqp/publish",
    "amqpPublishBulk": "/amqp/publish/bulk",
    "amqpConsumeStart": "/amqp/consume/start",
    "amqpConsumeStop": "/amqp/consume/stop",
    "amqpMessages": "/amqp/messages",
    "amqpDlqCreate": "/amqp/dlq",
    "amqpDlqList": "/amqp/dlq",
    "amqpMetrics": "/amqp/metrics",
    "amqpThroughput": "/amqp/throughput",
    "amqpErrors": "/amqp/errors",
    "amqpAnalytics": "/amqp/analytics",
    "amqpImport": "/amqp/import",
    "amqpExport": "/amqp/export",
    "amqpAIAnalysis": "/amqp/ai-analysis"
},
    keys: ["amqpConnectionCreate","amqpConnectionList","amqpConnectionGet","amqpConnectionUpdate","amqpConnectionDelete","amqpExchangeCreate","amqpExchangeList","amqpExchangeGet","amqpExchangeDelete","amqpQueueCreate","amqpQueueList","amqpQueueGet","amqpQueueDelete","amqpBindingCreate","amqpBindingList","amqpBindingDelete","amqpPublish","amqpPublishBulk","amqpConsumeStart","amqpConsumeStop","amqpMessages","amqpDlqCreate","amqpDlqList","amqpMetrics","amqpThroughput","amqpErrors","amqpAnalytics","amqpImport","amqpExport","amqpAIAnalysis"],
  };

  window.UI = UI;
})();
