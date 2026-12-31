(function () {
  var s = document.currentScript;
  if (!s) {
    var all = document.getElementsByTagName("script");
    s = all[all.length - 1];
  }
  var endpoint = (s && s.getAttribute("data-endpoint")) || "";
  if (!endpoint) return;
  var params = new URLSearchParams(location.search);
  var payload = {
    path: location.pathname,
    content: params.get("utm_content") || params.get("content") || "",
    utmSource: params.get("utm_source") || "",
    ref: document.referrer || ""
  };
  try {
    fetch(endpoint.replace(/\/$/, "") + "/api/track", {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify(payload),
      keepalive: true,
      mode: "cors"
    });
  } catch (e) {}
})();
