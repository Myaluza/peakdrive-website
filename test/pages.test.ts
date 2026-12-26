import { describe, expect, it, vi } from "vitest";
import { addresses, finished, open } from "./open";

const pageHtml = (page: Document) => page.getElementById("root")!.innerHTML;

describe.each([
  ["on the day it was built", 0],
  ["a year later", 1],
])("%s", (_when, years) => {
  it.each(addresses)("the site's code takes over %s without changing it", async (address) => {
    const day = new Date();
    vi.setSystemTime(day.setFullYear(day.getFullYear() + years));
    await open(address);
    expect(pageHtml(document)).toBe(pageHtml(finished(address)));
  });
});

it("gives every page a title, a description and an address of its own", () => {
  const pages = addresses
    .filter((a) => a !== "/no-such-page")
    .map((a) => [a, finished(a)] as const);
  const all = (what: (page: Document) => string | null | undefined) =>
    pages.map(([, page]) => what(page));
  expect(new Set(all((p) => p.title)).size).toBe(pages.length);
  // The not-found page has the home page's description.
  const descriptions = all((p) => p.querySelector<HTMLMetaElement>("[name=description]")?.content);
  expect(new Set(descriptions).size).toBe(pages.length - 1);
  expect(all((p) => p.querySelector("[rel=canonical]")?.getAttribute("href"))).toEqual(
    pages.map(([address]) => `https://phandadrive.co.za${address === "/" ? "" : address}`),
  );
});
