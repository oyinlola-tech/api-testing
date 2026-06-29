(function () {
  var UI = window.UI;
  if (!UI) return;

  UI.sseModule = {
    endpoints: {
    "sseStreamCreate": "/sse/streams",
    "sseStreamList": "/sse/streams",
    "sseStreamGet": "/sse/streams/:streamId",
    "sseStreamUpdate": "/sse/streams/:streamId",
    "sseStreamDelete": "/sse/streams/:streamId",
    "sseStreamConnect": "/sse/streams/:streamId/connect",
    "sseStreamDisconnect": "/sse/streams/:streamId/disconnect",
    "sseStreamReconnect": "/sse/streams/:streamId/reconnect",
    "sseStreamStatus": "/sse/streams/:streamId/status",
    "sseEventCreate": "/sse/events",
    "sseEventList": "/sse/events",
    "sseEventGet": "/sse/events/:eventId",
    "sseEventDelete": "/sse/events/:eventId",
    "sseEventSend": "/sse/events/send",
    "sseEventReplay": "/sse/events/replay",
    "sseEventSimulate": "/sse/events/simulate",
    "sseEventBulkSend": "/sse/events/bulk-send",
    "sseMetrics": "/sse/metrics",
    "sseLatency": "/sse/latency",
    "sseErrors": "/sse/errors",
    "sseAnalytics": "/sse/analytics",
    "sseHistory": "/sse/history",
    "sseHistoryGet": "/sse/history/:id",
    "sseHistoryDelete": "/sse/history",
    "sseAuth": "/sse/auth",
    "sseAuthJwt": "/sse/auth/jwt",
    "sseAuthOauth": "/sse/auth/oauth",
    "sseImport": "/sse/import",
    "sseExport": "/sse/export",
    "sseShare": "/sse/share",
    "sseAIAnalysis": "/sse/ai-analysis"
},
    keys: ["sseStreamCreate","sseStreamList","sseStreamGet","sseStreamUpdate","sseStreamDelete","sseStreamConnect","sseStreamDisconnect","sseStreamReconnect","sseStreamStatus","sseEventCreate","sseEventList","sseEventGet","sseEventDelete","sseEventSend","sseEventReplay","sseEventSimulate","sseEventBulkSend","sseMetrics","sseLatency","sseErrors","sseAnalytics","sseHistory","sseHistoryGet","sseHistoryDelete","sseAuth","sseAuthJwt","sseAuthOauth","sseImport","sseExport","sseShare","sseAIAnalysis"],
  };

  window.UI = UI;
})();
