(function () {
  var A = window.API || {};

  A.codegenJavascript = function (data) { return A.request("codegenJavascript", data); };
  A.codegenTypescript = function (data) { return A.request("codegenTypescript", data); };
  A.codegenPython = function (data) { return A.request("codegenPython", data); };
  A.codegenPhp = function (data) { return A.request("codegenPhp", data); };
  A.codegenJava = function (data) { return A.request("codegenJava", data); };
  A.codegenGo = function (data) { return A.request("codegenGo", data); };
  A.codegenCsharp = function (data) { return A.request("codegenCsharp", data); };
  A.codegenDart = function (data) { return A.request("codegenDart", data); };

  window.API = A;
})();
