import { afterEach, describe, expect, it, vi } from "vitest";
import { site } from "../src/data/site";
import { addresses, finished, open } from "./open";

const DATA = "../src/data/site";

/** Opens an address as if src/data/site.ts said something else. */
async function openWith(changes: Partial<typeof site>, address: string) {
  vi.doMock(DATA, async (original) => ({
    ...(await original<typeof import("../src/data/site")>()),
    site: { ...site, ...changes },
  }));
  await open(address, { built: false });
}
afterEach(() => vi.doUnmock(DATA));

it("offers no download anywhere once downloads are closed", async () => {
  for (const address of addresses) {
    await openWith({ downloadsOpen: false }, address);
    expect(document.querySelector('[href="/download"], [href*="play.google.com"]')).toBeNull();
    expect(document.head.innerHTML).not.toContain("downloadUrl");
    const buttons = [...document.querySelectorAll(".btn-soon")].map((b) => b.textContent);
    expect(buttons).toEqual(address === "/" ? ["Coming soon", "Coming soon"] : []);
  }
});

it.each([
  [["KwaZulu-Natal"], "KwaZulu-Natal"],
  [["KwaZulu-Natal", "Cape Town"], "KwaZulu-Natal & Cape Town"],
  [["KwaZulu-Natal", "Cape Town", "Pretoria"], "KwaZulu-Natal, Cape Town & Pretoria"],
  [[], "selected South African cities"],
])("names the areas that are live: %j", async (live, words) => {
  const cities = site.cities.map((city) => ({ ...city, live: live.includes(city.name) }));
  await openWith({ cities }, "/");
  expect(document.querySelector(".eyebrow")!.textContent).toBe(`For e-hailing drivers · ${words}`);
  expect(document.querySelector(".coverage p")!.textContent).toContain(`Live in ${words}:`);
  const chips = [...document.querySelectorAll(".city-chip")].map((chip) => chip.textContent);
  expect(chips).toEqual(cities.map(({ name, live }) => `${name}${live ? "Live" : "Soon"}`));
});

// Clauses are numbered by hand, in the heading and wherever another page or clause names one.
describe("the legal pages", () => {
  const headings = (address: string) => [...finished(address).querySelectorAll("h2[id]")];

  it.each(["/privacy", "/terms"])("%s numbers its clauses as its contents list does", (address) => {
    const listed = [...finished(address).querySelectorAll(".legal__toc a")];
    expect(listed.length).toBeGreaterThan(10);
    expect(headings(address).map((h) => `#${h.id}`)).toEqual(
      listed.map((link) => link.getAttribute("href")),
    );
    expect(headings(address).map((h) => parseInt(h.textContent))).toEqual(
      listed.map((_, i) => i + 1),
    );
  });

  it("name each other's clauses by the right number", () => {
    const clause = (address: string, id: string) =>
      headings(address).findIndex((h) => h.id === id) + 1;
    const named = (address: string) =>
      [...finished(address).body.textContent.matchAll(/section (\d+)\b(?! of POPIA)/g)].map((m) =>
        Number(m[1]),
      );
    const [ads, analytics, plus] = ["ads", "analytics", "plus"].map((id) => clause("/privacy", id));
    expect(named("/privacy")).toEqual([ads, analytics, ads, plus]);
    expect(named("/plus")).toEqual([clause("/terms", "membership")]);
    expect(named("/terms")).toEqual([]);
  });
});
