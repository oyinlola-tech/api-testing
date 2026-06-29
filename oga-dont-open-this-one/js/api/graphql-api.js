(function () {
  var A = window.API || {};

  A.graphqlQueryBuilder = function (data) { return A.request("graphqlQueryBuilder", data); };
  A.graphqlQueryBuilderGet = function (id) { return A.request("graphqlQueryBuilderGet", { id: id }, "GET"); };
  A.graphqlMutationBuilder = function (data) { return A.request("graphqlMutationBuilder", data); };
  A.graphqlMutationBuilderGet = function (id) { return A.request("graphqlMutationBuilderGet", { id: id }, "GET"); };
  A.graphqlVariablesCreate = function (data) { return A.request("graphqlVariablesCreate", data); };
  A.graphqlVariablesList = function () { return A.request("graphqlVariablesList", {}, "GET"); };
  A.graphqlVariablesUpdate = function (data) { return A.request("graphqlVariablesUpdate", data, "PATCH"); };
  A.graphqlVariablesDelete = function (data) { return A.request("graphqlVariablesDelete", data, "DELETE"); };
  A.graphqlExecute = function (data) { return A.request("graphqlExecute", data); };
  A.graphqlBulkExecute = function (data) { return A.request("graphqlBulkExecute", data); };
  A.graphqlSchema = function (data) { return A.request("graphqlSchema", data, "GET"); };
  A.graphqlSchemaTypes = function (data) { return A.request("graphqlSchemaTypes", data, "GET"); };
  A.graphqlSchemaQueries = function (data) { return A.request("graphqlSchemaQueries", data, "GET"); };
  A.graphqlSchemaMutations = function (data) { return A.request("graphqlSchemaMutations", data, "GET"); };
  A.graphqlIntrospection = function (data) { return A.request("graphqlIntrospection", data); };
  A.graphqlAuthSet = function (data) { return A.request("graphqlAuthSet", data); };
  A.graphqlAuthGet = function (data) { return A.request("graphqlAuthGet", data, "GET"); };
  A.graphqlCollectionsCreate = function (data) { return A.request("graphqlCollectionsCreate", data); };
  A.graphqlCollectionsList = function () { return A.request("graphqlCollectionsList", {}, "GET"); };
  A.graphqlCollectionsGet = function (id) { return A.request("graphqlCollectionsGet", { id: id }, "GET"); };
  A.graphqlCollectionsUpdate = function (data) { return A.request("graphqlCollectionsUpdate", data, "PATCH"); };
  A.graphqlCollectionsDelete = function (data) { return A.request("graphqlCollectionsDelete", data, "DELETE"); };
  A.graphqlHistory = function (data) { return A.request("graphqlHistory", data || {}, "GET"); };
  A.graphqlHistoryGet = function (id) { return A.request("graphqlHistoryGet", { id: id }, "GET"); };
  A.graphqlHistoryDelete = function (data) { return A.request("graphqlHistoryDelete", data, "DELETE"); };
  A.graphqlDocs = function (data) { return A.request("graphqlDocs", data, "GET"); };
  A.graphqlDocsTypes = function (data) { return A.request("graphqlDocsTypes", data, "GET"); };
  A.graphqlDocsQueries = function (data) { return A.request("graphqlDocsQueries", data, "GET"); };
  A.graphqlDocsMutations = function (data) { return A.request("graphqlDocsMutations", data, "GET"); };

  window.API = A;
})();
