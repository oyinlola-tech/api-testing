(function () {
  var A = window.API;
  if (!A) return;

  A.grpcServiceCreate = async function (data, method) {
    return A.request("grpcServiceCreate", data, method || "POST");
  };

  A.grpcServiceList = async function (data, method) {
    return A.request("grpcServiceList", data, method || "POST");
  };

  A.grpcServiceGet = async function (data, method) {
    return A.request("grpcServiceGet", data, method || "POST");
  };

  A.grpcServiceUpdate = async function (data, method) {
    return A.request("grpcServiceUpdate", data, method || "POST");
  };

  A.grpcServiceDelete = async function (data, method) {
    return A.request("grpcServiceDelete", data, method || "POST");
  };

  A.grpcProtoUpload = async function (data, method) {
    return A.request("grpcProtoUpload", data, method || "POST");
  };

  A.grpcProtoImport = async function (data, method) {
    return A.request("grpcProtoImport", data, method || "POST");
  };

  A.grpcProtoList = async function (data, method) {
    return A.request("grpcProtoList", data, method || "POST");
  };

  A.grpcProtoDelete = async function (data, method) {
    return A.request("grpcProtoDelete", data, method || "POST");
  };

  A.grpcUnary = async function (data, method) {
    return A.request("grpcUnary", data, method || "POST");
  };

  A.grpcServerStreaming = async function (data, method) {
    return A.request("grpcServerStreaming", data, method || "POST");
  };

  A.grpcClientStreaming = async function (data, method) {
    return A.request("grpcClientStreaming", data, method || "POST");
  };

  A.grpcBidirectional = async function (data, method) {
    return A.request("grpcBidirectional", data, method || "POST");
  };

  A.grpcDiscover = async function (data, method) {
    return A.request("grpcDiscover", data, method || "POST");
  };

  A.grpcMethods = async function (data, method) {
    return A.request("grpcMethods", data, method || "POST");
  };

  A.grpcMessages = async function (data, method) {
    return A.request("grpcMessages", data, method || "POST");
  };

  A.grpcTestCreate = async function (data, method) {
    return A.request("grpcTestCreate", data, method || "POST");
  };

  A.grpcTestRun = async function (data, method) {
    return A.request("grpcTestRun", data, method || "POST");
  };

  A.grpcTestResults = async function (data, method) {
    return A.request("grpcTestResults", data, method || "POST");
  };

  A.grpcMetadataCreate = async function (data, method) {
    return A.request("grpcMetadataCreate", data, method || "POST");
  };

  A.grpcMetadataList = async function (data, method) {
    return A.request("grpcMetadataList", data, method || "POST");
  };

  A.grpcMetadataUpdate = async function (data, method) {
    return A.request("grpcMetadataUpdate", data, method || "POST");
  };

  A.grpcMetadataDelete = async function (data, method) {
    return A.request("grpcMetadataDelete", data, method || "POST");
  };

  A.grpcMetrics = async function (data, method) {
    return A.request("grpcMetrics", data, method || "POST");
  };

  A.grpcLatency = async function (data, method) {
    return A.request("grpcLatency", data, method || "POST");
  };

  A.grpcErrors = async function (data, method) {
    return A.request("grpcErrors", data, method || "POST");
  };

  A.grpcAnalytics = async function (data, method) {
    return A.request("grpcAnalytics", data, method || "POST");
  };

  A.grpcCodegen = async function (data, method) {
    return A.request("grpcCodegen", data, method || "POST");
  };

  A.grpcImport = async function (data, method) {
    return A.request("grpcImport", data, method || "POST");
  };

  A.grpcExport = async function (data, method) {
    return A.request("grpcExport", data, method || "POST");
  };

  A.grpcAIOptimize = async function (data, method) {
    return A.request("grpcAIOptimize", data, method || "POST");
  };

  window.API = A;
})();
