(function () {
  var UI = window.UI || {};

  UI.saveToHistory = function (response) {
    var history = [];
    try {
      var stored = localStorage.getItem("request_history");
      if (stored) history = JSON.parse(stored);
    } catch (e) {}
    var entry = {
      endpoint:
        (response.request ? response.request.method : "?") +
        " " +
        (response.request ? response.request.url : "?"),
      statusCode: response.statusCode,
      statusText: response.statusText,
      responseTime: response.responseTime,
      timestamp: new Date().toISOString(),
      success: response.success,
    };
    history.unshift(entry);
    if (history.length > 50) history = history.slice(0, 50);
    try {
      localStorage.setItem("request_history", JSON.stringify(history));
    } catch (e) {}
  };

  UI.getHistory = function () {
    try {
      var stored = localStorage.getItem("request_history");
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  };

  UI.clearHistory = function () {
    localStorage.removeItem("request_history");
  };

  UI.showHistoryModal = function () {
    var existing = document.getElementById("history-modal");
    if (existing) existing.remove();
    var overlay = document.createElement("div");
    overlay.id = "history-modal";
    overlay.className =
      "fixed inset-0 z-[200] flex items-center justify-center";
    overlay.innerHTML =
      '\n      <div class="absolute inset-0 bg-black/50" id="history-backdrop"></div>\n      <div class="relative bg-surface-container-lowest rounded-xl border border-outline-variant shadow-lg p-stack-lg w-full max-w-2xl mx-4 max-h-[80vh] flex flex-col">\n        <h2 class="font-headline-md text-headline-md text-on-surface mb-stack-md">Request History</h2>\n        <div id="history-list" class="flex-1 overflow-y-auto space-y-2 mb-stack-md"></div>\n        <div class="flex justify-between gap-stack-sm">\n          <button id="clear-history-btn" class="px-4 py-2 bg-error text-on-error rounded font-label-sm text-label-sm hover:bg-error/90 transition-colors">Clear All</button>\n          <button id="close-history-btn" class="px-4 py-2 bg-surface-container-low text-on-surface rounded font-label-sm text-label-sm hover:bg-surface-container transition-colors">Close</button>\n        </div>\n      </div>';
    document.body.appendChild(overlay);
    document
      .getElementById("history-backdrop")
      .addEventListener("click", function () {
        overlay.remove();
      });
    document
      .getElementById("close-history-btn")
      .addEventListener("click", function () {
        overlay.remove();
      });
    document
      .getElementById("clear-history-btn")
      .addEventListener("click", function () {
        UI.clearHistory();
        renderHistoryList();
      });

    function renderHistoryList() {
      var list = document.getElementById("history-list");
      var entries = UI.getHistory();
      if (!entries.length) {
        list.innerHTML =
          '<p class="text-on-surface-variant text-center py-8">No requests recorded yet.</p>';
        return;
      }
      list.innerHTML = entries
        .map(function (entry, i) {
          var statusClass = entry.success
            ? "text-success"
            : "text-error";
          var badgeClass = entry.success
            ? "bg-success/10 border-success/20"
            : "bg-error-container/20 border-error/20";
          return (
            '<div class="border border-outline-variant rounded-lg p-3 flex items-start justify-between gap-2">' +
            '<div class="flex-1 min-w-0">' +
            '<div class="font-code-block text-code-block text-on-surface truncate">' +
            (entry.endpoint || "N/A") +
            "</div>" +
            '<div class="font-body-sm text-body-sm text-on-surface-variant mt-1">' +
            (entry.timestamp
              ? new Date(entry.timestamp).toLocaleString()
              : "N/A") +
            "</div>" +
            "</div>" +
            '<div class="flex items-center gap-2 shrink-0">' +
            '<span class="' +
            badgeClass +
            " px-2 py-0.5 rounded-full font-code-block text-code-block " +
            statusClass +
            ' border">' +
            entry.statusCode +
            "</span>" +
            '<span class="font-code-block text-code-block text-on-surface-variant">' +
            entry.responseTime +
            "ms</span>" +
            '<button class="view-details-btn px-2 py-1 bg-surface-container-low text-on-surface rounded font-label-sm text-label-sm hover:bg-surface-container transition-colors" data-index="' +
            i +
            '">View Details</button>' +
            "</div>" +
            "</div>"
          );
        })
        .join("");
      list.querySelectorAll(".view-details-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var idx = parseInt(btn.dataset.index);
          var entries = UI.getHistory();
          var entry = entries[idx];
          if (entry)
            alert(JSON.stringify(entry, null, 2));
        });
      });
    }
    renderHistoryList();
  };

  window.UI = UI;
})();
