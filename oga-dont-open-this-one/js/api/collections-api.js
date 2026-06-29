(function () {
  var A = window.API || {};

  A.getCollections = function () {
    return A.request("collections", {}, "GET");
  };
  A.createCollection = function (data) {
    return A.request("collectionCreate", data);
  };
  A.getCollection = function (id) {
    return A.request("collectionView", { id: id }, "GET");
  };
  A.updateCollection = function (data) {
    return A.request("collectionUpdate", data, "PATCH");
  };
  A.deleteCollection = function (id) {
    return A.request("collectionDelete", { id: id }, "DELETE");
  };
  A.duplicateCollection = function (data) {
    return A.request("collectionDuplicate", data);
  };
  A.createFolder = function (data) {
    return A.request("collectionCreateFolder", data);
  };
  A.createCollectionRequest = function (data) {
    return A.request("collectionCreateRequest", data);
  };
  A.moveCollectionRequest = function (data) {
    return A.request("collectionMoveRequest", data, "PATCH");
  };
  A.runCollection = function (data) {
    return A.request("collectionRun", data);
  };
  A.exportCollection = function (id) {
    return A.request("collectionExport", { id: id }, "GET");
  };
  A.importCollection = function (data) {
    return A.request("collectionImport", data);
  };
  A.getCollectionVariables = function (id) {
    return A.request("collectionVariables", { id: id }, "GET");
  };
  A.updateCollectionVariables = function (data) {
    return A.request("collectionVariables", data, "PATCH");
  };
  A.shareCollection = function (data) {
    return A.request("collectionShare", data);
  };
  A.getCollectionPermissions = function (id) {
    return A.request("collectionPermissions", { id: id }, "GET");
  };
  A.updateCollectionPermissions = function (data) {
    return A.request("collectionPermissions", data, "PATCH");
  };
  A.getCollectionVersions = function (id) {
    return A.request("collectionVersions", { id: id }, "GET");
  };
  A.toggleCollectionFavorite = function (data) {
    return A.request("collectionFavorite", data, "PATCH");
  };
  A.getCollectionAuditLogs = function (id) {
    return A.request("collectionAuditLogs", { id: id }, "GET");
  };

  window.API = A;
})();
