(function () {
  var UI = window.UI || {};

  UI.initSidebar = function () {
    UI.injectSidebar();
    var aside =
      document.getElementById("app-sidebar") ||
      document.querySelector("aside");
    if (!aside) return;
    aside.querySelectorAll(".sidebar-link").forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        var nav = link.dataset.nav;
        var navMap = {
          authentication: "authentication/index.html",
          login: "authentication/login/login.html",
          register: "authentication/register/register.html",
          otp: "authentication/otp/send-otp.html",
          "2fa": "authentication/2fa/verify.html",
          oauth: "authentication/oauth/callback.html",
          jwt: "authentication/jwt/decode.html",
          docs: "docs/index.html",
        };
        var envMap = {
          "environments": "environments/index.html",
          "env-create": "environments/create/index.html",
          "env-details": "environments/details/index.html",
          "env-variables": "environments/variables/index.html",
          "env-secrets": "environments/secrets/index.html",
          "env-permissions": "environments/permissions/index.html",
          "env-history": "environments/history/index.html",
          "env-import": "environments/import/index.html",
          "env-export": "environments/export/index.html",
          "env-backup": "environments/backup-restore/index.html",
          "env-settings": "environments/settings/index.html",
        };
        var loadMap = {
          "loadtesting": "load-testing/index.html",
          "lt-create": "load-testing/create-test/index.html",
          "lt-details": "load-testing/test-details/index.html",
          "lt-monitor": "load-testing/live-monitor/index.html",
          "lt-latency": "load-testing/latency-analysis/index.html",
          "lt-throughput": "load-testing/throughput-analysis/index.html",
          "lt-errors": "load-testing/error-analysis/index.html",
          "lt-vusers": "load-testing/virtual-users/index.html",
          "lt-scenarios": "load-testing/scenarios/index.html",
          "lt-schedules": "load-testing/schedules/index.html",
          "lt-history": "load-testing/history/index.html",
          "lt-exports": "load-testing/exports/index.html",
          "lt-ai": "load-testing/ai-insights/index.html",
        };
        var restMap = {
          "rest": "rest/index.html",
          "rest-builder": "rest/request-builder/index.html",
          "rest-history": "rest/request-history/index.html",
          "rest-details": "rest/request-details/index.html",
          "rest-response-viewer": "rest/response-viewer/index.html",
          "rest-response-analysis": "rest/response-analysis/index.html",
          "rest-pretty-json": "rest/pretty-json/index.html",
          "rest-codegen": "rest/code-generator/index.html",
          "rest-validation": "rest/request-validation/index.html",
          "rest-templates": "rest/templates/index.html",
          "rest-imports": "rest/imports/index.html",
          "rest-exports": "rest/exports/index.html",
          "rest-versions": "rest/version-history/index.html",
          "rest-favorites": "rest/favorites/index.html",
          "rest-tags": "rest/tags/index.html",
          "rest-ai": "rest/ai-optimization/index.html",
        };
        var monMap = {
          "monitoring": "monitoring/index.html",
          "mon-create": "monitoring/create-monitor/index.html",
          "mon-details": "monitoring/monitor-details/index.html",
          "mon-history": "monitoring/monitor-history/index.html",
          "mon-uptime": "monitoring/uptime-report/index.html",
          "mon-downtime": "monitoring/downtime-report/index.html",
          "mon-latency": "monitoring/latency-report/index.html",
          "mon-sla": "monitoring/sla-report/index.html",
          "mon-alerts": "monitoring/alert-manager/index.html",
          "mon-incidents": "monitoring/incidents/index.html",
          "mon-status-pages": "monitoring/status-pages/index.html",
          "mon-notifications": "monitoring/notifications/index.html",
          "mon-export": "monitoring/export-report/index.html",
          "mon-ai": "monitoring/ai-analysis/index.html",
        };
        var secMap = {
          "security": "security/index.html",
          "sec-scans": "security/scans/index.html",
          "sec-scan-details": "security/scan-details/index.html",
          "sec-jwt": "security/jwt-tools/index.html",
          "sec-oauth": "security/oauth-review/index.html",
          "sec-api-keys": "security/api-key-validator/index.html",
          "sec-cors": "security/cors-audit/index.html",
          "sec-tls": "security/tls-audit/index.html",
          "sec-secrets": "security/secrets-manager/index.html",
          "sec-audit-logs": "security/audit-logs/index.html",
          "sec-compliance": "security/compliance/index.html",
          "sec-threats": "security/threat-detection/index.html",
          "sec-recommendations": "security/recommendations/index.html",
          "sec-policies": "security/policies/index.html",
          "sec-ai": "security/ai-analysis/index.html",
        };
        var tmMap = {
          "team": "team/index.html",
          "tm-teams": "team/teams/index.html",
          "tm-create": "team/create/index.html",
          "tm-details": "team/details/index.html",
          "tm-invitations": "team/invitations/index.html",
          "tm-members": "team/members/index.html",
          "tm-member-details": "team/member-details/index.html",
          "tm-roles": "team/roles/index.html",
          "tm-permissions": "team/permissions/index.html",
          "tm-workspaces": "team/workspaces/index.html",
          "tm-activity": "team/activity/index.html",
          "tm-audit-logs": "team/audit-logs/index.html",
          "tm-notifications": "team/notifications/index.html",
          "tm-announcements": "team/announcements/index.html",
          "tm-comments": "team/comments/index.html",
          "tm-sso": "team/sso/index.html",
          "tm-billing": "team/billing/index.html",
          "tm-analytics": "team/analytics/index.html",
          "tm-settings": "team/settings/index.html",
        };
        var wsMap = {
          "websocket": "websocket/index.html",
          "ws-connections": "websocket/connection-manager/index.html",
          "ws-details": "websocket/connection-details/index.html",
          "ws-console": "websocket/live-console/index.html",
          "ws-history": "websocket/message-history/index.html",
          "ws-payload": "websocket/payload-builder/index.html",
          "ws-schema": "websocket/schema-validator/index.html",
          "ws-auth": "websocket/auth-manager/index.html",
          "ws-tests": "websocket/test-scenarios/index.html",
          "ws-test-results": "websocket/test-results/index.html",
          "ws-metrics": "websocket/metrics/index.html",
          "ws-analytics": "websocket/analytics/index.html",
          "ws-saved": "websocket/saved-requests/index.html",
          "ws-imports": "websocket/imports/index.html",
          "ws-exports": "websocket/exports/index.html",
          "ws-ai": "websocket/ai-analysis/index.html",
        };
        var gqlMap = {
          "gql-workspace": "graphql/workspace/index.html",
          "gql-query-builder": "graphql/query-builder/index.html",
          "gql-mutation-builder": "graphql/mutation-builder/index.html",
          "gql-variables": "graphql/variables-editor/index.html",
          "gql-schema": "graphql/schema-explorer/index.html",
          "gql-type-viewer": "graphql/type-viewer/index.html",
          "gql-introspection": "graphql/introspection/index.html",
          "gql-auth": "graphql/auth-manager/index.html",
          "gql-query-history": "graphql/query-history/index.html",
          "gql-mutation-history": "graphql/mutation-history/index.html",
          "gql-docs": "graphql/documentation/index.html",
          "gql-test-runner": "graphql/test-runner/index.html",
          "gql-test-results": "graphql/test-results/index.html",
          "gql-analytics": "graphql/analytics/index.html",
          "gql-performance": "graphql/performance/index.html",
          "gql-errors": "graphql/error-analysis/index.html",
          "gql-ai": "graphql/ai-optimization/index.html",
        };
        var mockMap = {
          "mockserver": "mock-server/index.html",
          "ms-create": "mock-server/create-server/index.html",
          "ms-details": "mock-server/server-details/index.html",
          "ms-routes": "mock-server/routes/index.html",
          "ms-route-editor": "mock-server/route-editor/index.html",
          "ms-response-builder": "mock-server/response-builder/index.html",
          "ms-rules": "mock-server/rules-engine/index.html",
          "ms-delay": "mock-server/delay-simulator/index.html",
          "ms-errors": "mock-server/error-simulator/index.html",
          "ms-auth": "mock-server/authentication/index.html",
          "ms-logs": "mock-server/logs/index.html",
          "ms-analytics": "mock-server/analytics/index.html",
          "ms-import-openapi": "mock-server/import-openapi/index.html",
          "ms-import-postman": "mock-server/import-postman/index.html",
          "ms-exports": "mock-server/exports/index.html",
          "ms-sharing": "mock-server/sharing/index.html",
        };
        var intMap = {
          "integrations": "integrations/index.html",
          "int-create": "integrations/create/index.html",
          "int-details": "integrations/details/index.html",
          "int-test": "integrations/test/index.html",
          "int-oauth": "integrations/oauth/index.html",
          "int-webhooks": "integrations/webhooks/index.html",
          "int-logs": "integrations/logs/index.html",
          "int-health": "integrations/health/index.html",
          "int-credentials": "integrations/credentials/index.html",
          "int-permissions": "integrations/permissions/index.html",
          "int-audit": "integrations/audit-logs/index.html",
          "int-templates": "integrations/templates/index.html",
          "int-marketplace": "integrations/marketplace/index.html",
        };
        var utilsMap = {
          "request-builder": "api-utils/request-builder",
          "request-history": "api-utils/request-history",
          "response-viewer": "api-utils/response-viewer",
          "response-timing": "api-utils/response-timing",
          "response-analysis": "api-utils/response-analysis",
          "auth-manager": "api-utils/auth-manager",
          "headers-manager": "api-utils/headers-manager",
          "cookies-manager": "api-utils/cookies-manager",
          "query-params": "api-utils/query-params",
          "path-params": "api-utils/path-params",
          "multipart-upload": "api-utils/multipart-upload",
          templates: "api-utils/templates",
          "code-generator": "api-utils/code-generator",
          "graphql-dashboard": "api-utils/graphql",
          "graphql-query-builder": "api-utils/graphql/query-builder",
          "graphql-mutation-builder": "api-utils/graphql/mutation-builder",
          "graphql-variables": "api-utils/graphql/variables-editor",
          "graphql-schema": "api-utils/graphql/schema-explorer",
          "graphql-introspection": "api-utils/graphql/introspection",
          "graphql-auth": "api-utils/graphql/graphql-auth",
          "graphql-history": "api-utils/graphql/graphql-history",
          "graphql-docs": "api-utils/graphql/graphql-docs",
          "graphql-collections": "api-utils/graphql/graphql-collections",
        };
        if (navMap[nav]) {
          UI.navigateTo(navMap[nav]);
          return;
        }
        if (envMap[nav]) {
          UI.navigateTo(envMap[nav]);
          return;
        }
        if (intMap[nav]) {
          UI.navigateTo(intMap[nav]);
          return;
        }
        if (loadMap[nav]) {
          UI.navigateTo(loadMap[nav]);
          return;
        }
        if (mockMap[nav]) {
          UI.navigateTo(mockMap[nav]);
          return;
        }
        if (restMap[nav]) {
          UI.navigateTo(restMap[nav]);
          return;
        }
        if (monMap[nav]) {
          UI.navigateTo(monMap[nav]);
          return;
        }
        if (secMap[nav]) {
          UI.navigateTo(secMap[nav]);
          return;
        }
        if (tmMap[nav]) {
          UI.navigateTo(tmMap[nav]);
          return;
        }
        if (wsMap[nav]) {
          UI.navigateTo(wsMap[nav]);
          return;
        }
        if (gqlMap[nav]) {
          UI.navigateTo(gqlMap[nav]);
          return;
        }
        if (utilsMap[nav]) {
          UI.navigateTo(utilsMap[nav] + "/index.html");
          return;
        }
        if (
          ["graphql", "collections"].includes(nav)
        ) {
          UI.navigateTo(nav + "/index.html");
          return;
        }
        if (
          ["grpc"].includes(nav)
        ) {
          UI.navigateTo("error-pages/coming-soon/index.html");
          return;
        }
        if (nav === "ai") {
          UI.navigateTo("ai-features/index.html");
          return;
        }
        if (nav === "status") {
          var baseUrl = window.API.getBaseUrl();
          alert(
            "ApiForge Status\nAPI Base URL: " +
              baseUrl +
              "\nStatus: Connected",
          );
          return;
        }
      });
    });
    UI.initNavBarLinks();
    UI.populateActiveNav();
    UI.initRefreshButtons();
  };

  UI.initNavBarLinks = function () {
    document.querySelectorAll("[data-navbar]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        var target = el.dataset.navbar;
        var navbarMap = {
          home: "index.html",
          collections: "collections/index.html",
          environments: "environments/index.html",
          authlogs: "authentication/index.html",
          requests: "index.html",
        };
        if (navbarMap[target]) UI.navigateTo(navbarMap[target]);
      });
    });
  };

  UI.populateActiveNav = function () {
    var aside =
      document.getElementById("app-sidebar") ||
      document.querySelector("aside");
    if (!aside) return;
    var links = aside.querySelectorAll(".sidebar-link");
    var path = window.location.pathname.toLowerCase();
    links.forEach(function (link) {
      link.classList.remove(
        "text-primary",
        "font-semibold",
        "border-l-2",
        "border-primary",
        "bg-surface-container",
      );
      link.classList.add(
        "border-l-2",
        "border-transparent",
        "text-on-surface-variant",
      );
    });
    var activeMap = {
      authentication: ["authentication/index"],
      login: ["login/login"],
      register: ["register/register"],
      otp: ["otp/send-otp", "otp/verify-otp", "otp/resend-otp"],
      "2fa": ["2fa/"],
      oauth: ["oauth/"],
      jwt: ["jwt/"],
      rest: ["rest/index"],
      "rest-builder": ["rest/request-builder"],
      "rest-history": ["rest/request-history"],
      "rest-details": ["rest/request-details"],
      "rest-response-viewer": ["rest/response-viewer"],
      "rest-response-analysis": ["rest/response-analysis"],
      "rest-pretty-json": ["rest/pretty-json"],
      "rest-codegen": ["rest/code-generator"],
      "rest-validation": ["rest/request-validation"],
      "rest-templates": ["rest/templates"],
      "rest-imports": ["rest/imports"],
      "rest-exports": ["rest/exports"],
      "rest-versions": ["rest/version-history"],
      "rest-favorites": ["rest/favorites"],
      "rest-tags": ["rest/tags"],
      "rest-ai": ["rest/ai-optimization"],
      monitoring: ["monitoring/index"],
      "mon-create": ["monitoring/create-monitor"],
      "mon-details": ["monitoring/monitor-details"],
      "mon-history": ["monitoring/monitor-history"],
      "mon-uptime": ["monitoring/uptime-report"],
      "mon-downtime": ["monitoring/downtime-report"],
      "mon-latency": ["monitoring/latency-report"],
      "mon-sla": ["monitoring/sla-report"],
      "mon-alerts": ["monitoring/alert-manager"],
      "mon-incidents": ["monitoring/incidents"],
      "mon-status-pages": ["monitoring/status-pages"],
      "mon-notifications": ["monitoring/notifications"],
      "mon-export": ["monitoring/export-report"],
      "mon-ai": ["monitoring/ai-analysis"],
      graphql: ["graphql/index"],
      websocket: ["websocket/index"],
      grpc: ["grpc/index"],
      collections: [
        "collections/index",
        "collections/create",
        "collections/view",
        "collections/edit",
        "collections/delete",
        "collections/duplicate",
        "collections/folders",
        "collections/requests",
        "collections/move",
        "collections/runner",
        "collections/export",
        "collections/import",
        "collections/variables",
        "collections/share",
        "collections/permissions",
        "collections/history",
        "collections/favorites",
        "collections/audit-logs",
        "collections/settings",
        "collections/create/index",
        "collections/view/index",
        "collections/edit/index",
        "collections/delete/index",
        "collections/duplicate/index",
        "collections/folders/index",
        "collections/requests/index",
        "collections/move/index",
        "collections/runner/index",
        "collections/export/index",
        "collections/import/index",
        "collections/variables/index",
        "collections/share/index",
        "collections/permissions/index",
        "collections/history/index",
        "collections/favorites/index",
        "collections/audit-logs/index",
        "collections/settings/index",
      ],
      environments: ["environments/index"],
      "env-create": ["environments/create"],
      "env-details": ["environments/details"],
      "env-variables": ["environments/variables"],
      "env-secrets": ["environments/secrets"],
      "env-permissions": ["environments/permissions"],
      "env-history": ["environments/history"],
      "env-import": ["environments/import"],
      "env-export": ["environments/export"],
      "env-backup": ["environments/backup-restore"],
      "env-settings": ["environments/settings"],
      integrations: ["integrations/index"],
      "int-create": ["integrations/create"],
      "int-details": ["integrations/details"],
      "int-test": ["integrations/test"],
      "int-oauth": ["integrations/oauth"],
      "int-webhooks": ["integrations/webhooks"],
      "int-logs": ["integrations/logs"],
      "int-health": ["integrations/health"],
      "int-credentials": ["integrations/credentials"],
      "int-permissions": ["integrations/permissions"],
      "int-audit": ["integrations/audit-logs"],
      "int-templates": ["integrations/templates"],
      "int-marketplace": ["integrations/marketplace"],
      security: ["security/index"],
      "sec-scans": ["security/scans"],
      "sec-scan-details": ["security/scan-details"],
      "sec-jwt": ["security/jwt-tools"],
      "sec-oauth": ["security/oauth-review"],
      "sec-api-keys": ["security/api-key-validator"],
      "sec-cors": ["security/cors-audit"],
      "sec-tls": ["security/tls-audit"],
      "sec-secrets": ["security/secrets-manager"],
      "sec-audit-logs": ["security/audit-logs"],
      "sec-compliance": ["security/compliance"],
      "sec-threats": ["security/threat-detection"],
      "sec-recommendations": ["security/recommendations"],
      "sec-policies": ["security/policies"],
      "sec-ai": ["security/ai-analysis"],
      ai: [
        "ai-features/index",
        "ai-features/generate-request",
        "ai-features/generate-tests",
        "ai-features/explain-error",
        "ai-features/generate-openapi",
        "ai-features/convert-curl",
        "ai-features/generate-sdk",
        "ai-features/generate-mock",
        "ai-features/generate-body",
        "ai-features/generate-schema",
        "ai-features/security-review",
        "ai-features/performance-analysis",
        "ai-features/ai-chat",
        "ai-features/generate-request/index",
        "ai-features/generate-tests/index",
        "ai-features/explain-error/index",
        "ai-features/generate-openapi/index",
        "ai-features/convert-curl/index",
        "ai-features/generate-sdk/index",
        "ai-features/generate-mock/index",
        "ai-features/generate-body/index",
        "ai-features/generate-schema/index",
        "ai-features/security-review/index",
        "ai-features/performance-analysis/index",
        "ai-features/ai-chat/index",
      ],
      "request-builder": ["api-utils/request-builder"],
      "request-history": ["api-utils/request-history"],
      "response-viewer": ["api-utils/response-viewer"],
      "response-timing": ["api-utils/response-timing"],
      "response-analysis": ["api-utils/response-analysis"],
      "auth-manager": ["api-utils/auth-manager"],
      "headers-manager": ["api-utils/headers-manager"],
      "cookies-manager": ["api-utils/cookies-manager"],
      "query-params": ["api-utils/query-params"],
      "path-params": ["api-utils/path-params"],
      "multipart-upload": ["api-utils/multipart-upload"],
      templates: ["api-utils/templates"],
      "code-generator": ["api-utils/code-generator"],
      "graphql-dashboard": ["api-utils/graphql"],
      "graphql-query-builder": ["api-utils/graphql/query-builder"],
      "graphql-mutation-builder": ["api-utils/graphql/mutation-builder"],
      "graphql-variables": ["api-utils/graphql/variables-editor"],
      "graphql-schema": ["api-utils/graphql/schema-explorer"],
      "graphql-introspection": ["api-utils/graphql/introspection"],
      "graphql-auth": ["api-utils/graphql/graphql-auth"],
      "graphql-history": ["api-utils/graphql/graphql-history"],
      "graphql-docs": ["api-utils/graphql/graphql-docs"],
      "graphql-collections": ["api-utils/graphql/graphql-collections"],
      loadtesting: ["load-testing/index"],
      "lt-create": ["load-testing/create-test"],
      "lt-details": ["load-testing/test-details"],
      "lt-monitor": ["load-testing/live-monitor"],
      "lt-latency": ["load-testing/latency-analysis"],
      "lt-throughput": ["load-testing/throughput-analysis"],
      "lt-errors": ["load-testing/error-analysis"],
      "lt-vusers": ["load-testing/virtual-users"],
      "lt-scenarios": ["load-testing/scenarios"],
      "lt-schedules": ["load-testing/schedules"],
      "lt-history": ["load-testing/history"],
      "lt-exports": ["load-testing/exports"],
      "lt-ai": ["load-testing/ai-insights"],
      mockserver: ["mock-server/index"],
      "ms-create": ["mock-server/create-server"],
      "ms-details": ["mock-server/server-details"],
      "ms-routes": ["mock-server/routes"],
      "ms-route-editor": ["mock-server/route-editor"],
      "ms-response-builder": ["mock-server/response-builder"],
      "ms-rules": ["mock-server/rules-engine"],
      "ms-delay": ["mock-server/delay-simulator"],
      "ms-errors": ["mock-server/error-simulator"],
      "ms-auth": ["mock-server/authentication"],
      "ms-logs": ["mock-server/logs"],
      "ms-analytics": ["mock-server/analytics"],
      "ms-import-openapi": ["mock-server/import-openapi"],
      "ms-import-postman": ["mock-server/import-postman"],
      "ms-exports": ["mock-server/exports"],
      "ms-sharing": ["mock-server/sharing"],
      websocket: ["websocket/index"],
      "ws-connections": ["websocket/connection-manager"],
      "ws-details": ["websocket/connection-details"],
      "ws-console": ["websocket/live-console"],
      "ws-history": ["websocket/message-history"],
      "ws-payload": ["websocket/payload-builder"],
      "ws-schema": ["websocket/schema-validator"],
      "ws-auth": ["websocket/auth-manager"],
      "ws-tests": ["websocket/test-scenarios"],
      "ws-test-results": ["websocket/test-results"],
      "ws-metrics": ["websocket/metrics"],
      "ws-analytics": ["websocket/analytics"],
      "ws-saved": ["websocket/saved-requests"],
      "ws-imports": ["websocket/imports"],
      "ws-exports": ["websocket/exports"],
      "ws-ai": ["websocket/ai-analysis"],
      "gql-workspace": ["graphql/workspace"],
      "gql-query-builder": ["graphql/query-builder"],
      "gql-mutation-builder": ["graphql/mutation-builder"],
      "gql-variables": ["graphql/variables-editor"],
      "gql-schema": ["graphql/schema-explorer"],
      "gql-type-viewer": ["graphql/type-viewer"],
      "gql-introspection": ["graphql/introspection"],
      "gql-auth": ["graphql/auth-manager"],
      "gql-query-history": ["graphql/query-history"],
      "gql-mutation-history": ["graphql/mutation-history"],
      "gql-docs": ["graphql/documentation"],
      "gql-test-runner": ["graphql/test-runner"],
      "gql-test-results": ["graphql/test-results"],
      "gql-analytics": ["graphql/analytics"],
      "gql-performance": ["graphql/performance"],
      "gql-errors": ["graphql/error-analysis"],
      "gql-ai": ["graphql/ai-optimization"],
      team: ["team/index"],
      "tm-teams": ["team/teams"],
      "tm-create": ["team/create"],
      "tm-details": ["team/details"],
      "tm-invitations": ["team/invitations"],
      "tm-members": ["team/members"],
      "tm-member-details": ["team/member-details"],
      "tm-roles": ["team/roles"],
      "tm-permissions": ["team/permissions"],
      "tm-workspaces": ["team/workspaces"],
      "tm-activity": ["team/activity"],
      "tm-audit-logs": ["team/audit-logs"],
      "tm-notifications": ["team/notifications"],
      "tm-announcements": ["team/announcements"],
      "tm-comments": ["team/comments"],
      "tm-sso": ["team/sso"],
      "tm-billing": ["team/billing"],
      "tm-analytics": ["team/analytics"],
      "tm-settings": ["team/settings"],
      docs: ["docs/index"],
    };
    links.forEach(function (link) {
      var nav = link.dataset.nav;
      var patterns = activeMap[nav];
      if (
        patterns &&
        patterns.some(function (p) {
          return path.includes(p);
        })
      ) {
        link.classList.remove(
          "border-transparent",
          "text-on-surface-variant",
        );
        link.classList.add(
          "text-primary",
          "font-semibold",
          "border-l-2",
          "border-primary",
          "bg-surface-container",
        );
      }
    });
  };

  window.UI = UI;
})();
