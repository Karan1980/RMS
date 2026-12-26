const isFormData = (value) => value instanceof FormData;

const buildUrl = (url, params) => {
  if (!params) return url;

  const query = new URLSearchParams(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== null)
  );

  return query.size ? `${url}${url.includes("?") ? "&" : "?"}${query}` : url;
};

const request = async (method, url, { data, headers, params } = {}) => {
  const requestHeaders = {
    ...(data && !isFormData(data) ? { "Content-Type": "application/json" } : {}),
    ...headers,
  };

  if (isFormData(data)) {
    Object.keys(requestHeaders).forEach((key) => {
      if (key.toLowerCase() === "content-type") delete requestHeaders[key];
    });
  }

  const response = await fetch(buildUrl(url, params), {
    method,
    headers: requestHeaders,
    body: data === undefined ? undefined : isFormData(data) ? data : JSON.stringify(data),
  });

  const contentType = response.headers.get("content-type") ?? "";
  const body = response.status === 204
    ? null
    : contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const error = new Error(body?.message || "The request could not be completed.");
    error.status = response.status;
    error.response = { data: body, status: response.status };
    throw error;
  }

  return { data: body };
};

export const apiClient = {
  get: (url, config) => request("GET", url, config),
  post: (url, data, config = {}) => request("POST", url, { ...config, data }),
  put: (url, data, config = {}) => request("PUT", url, { ...config, data }),
  delete: (url, config) => request("DELETE", url, config),
};
