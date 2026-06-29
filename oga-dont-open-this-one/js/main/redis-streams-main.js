(function () {
  var UI = window.UI;
  if (!UI) return; 

  UI.redis-streamsModule = {
    endpoints: {
    "rsStreamCreate": "/redis-streams",
    "rsStreamList": "/redis-streams",
    "rsStreamGet": "/redis-streams/:streamId",
    "rsStreamUpdate": "/redis-streams/:streamId",
    "rsStreamDelete": "/redis-streams/:streamId",
    "rsMessageCreate": "/redis-streams/messages",
    "rsMessageList": "/redis-streams/messages",
    "rsMessageGet": "/redis-streams/messages/:messageId",
    "rsConsumerCreate": "/redis-streams/consumers",
    "rsConsumerList": "/redis-streams/consumers",
    "rsGroupCreate": "/redis-streams/groups",
    "rsGroupList": "/redis-streams/groups",
    "rsGroupDelete": "/redis-streams/groups/:groupId",
    "rsPending": "/redis-streams/pending",
    "rsPendingClaim": "/redis-streams/pending/claim",
    "rsMetrics": "/redis-streams/metrics",
    "rsAnalytics": "/redis-streams/analytics",
    "rsHistory": "/redis-streams/history",
    "rsImport": "/redis-streams/import",
    "rsExport": "/redis-streams/export",
    "rsAIAnalysis": "/redis-streams/ai-analysis"
},
    keys: ["rsStreamCreate","rsStreamList","rsStreamGet","rsStreamUpdate","rsStreamDelete","rsMessageCreate","rsMessageList","rsMessageGet","rsConsumerCreate","rsConsumerList","rsGroupCreate","rsGroupList","rsGroupDelete","rsPending","rsPendingClaim","rsMetrics","rsAnalytics","rsHistory","rsImport","rsExport","rsAIAnalysis"],
  };

  window.UI = UI;
})();
