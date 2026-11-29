/** Bound public catalogue reads so a slow or interrupted response can be retried without reloading the page. */
export async function readPublicJson<T>(url: string): Promise<T> {
  const signal = AbortSignal.timeout(12_000);
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(String(response.status));
  return response.json() as Promise<T>;
}

/** Share validated public reads between mounted pages and keep a short in-memory window for back navigation. */
export function publicResource<T>(freshFor = 30_000) {
  const saved = new Map<string, { data: T; at: number }>();
  const pending = new Map<string, Promise<T>>();
  return {
    peek(key: string, allowStale = false) {
      const entry = saved.get(key);
      return entry && (allowStale || Date.now() - entry.at < freshFor) ? entry.data : undefined;
    },
    read(key: string, fetchData: () => Promise<T>, retry = false): Promise<T> {
      const inflight = pending.get(key);
      if (inflight) return inflight;
      const cached = saved.get(key);
      if (!retry && cached && Date.now() - cached.at < freshFor) return Promise.resolve(cached.data);
      const request = fetchData().then(data => {
        saved.set(key, { data, at: Date.now() });
        return data;
      }).finally(() => pending.delete(key));
      pending.set(key, request);
      return request;
    },
  };
}
