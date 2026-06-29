(function () {
  var UI = window.UI;
  if (!UI) return;

  UI.webhooksModule = {
    endpoints: {
    "whCreate": "/webhooks",
    "whList": "/webhooks",
    "whGet": "/webhooks/:webhookId",
    "whUpdate": "/webhooks/:webhookId",
    "whDelete": "/webhooks/:webhookId",
    "whSend": "/webhooks/:webhookId/send",
    "whRetry": "/webhooks/:webhookId/retry",
    "whTest": "/webhooks/:webhookId/test",
    "whEventCreate": "/webhooks/events",
    "whEventList": "/webhooks/events",
    "whEventGet": "/webhooks/events/:eventId",
    "whSignatures": "/webhooks/signatures",
    "whVerify": "/webhooks/verify",
    "whSecrets": "/webhooks/secrets",
    "whLogs": "/webhooks/logs",
    "whFailures": "/webhooks/failures",
    "whAnalytics": "/webhooks/analytics",
    "whMetrics": "/webhooks/metrics",
    "whImport": "/webhooks/import",
    "whExport": "/webhooks/export",
    "whAIAnalysis": "/webhooks/ai-analysis"
},
    keys: ["whCreate","whList","whGet","whUpdate","whDelete","whSend","whRetry","whTest","whEventCreate","whEventList","whEventGet","whSignatures","whVerify","whSecrets","whLogs","whFailures","whAnalytics","whMetrics","whImport","whExport","whAIAnalysis"],
  };

  window.UI = UI;
})();
