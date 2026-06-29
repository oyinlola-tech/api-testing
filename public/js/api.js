window.API = (function () {
  var BASE_URL =
    window.API_CONFIG && window.API_CONFIG.baseUrl
      ? window.API_CONFIG.baseUrl
      : "http://localhost:8000/api";

  function getTokens() {
    try {
      return {
        access: localStorage.getItem("auth_access_token"),
        refresh: localStorage.getItem("auth_refresh_token"),
      };
    } catch (e) {
      return { access: null, refresh: null };
    }
  }

  function setTokens(access, refresh) {
    try {
      if (access) localStorage.setItem("auth_access_token", access);
      if (refresh) localStorage.setItem("auth_refresh_token", refresh);
    } catch (e) {}
  }

  function clearTokens() {
    try {
      localStorage.removeItem("auth_access_token");
      localStorage.removeItem("auth_refresh_token");
      localStorage.removeItem("auth_user");
    } catch (e) {}
  }

  function getAuthHeaders() {
    var tokens = getTokens();
    var headers = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };
    if (tokens.access) {
      headers["Authorization"] = "Bearer " + tokens.access;
    }
    return headers;
  }

  function parseErrorResponse(body, status) {
    var message = "An unexpected error occurred.";
    if (body && body.message) {
      message = body.message;
    } else if (body && body.detail) {
      message = body.detail;
    } else if (body && body.error) {
      message = body.error;
    } else if (typeof body === "string") {
      message = body;
    }
    var errors = null;
    if (body && body.errors) {
      errors = body.errors;
    }
    return {
      message: message,
      errors: errors,
      status: status,
      body: body,
    };
  }

  async function request(endpoint, data, options) {
    options = options || {};
    var url = BASE_URL + "/" + endpoint;
    var method = options.method || "POST";
    var headers = options.headers || getAuthHeaders();
    var startTime = performance.now();
    var responseTime = 0;

    var fetchOptions = {
      method: method,
      headers: headers,
    };

    if (data && method !== "GET") {
      fetchOptions.body = JSON.stringify(data);
    }

    var response, responseBody, statusCode, responseHeaders;
    try {
      response = await fetch(url, fetchOptions);
      responseTime = Math.round(performance.now() - startTime);
      statusCode = response.status;

      responseHeaders = {};
      response.headers.forEach(function (value, key) {
        responseHeaders[key] = value;
      });

      var contentType = response.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        responseBody = await response.json();
      } else {
        responseBody = await response.text();
      }
    } catch (err) {
      responseTime = Math.round(performance.now() - startTime);
      return {
        success: false,
        status: 0,
        statusText: "Network Error",
        message: err.message || "Unable to reach the server. Please check your connection.",
        responseTime: responseTime,
        responseHeaders: {},
        responseBody: null,
        requestData: data,
        endpoint: endpoint,
        method: method,
      };
    }

    var result = {
      success: statusCode >= 200 && statusCode < 300,
      status: statusCode,
      statusText: response.statusText,
      responseTime: responseTime,
      responseHeaders: responseHeaders,
      responseBody: responseBody,
      requestData: data,
      endpoint: endpoint,
      method: method,
    };

    if (result.success) {
      if (responseBody && responseBody.access_token) {
        setTokens(
          responseBody.access_token,
          responseBody.refresh_token || null
        );
      }
      if (responseBody && responseBody.user) {
        try {
          localStorage.setItem("auth_user", JSON.stringify(responseBody.user));
        } catch (e) {}
      }
      result.data = responseBody;
      return result;
    }

    var errorInfo = parseErrorResponse(responseBody, statusCode);
    result.message = errorInfo.message;
    result.errors = errorInfo.errors;

    if (statusCode === 401 && endpoint !== "login" && endpoint !== "refreshToken") {
      var refreshed = await attemptTokenRefresh();
      if (refreshed) {
        options.headers = getAuthHeaders();
        return request(endpoint, data, options);
      }
    }

    return result;
  }

  async function attemptTokenRefresh() {
    var tokens = getTokens();
    if (!tokens.refresh) return false;
    try {
      var url = BASE_URL + "/refreshToken";
      var response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh_token: tokens.refresh }),
      });
      if (response.ok) {
        var body = await response.json();
        if (body.access_token) {
          setTokens(body.access_token, body.refresh_token || tokens.refresh);
          return true;
        }
      }
      clearTokens();
      return false;
    } catch (e) {
      return false;
    }
  }

  async function register(data) {
    return request("register", data);
  }

  async function login(data) {
    return request("login", data);
  }

  async function logout() {
    var result = await request("logout", {});
    clearTokens();
    return result;
  }

  async function forgotPassword(data) {
    return request("forgotPassword", data);
  }

  async function resetPassword(data) {
    return request("resetPassword", data);
  }

  async function resendOtp(data) {
    return request("resendOtp", data);
  }

  async function verifyOtp(data) {
    return request("verifyOtp", data);
  }

  async function changePassword(data) {
    return request("changePassword", data);
  }

  async function refreshToken() {
    return request("refreshToken", {});
  }

  async function getCurrentUser() {
    return request("getCurrentUser", {});
  }

  async function getOAuthUrl(data) {
    return request("getOAuthUrl", data);
  }

  async function exchangeOAuthCode(data) {
    return request("exchangeOAuthCode", data);
  }

  async function socialLogin(data) {
    return request("socialLogin", data);
  }

  async function socialRegister(data) {
    return request("socialRegister", data);
  }

  async function get2FASecret() {
    return request("get2FASecret", {});
  }

  async function enable2FA(data) {
    return request("enable2FA", data);
  }

  async function verify2FA(data) {
    return request("verify2FA", data);
  }

  async function disable2FA(data) {
    return request("disable2FA", data);
  }

  async function verify2FALogin(data) {
    return request("verify2FALogin", data);
  }

  async function changeEmail(data) {
    return request("changeEmail", data);
  }

  async function verifyEmail(data) {
    return request("verifyEmail", data);
  }

  return {
    register: register,
    login: login,
    logout: logout,
    forgotPassword: forgotPassword,
    resetPassword: resetPassword,
    resendOtp: resendOtp,
    verifyOtp: verifyOtp,
    changePassword: changePassword,
    refreshToken: refreshToken,
    getCurrentUser: getCurrentUser,
    getOAuthUrl: getOAuthUrl,
    exchangeOAuthCode: exchangeOAuthCode,
    socialLogin: socialLogin,
    socialRegister: socialRegister,
    get2FASecret: get2FASecret,
    enable2FA: enable2FA,
    verify2FA: verify2FA,
    disable2FA: disable2FA,
    verify2FALogin: verify2FALogin,
    changeEmail: changeEmail,
    verifyEmail: verifyEmail,
    request: request,
    getTokens: getTokens,
    setTokens: setTokens,
    clearTokens: clearTokens,
    getBaseUrl: function () {
      return BASE_URL;
    },
  };
})();
