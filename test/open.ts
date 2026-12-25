import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { runInThisContext } from "node:vm";
import { fireEvent, waitFor } from "@testing-library/dom";
import { vi } from "vitest";
import { routes } from "../src/routes";

/** Every address of the site, and one it doesn't have. */
export const addresses = (routes[0].children ?? []).map(({ index, path }) =>
  index ? "/" : path === "*" ? "/no-such-page" : `/${path}`,
);

/** Where the site has taken the visitor: "#features", or how far down the page. */
export const scrolls: (string | number)[] = [];

/** Everything the browser's console would have shown as an error. */
export const errors: string[] = [];

const newest = (path: string): number =>
  statSync(path).isDirectory()
    ? Math.max(...readdirSync(path).map((name) => newest(`${path}/${name}`)))
    : statSync(path).mtimeMs;

/** The page as it was built (`npm run build`), which is what the server sends for an address. */
export function finished(address: string): Document {
  const name = new URL(address, "https://phandadrive.co.za").pathname.slice(1) || "index";
  const file = existsSync(`dist/${name}.html`) ? `dist/${name}.html` : "dist/404.html";
  if (!existsSync(file) || newest(file) < Math.max(newest("src"), newest("index.html"))) {
    throw new Error("The built site is missing or older than the code. Run `npm run build` first.");
  }
  return new DOMParser().parseFromString(readFileSync(file, "utf8"), "text/html");
}

/**
 * Opens an address the way a visitor's browser does: the finished page first, then the site's
 * code (src/main.tsx) takes it over. Resolves once it has. With `built: false` the code draws the
 * page itself, for tests that change what it draws.
 */
export async function open(address: string, { built = true } = {}): Promise<void> {
  window.__VITE_REACT_SSG_CONTEXT__?.router?.dispose();
  vi.resetModules();
  Reflect.deleteProperty(window, "dataLayer");
  Reflect.deleteProperty(window, "gtag");
  scrolls.length = 0;
  window.history.replaceState(null, "", address);
  window.history.scrollRestoration = "auto";

  const page = finished(address);
  document.head.replaceChildren(...page.head.childNodes);
  document.body.replaceChildren(...page.body.childNodes);
  if (built) {
    for (const script of document.querySelectorAll('script[src^="/assets/inline-"]')) {
      runInThisContext(readFileSync(`dist${script.getAttribute("src")}`, "utf8"));
    }
  } else {
    document.body.innerHTML = '<div id="root"></div>';
  }

  await import("../src/main");
  // The router looks after scrolling from the moment the page is alive.
  await waitFor(() => {
    if (window.history.scrollRestoration !== "manual") throw new Error("The page isn't alive.");
  });
}

/** Taps a link or button by its text or label, inside `within` if there are more of them. */
export async function tap(name: string, within = "body"): Promise<void> {
  const named = [...document.querySelectorAll<HTMLElement>(`${within} :is(a, button)`)].filter(
    (e) => (e.getAttribute("aria-label") ?? e.textContent).trim() === name,
  );
  if (named.length !== 1) throw new Error(`${named.length} links or buttons "${name}"`);
  fireEvent.click(named[0]);
  await new Promise((resolve) => setTimeout(resolve));
}
