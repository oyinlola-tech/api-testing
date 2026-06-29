(function () {
  var UI = window.UI || {};

  UI.injectSidebar = function () {
    var aside = document.getElementById("app-sidebar");
    if (!aside || aside.hasChildNodes()) return;
    var scrollbarStyle = document.createElement("style");
    scrollbarStyle.textContent =
      "#app-sidebar{overflow-y:auto}#app-sidebar::-webkit-scrollbar{width:4px}#app-sidebar::-webkit-scrollbar-track:transparent}#app-sidebar::-webkit-scrollbar-thumb{background:#c3c6d7;border-radius:2px}#app-sidebar::-webkit-scrollbar-thumb:hover{background:#737686}.sidebar-section-header{display:flex;align-items:center;justify-content:space-between;width:100%;padding:6px 16px;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;color:#434655;cursor:pointer;background:none;border:none;border-radius:6px;transition:background .15s}.sidebar-section-header:hover{background:#e7e7f3}.sidebar-section-header .arrow{transition:transform .2s}.sidebar-section-header .arrow.open{transform:rotate(180deg)}.sidebar-sub-items{overflow:hidden;transition:max-height .25s ease}.sidebar-sub-items.collapsed{max-height:0!important}";
    document.head.appendChild(scrollbarStyle);
    aside.className =
      "hidden md:flex flex-col h-full w-[240px] bg-surface-container-low border-r border-outline-variant flex-shrink-0 z-10";
    aside.style.minHeight = "0";
    aside.innerHTML =
      '\n      <div class="px-container-padding pt-container-padding pb-stack-md flex-shrink-0">\n        <a href="javascript:void(0)" onclick="UI.navigateTo('index.html')" class="flex items-center gap-1 no-underline hover:opacity-80 transition-opacity">\n          <span class="font-headline-md text-headline-md font-semibold text-on-surface">ApiForge</span>\n          <span class="material-symbols-outlined text-[16px] text-primary">open_in_new</span>\n        </a>\n        <p class="font-body-md text-body-md text-on-surface-variant mt-base">Forge Better APIs</p>\n        <div class="flex gap-2 mt-stack-md">\n          <button class="flex-1 bg-primary-container text-on-primary border border-transparent rounded px-3 py-2 font-label-sm text-label-sm font-medium hover:bg-slate-700 transition-colors flex items-center justify-center gap-1 refresh-btn">\n            <span class="material-symbols-outlined text-[16px]">refresh</span> Refresh\n          </button>\n          <button class="flex-1 bg-error text-on-error border border-transparent rounded px-3 py-2 font-label-sm text-label-sm font-medium hover:bg-error/90 transition-colors flex items-center justify-center gap-1 hard-refresh-btn" title="Clears all local data and reloads">\n            <span class="material-symbols-outlined text-[16px]">restart_alt</span> Hard\n          </button>\n        </div>\n      </div>\n      <nav class="flex-1 overflow-y-auto px-base pb-container-padding" style="min-height:0">\n        <ul class="space-y-1">\n          ' +
      UI.sectionHTML("rest", "ApiForge REST", "alt_route", [
        { nav: "rest", icon: "dashboard", label: "REST Dashboard" },
        { nav: "rest-builder", icon: "build", label: "Request Builder" },
        { nav: "rest-history", icon: "history", label: "Request History" },
        { nav: "rest-details", icon: "visibility", label: "Request Details" },
        { nav: "rest-response-viewer", icon: "visibility", label: "Response Viewer" },
        { nav: "rest-response-analysis", icon: "analytics", label: "Response Analysis" },
        { nav: "rest-pretty-json", icon: "data_object", label: "Pretty JSON" },
        { nav: "rest-codegen", icon: "code", label: "Code Generator" },
        { nav: "rest-validation", icon: "checklist", label: "Request Validation" },
        { nav: "rest-templates", icon: "description", label: "Templates" },
        { nav: "rest-imports", icon: "file_upload", label: "Imports" },
        { nav: "rest-exports", icon: "file_download", label: "Exports" },
        { nav: "rest-versions", icon: "history", label: "Version History" },
        { nav: "rest-favorites", icon: "favorite", label: "Favorites" },
        { nav: "rest-tags", icon: "label", label: "Tags" },
        { nav: "rest-ai", icon: "auto_awesome", label: "AI Optimization" },
      ]) +
      UI.sectionHTML("core", "ApiForge Core", "toll", [
        { nav: "grpc", icon: "lan", label: "gRPC Testing" },
      ]) +
      UI.sectionHTML("apiutils", "API Utilities", "build", [
        { nav: "request-builder", icon: "build", label: "Request Builder" },
        { nav: "request-history", icon: "history", label: "Request History" },
        { nav: "response-viewer", icon: "visibility", label: "Response Viewer" },
        { nav: "response-timing", icon: "timer", label: "Response Timing" },
        { nav: "response-analysis", icon: "analytics", label: "Response Analysis" },
        { nav: "auth-manager", icon: "verified_user", label: "Auth Manager" },
        { nav: "headers-manager", icon: "list_alt", label: "Headers Manager" },
        { nav: "cookies-manager", icon: "cookie", label: "Cookies Manager" },
        { nav: "query-params", icon: "link", label: "Query Params" },
        { nav: "path-params", icon: "route", label: "Path Params" },
        { nav: "multipart-upload", icon: "cloud_upload", label: "Multipart Upload" },
        { nav: "templates", icon: "description", label: "Templates" },
        { nav: "code-generator", icon: "code", label: "Code Generator" },
      ]) +
      UI.sectionHTML("websocket", "ApiForge WebSocket", "swap_vert", [
        { nav: "websocket", icon: "dashboard", label: "WS Dashboard" },
        { nav: "ws-connections", icon: "settings_ethernet", label: "Connection Manager" },
        { nav: "ws-details", icon: "visibility", label: "Connection Details" },
        { nav: "ws-console", icon: "terminal", label: "Live Console" },
        { nav: "ws-history", icon: "history", label: "Message History" }, 
        { nav: "ws-payload", icon: "construction", label: "Payload Builder" },
        { nav: "ws-schema", icon: "checklist", label: "Schema Validator" },
        { nav: "ws-auth", icon: "lock", label: "Auth Manager" },
        { nav: "ws-tests", icon: "science", label: "Test Scenarios" },
        { nav: "ws-test-results", icon: "fact_check", label: "Test Results" },
        { nav: "ws-metrics", icon: "monitor_heart", label: "Metrics" },
        { nav: "ws-analytics", icon: "analytics", label: "Analytics" },
        { nav: "ws-saved", icon: "bookmark", label: "Saved Requests" },
        { nav: "ws-imports", icon: "file_upload", label: "Imports" },
        { nav: "ws-exports", icon: "file_download", label: "Exports" },
        { nav: "ws-ai", icon: "auto_awesome", label: "AI Analysis" },
      ]) +
      UI.sectionHTML("graphql", "ApiForge GraphQL", "graphic_eq", [
        { nav: "graphql-dashboard", icon: "dashboard", label: "GQL Dashboard" },
        { nav: "gql-workspace", icon: "dashboard", label: "Workspace" },
        { nav: "gql-query-builder", icon: "graphic_eq", label: "Query Builder" },
        { nav: "gql-mutation-builder", icon: "edit_note", label: "Mutation Builder" },
        { nav: "gql-variables", icon: "data_object", label: "Variables Editor" },
        { nav: "gql-schema", icon: "schema", label: "Schema Explorer" },
        { nav: "gql-type-viewer", icon: "visibility", label: "Type Viewer" },
        { nav: "gql-introspection", icon: "search", label: "Introspection" },
        { nav: "gql-auth", icon: "lock", label: "Auth Manager" },
        { nav: "gql-query-history", icon: "history", label: "Query History" },
        { nav: "gql-mutation-history", icon: "history", label: "Mutation History" },
        { nav: "gql-docs", icon: "menu_book", label: "Documentation" },
        { nav: "gql-test-runner", icon: "science", label: "Test Runner" },
        { nav: "gql-test-results", icon: "fact_check", label: "Test Results" },
        { nav: "gql-analytics", icon: "analytics", label: "Analytics" },
        { nav: "gql-performance", icon: "speed", label: "Performance" },
        { nav: "gql-errors", icon: "bug_report", label: "Error Analysis" },
        { nav: "gql-ai", icon: "auto_awesome", label: "AI Optimization" },
      ]) +
      UI.sectionHTML("auth", "ApiForge Auth", "shield", [
        { nav: "authentication", icon: "dashboard", label: "Auth Dashboard" },
        { nav: "login", icon: "login", label: "Login" },
        { nav: "register", icon: "person_add", label: "Register" },
        { nav: "otp", icon: "sms", label: "OTP" },
        { nav: "2fa", icon: "lock_clock", label: "2FA" },
        { nav: "oauth", icon: "security", label: "OAuth" },
        { nav: "jwt", icon: "key", label: "JWT Tools" },
      ]) +
      UI.sectionHTML("collections", "ApiForge Collections", "folder_special", [
        { nav: "collections", icon: "folder_special", label: "Collections" },
      ]) +
      UI.sectionHTML("environments", "ApiForge Environments", "settings_input_component", [
        { nav: "environments", icon: "dashboard", label: "Env Dashboard" },
        { nav: "env-create", icon: "add_box", label: "Create Environment" },
        { nav: "env-details", icon: "visibility", label: "Env Details" },
        { nav: "env-variables", icon: "data_object", label: "Variables" },
        { nav: "env-secrets", icon: "key", label: "Secrets" },
        { nav: "env-permissions", icon: "lock", label: "Permissions" },
        { nav: "env-history", icon: "history", label: "History" },
        { nav: "env-import", icon: "file_upload", label: "Import" },
        { nav: "env-export", icon: "file_download", label: "Export" },
        { nav: "env-backup", icon: "backup", label: "Backup & Restore" },
        { nav: "env-settings", icon: "settings", label: "Env Settings" },
      ]) +
      UI.sectionHTML("integrations", "ApiForge Integrations", "integration_instructions", [
        { nav: "integrations", icon: "dashboard", label: "Int Dashboard" },
        { nav: "int-create", icon: "add_circle", label: "Create Integration" },
        { nav: "int-details", icon: "visibility", label: "Int Details" },
        { nav: "int-test", icon: "check_circle", label: "Test Connection" },
        { nav: "int-oauth", icon: "oauth", label: "OAuth" },
        { nav: "int-webhooks", icon: "webhook", label: "Webhooks" },
        { nav: "int-logs", icon: "list_alt", label: "Logs" },
        { nav: "int-health", icon: "monitor_heart", label: "Health" },
        { nav: "int-credentials", icon: "key", label: "Credentials" },
        { nav: "int-permissions", icon: "lock", label: "Permissions" },
        { nav: "int-audit", icon: "receipt_long", label: "Audit Logs" },
        { nav: "int-templates", icon: "description", label: "Templates" },
        { nav: "int-marketplace", icon: "store", label: "Marketplace" },
      ]) +
      UI.sectionHTML("loadtesting", "ApiForge Load Testing", "speed", [
        { nav: "loadtesting", icon: "dashboard", label: "LT Dashboard" },
        { nav: "lt-create", icon: "add_box", label: "Create Test" },
        { nav: "lt-details", icon: "visibility", label: "Test Details" },
        { nav: "lt-monitor", icon: "monitor_heart", label: "Live Monitor" },
        { nav: "lt-latency", icon: "timeline", label: "Latency Analysis" },
        { nav: "lt-throughput", icon: "speed", label: "Throughput Analysis" },
        { nav: "lt-errors", icon: "bug_report", label: "Error Analysis" },
        { nav: "lt-vusers", icon: "people", label: "Virtual Users" },
        { nav: "lt-scenarios", icon: "account_tree", label: "Scenarios" },
        { nav: "lt-schedules", icon: "calendar_month", label: "Schedules" },
        { nav: "lt-history", icon: "history", label: "Test History" },
        { nav: "lt-exports", icon: "file_download", label: "Exports" },
        { nav: "lt-ai", icon: "auto_awesome", label: "AI Insights" },
      ]) +
      UI.sectionHTML("mockserver", "ApiForge Mock Server", "cloud", [
        { nav: "mockserver", icon: "dashboard", label: "MS Dashboard" },
        { nav: "ms-create", icon: "add_box", label: "Create Server" },
        { nav: "ms-details", icon: "visibility", label: "Server Details" },
        { nav: "ms-routes", icon: "alt_route", label: "Routes" },
        { nav: "ms-route-editor", icon: "edit_note", label: "Route Editor" },
        { nav: "ms-response-builder", icon: "data_object", label: "Response Builder" },
        { nav: "ms-rules", icon: "account_tree", label: "Rules Engine" },
        { nav: "ms-delay", icon: "timer", label: "Delay Simulator" },
        { nav: "ms-errors", icon: "error", label: "Error Simulator" },
        { nav: "ms-auth", icon: "lock", label: "Auth" },
        { nav: "ms-logs", icon: "list_alt", label: "Logs" },
        { nav: "ms-analytics", icon: "analytics", label: "Analytics" },
        { nav: "ms-import-openapi", icon: "file_upload", label: "Import OpenAPI" },
        { nav: "ms-import-postman", icon: "file_upload", label: "Import Postman" },
        { nav: "ms-exports", icon: "file_download", label: "Exports" },
        { nav: "ms-sharing", icon: "share", label: "Sharing" },
      ]) +
      UI.sectionHTML("monitoring", "ApiForge Monitoring", "monitor_heart", [
        { nav: "monitoring", icon: "dashboard", label: "Mon Dashboard" },
        { nav: "mon-create", icon: "add_box", label: "Create Monitor" },
        { nav: "mon-details", icon: "visibility", label: "Monitor Details" },
        { nav: "mon-history", icon: "history", label: "Monitor History" },
        { nav: "mon-uptime", icon: "check_circle", label: "Uptime Report" },
        { nav: "mon-downtime", icon: "error", label: "Downtime Report" },
        { nav: "mon-latency", icon: "timeline", label: "Latency Report" },
        { nav: "mon-sla", icon: "assignment_turned_in", label: "SLA Report" },
        { nav: "mon-alerts", icon: "notifications", label: "Alert Manager" },
        { nav: "mon-incidents", icon: "warning", label: "Incidents" },
        { nav: "mon-status-pages", icon: "captive_portal", label: "Status Pages" },
        { nav: "mon-notifications", icon: "notifications_active", label: "Notifications" },
        { nav: "mon-export", icon: "file_download", label: "Export Report" },
        { nav: "mon-ai", icon: "auto_awesome", label: "AI Analysis" },
      ]) +
      UI.sectionHTML("security", "ApiForge Security", "verified_user", [
        { nav: "security", icon: "dashboard", label: "Sec Dashboard" },
        { nav: "sec-scans", icon: "security", label: "Scans" },
        { nav: "sec-scan-details", icon: "visibility", label: "Scan Details" },
        { nav: "sec-jwt", icon: "key", label: "JWT Tools" },
        { nav: "sec-oauth", icon: "security", label: "OAuth Review" },
        { nav: "sec-api-keys", icon: "vpn_key", label: "API Key Validator" },
        { nav: "sec-cors", icon: "public", label: "CORS Audit" },
        { nav: "sec-tls", icon: "enhanced_encryption", label: "TLS Audit" },
        { nav: "sec-secrets", icon: "lock", label: "Secrets Manager" },
        { nav: "sec-audit-logs", icon: "receipt_long", label: "Audit Logs" },
        { nav: "sec-compliance", icon: "verified", label: "Compliance" },
        { nav: "sec-threats", icon: "warning", label: "Threat Detection" },
        { nav: "sec-recommendations", icon: "lightbulb", label: "Recommendations" },
        { nav: "sec-policies", icon: "policy", label: "Policies" },
        { nav: "sec-ai", icon: "auto_awesome", label: "AI Analysis" },
      ]) +
      UI.sectionHTML("tools", "ApiForge Tools", "construction", [
        { nav: "ai", icon: "auto_awesome", label: "AI Assistant" },
      ]) +
      UI.sectionHTML("team", "ApiForge Team", "groups", [
        { nav: "team", icon: "dashboard", label: "Team Dashboard" },
        { nav: "tm-teams", icon: "groups", label: "Teams" },
        { nav: "tm-create", icon: "add_box", label: "Create Team" },
        { nav: "tm-details", icon: "visibility", label: "Team Details" },
        { nav: "tm-invitations", icon: "mail", label: "Invitations" },
        { nav: "tm-members", icon: "people", label: "Members" },
        { nav: "tm-member-details", icon: "person", label: "Member Details" },
        { nav: "tm-roles", icon: "assignment_ind", label: "Roles" },
        { nav: "tm-permissions", icon: "lock", label: "Permissions" },
        { nav: "tm-workspaces", icon: "workspaces", label: "Workspaces" },
        { nav: "tm-activity", icon: "timeline", label: "Activity" },
        { nav: "tm-audit-logs", icon: "receipt_long", label: "Audit Logs" },
        { nav: "tm-notifications", icon: "notifications", label: "Notifications" },
        { nav: "tm-announcements", icon: "campaign", label: "Announcements" },
        { nav: "tm-comments", icon: "comment", label: "Comments" },
        { nav: "tm-sso", icon: "fingerprint", label: "SSO" },
        { nav: "tm-billing", icon: "currency_exchange", label: "Billing" },
        { nav: "tm-analytics", icon: "analytics", label: "Analytics" },
        { nav: "tm-settings", icon: "settings", label: "Settings" },
      ]) +
      UI.sectionHTML("docs", "ApiForge Docs", "description", [
        { nav: "docs", icon: "description", label: "Documentation" },
        { nav: "status", icon: "check_circle", label: "Status" },
      ]) +
      '\n        </ul>\n      </nav>';
    UI.initSidebarCollapse();
  };

  UI.sectionHTML = function (id, title, icon, items) {
    var stored = localStorage.getItem("sidebar_collapsed_" + id);
    var collapsed =
      stored === null ? "" : stored === "true" ? "collapsed" : "";
    var arrow = collapsed ? "" : "open";
    var itemHTMLs = [];
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      itemHTMLs.push(
        '<li><a class="flex items-center gap-3 px-4 py-2 rounded-r-full mr-2 border-l-2 border-transparent text-on-surface-variant hover:bg-surface-container-high transition-colors sidebar-link" href="#" data-nav="' +
          item.nav +
          '"><span class="material-symbols-outlined text-[18px]">' +
          item.icon +
          '</span><span class="font-body-md text-body-md">' +
          item.label +
          "</span></a></li>",
      );
    }
    return (
      '<li>\n      <button class="sidebar-section-header" data-section="' +
      id +
      '" aria-expanded="' +
      (!collapsed) +
      '">\n        <span class="flex items-center gap-2"><span class="material-symbols-outlined text-[16px]">' +
      icon +
      "</span>" +
      title +
      '</span>\n        <span class="material-symbols-outlined arrow ' +
      arrow +
      ' text-[16px]">expand_more</span>\n      </button>\n      <ul class="sidebar-sub-items ' +
      collapsed +
      '" data-section-items="' +
      id +
      '" style="max-height:' +
      (stored === "true" ? "0" : items.length * 42 + "px") +
      '">\n        ' +
      itemHTMLs.join("") +
      "\n      </ul>\n    </li>"
    );
  };

  UI.initSidebarCollapse = function () {
    document.querySelectorAll(".sidebar-section-header").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.dataset.section;
        var items = document.querySelector(
          '[data-section-items="' + id + '"]',
        );
        var arrow = btn.querySelector(".arrow");
        var isOpen = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", !isOpen);
        arrow.classList.toggle("open", !isOpen);
        items.classList.toggle("collapsed", isOpen);
        items.style.maxHeight = isOpen
          ? "0"
          : items.scrollHeight + "px";
        localStorage.setItem("sidebar_collapsed_" + id, isOpen);
      });
    });
  };

  UI.initRefreshButtons = function () {
    document.querySelectorAll(".refresh-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.location.reload();
      });
    });
    document.querySelectorAll(".hard-refresh-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        localStorage.clear();
        window.location.reload();
      });
    });
  };

  window.UI = UI;
})();
