const API_URL = "/api";

let accessToken = null;
export const setAccessToken = (t) => {
  accessToken = t;
};

let refreshPromise = null;
export async function refresh() {
  refreshPromise ??= fetch(`${API_URL}/auth/refresh`, { method: "POST", credentials: "include" })
    .then((r) => {
      if (!r.ok) {
        setAccessToken(null);
        throw new Error("refresh failed");
      }
      return r.json();
    })
    .then(({ accessToken: t }) => {
      setAccessToken(t);
      return t;
    })
    .finally(() => {
      refreshPromise = null;
    });
  return refreshPromise;
}

export async function apiFetch(url, options = {}, retried = false) {
  if (!accessToken) {
    await refresh();
  }

  const res = await fetch(url, {
    ...options,
    credentials: "include",
    headers: { ...options.headers, Authorization: `Bearer ${accessToken}` },
  });
  if (res.status === 401 && !retried) {
    await refresh();
    const retry = apiFetch(url, options, true);
    return retry;
  }
  return res;
}

export async function getMeFromToken() {
  const response = await fetch(`${API_URL}/me`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}
