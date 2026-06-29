(function () {
  var UI = window.UI;
  if (!UI) return;

  UI.grpcModule = {
    endpoints: {
    "grpcServiceCreate": "/grpc/services",
    "grpcServiceList": "/grpc/services",
    "grpcServiceGet": "/grpc/services/:serviceId",
    "grpcServiceUpdate": "/grpc/services/:serviceId",
    "grpcServiceDelete": "/grpc/services/:serviceId",
    "grpcProtoUpload": "/grpc/proto/upload",
    "grpcProtoImport": "/grpc/proto/import",
    "grpcProtoList": "/grpc/proto",
    "grpcProtoDelete": "/grpc/proto/:protoId",
    "grpcUnary": "/grpc/unary",
    "grpcServerStreaming": "/grpc/server-streaming",
    "grpcClientStreaming": "/grpc/client-streaming",
    "grpcBidirectional": "/grpc/bidirectional-streaming",
    "grpcDiscover": "/grpc/services/discover",
    "grpcMethods": "/grpc/services/methods",
    "grpcMessages": "/grpc/services/messages",
    "grpcTestCreate": "/grpc/tests",
    "grpcTestRun": "/grpc/tests/:id/run",
    "grpcTestResults": "/grpc/tests/:id/results",
    "grpcMetadataCreate": "/grpc/metadata",
    "grpcMetadataList": "/grpc/metadata",
    "grpcMetadataUpdate": "/grpc/metadata/:id",
    "grpcMetadataDelete": "/grpc/metadata/:id",
    "grpcMetrics": "/grpc/metrics",
    "grpcLatency": "/grpc/latency",
    "grpcErrors": "/grpc/errors",
    "grpcAnalytics": "/grpc/analytics",
    "grpcCodegen": "/grpc/codegen",
    "grpcImport": "/grpc/import",
    "grpcExport": "/grpc/export",
    "grpcAIOptimize": "/grpc/ai-optimize"
},
    keys: ["grpcServiceCreate","grpcServiceList","grpcServiceGet","grpcServiceUpdate","grpcServiceDelete","grpcProtoUpload","grpcProtoImport","grpcProtoList","grpcProtoDelete","grpcUnary","grpcServerStreaming","grpcClientStreaming","grpcBidirectional","grpcDiscover","grpcMethods","grpcMessages","grpcTestCreate","grpcTestRun","grpcTestResults","grpcMetadataCreate","grpcMetadataList","grpcMetadataUpdate","grpcMetadataDelete","grpcMetrics","grpcLatency","grpcErrors","grpcAnalytics","grpcCodegen","grpcImport","grpcExport","grpcAIOptimize"],
  };

  window.UI = UI;
})();
