(function () {
  var A = window.API || {};

  A.executeRequest = function (data) { return A.request("restExecute", data); };
  A.bulkExecute = function (data) { return A.request("restBulkExecute", data); };
  A.queueExecute = function (data) { return A.request("restQueueExecute", data); };
  A.restGet = function (data) { return A.request("restGet", data); };
  A.restPost = function (data) { return A.request("restPost", data); };
  A.restPut = function (data) { return A.request("restPut", data); };
  A.restPatch = function (data) { return A.request("restPatch", data); };
  A.restDelete = function (data) { return A.request("restDelete", data); };
  A.restHead = function (data) { return A.request("restHead", data); };
  A.restOptions = function (data) { return A.request("restOptions", data); };
  A.getRestHistory = function (data) { return A.request("restHistory", data || {}, "GET"); };
  A.getRestHistoryItem = function (id) { return A.request("restHistoryGet", { id: id }, "GET"); };
  A.deleteRestHistoryItem = function (id) { return A.request("restHistoryDelete", { id: id }, "DELETE"); };
  A.clearRestHistory = function () { return A.request("restHistoryClear", {}, "DELETE"); };

  window.API = A;
})();
