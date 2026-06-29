(function () {
  var UI = window.UI;
  if (!UI) return;

  UI.natsModule = {
    endpoints: {
    "natsServerCreate": "/nats/servers",
    "natsServerList": "/nats/servers",
    "natsServerGet": "/nats/servers/:serverId",
    "natsServerUpdate": "/nats/servers/:serverId",
    "natsServerDelete": "/nats/servers/:serverId",
    "natsSubjectCreate": "/nats/subjects",
    "natsSubjectList": "/nats/subjects",
    "natsSubjectDelete": "/nats/subjects/:subjectId",
    "natsPublish": "/nats/publish",
    "natsSubscribe": "/nats/subscribe",
    "natsUnsubscribe": "/nats/unsubscribe",
    "natsRequest": "/nats/request",
    "natsReply": "/nats/reply",
    "natsJetStreamCreate": "/nats/jetstream",
    "natsJetStreamList": "/nats/jetstream",
    "natsMetrics": "/nats/metrics",
    "natsAnalytics": "/nats/analytics",
    "natsErrors": "/nats/errors",
    "natsImport": "/nats/import",
    "natsExport": "/nats/export",
    "natsAIAnalysis": "/nats/ai-analysis"
},
    keys: ["natsServerCreate","natsServerList","natsServerGet","natsServerUpdate","natsServerDelete","natsSubjectCreate","natsSubjectList","natsSubjectDelete","natsPublish","natsSubscribe","natsUnsubscribe","natsRequest","natsReply","natsJetStreamCreate","natsJetStreamList","natsMetrics","natsAnalytics","natsErrors","natsImport","natsExport","natsAIAnalysis"],
  };

  window.UI = UI;
})();
