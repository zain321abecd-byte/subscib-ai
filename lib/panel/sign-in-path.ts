export function panelSignInHref(next?: string, email?: string): string | null {
  if (typeof next !== "string" || !/^\/panel(?:[/?#]|$)/.test(next)) return null;

  const origin = "https://subscribai.com";
  const target = new URL(next, origin);
  if (target.origin !== origin || !/^\/panel(?:\/|$)/.test(target.pathname)) return null;

  const params = new URLSearchParams();
  if (target.pathname.replace(/\/$/, "") !== "/panel/login") {
    params.set("next", target.pathname + target.search + target.hash);
  }
  if (typeof email === "string" && email) params.set("email", email);
  return params.size ? `/panel/login?${params}` : "/panel/login";
}
