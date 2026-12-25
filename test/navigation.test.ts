import { waitFor } from "@testing-library/dom";
import { expect, it } from "vitest";
import { finished, open, scrolls, tap } from "./open";

const heading = () => document.querySelector("h1")!.textContent;
const scrolledTo = (...places: (string | number)[]) =>
  waitFor(() => expect(scrolls).toEqual(places));

it("opens a menu on small screens, and closes it once a link is chosen", async () => {
  await open("/plus");
  const links = document.getElementById("primary-nav")!;
  const button = document.querySelector(".nav-toggle")!;
  expect(button.getAttribute("aria-expanded")).toBe("false");

  await tap("Open menu");
  expect(button.getAttribute("aria-expanded")).toBe("true");
  expect(links.className).toContain("nav-links--open");

  await tap("Support", "#primary-nav");
  expect(button.getAttribute("aria-expanded")).toBe("false");
  expect(links.className).not.toContain("nav-links--open");
  await waitFor(() => expect(heading()).toBe("Support & FAQ"));

  await tap("Open menu");
  await tap("Close menu");
  expect(button.getAttribute("aria-expanded")).toBe("false");
});

it("opens another page at its top, with its own title", async () => {
  await open("/");
  await tap("Privacy Policy", "footer");
  await scrolledTo(0);
  expect(heading()).toBe("Privacy Policy");
  expect(document.title).toBe(finished("/privacy").title);
});

it("goes to a section on another page, and again when tapped again", async () => {
  await open("/support");
  await tap("Features", "header");
  await scrolledTo("#features");
  await tap("Features", "header");
  await scrolledTo("#features", "#features");
  await tap("How it works", "header");
  await scrolledTo("#features", "#features", "#how");
});

it("goes back to where the visitor was", async () => {
  await open("/");
  Object.defineProperty(window, "scrollY", { value: 2400, configurable: true });
  await tap("See all FAQs & contact support →");
  await scrolledTo(0);
  window.history.back();
  await scrolledTo(0, 2400);
});

// A visitor on a slow connection can be reading before the code arrives.
it("leaves the visitor where they are when its code takes over", async () => {
  await open("/privacy");
  expect(scrolls).toEqual([]);
});

// Sign-in pages and apps add endings like these to an address.
it.each(["#nowhere", "#error=access_denied&error_code=403", "#/", "#_=_", "#%", "#"])(
  "opens a page whose address ends in %s",
  async (ending) => {
    await open(`/support${ending}`);
    expect(heading()).toBe("Support & FAQ");
    await tap("Terms of Service", "footer");
    await waitFor(() => expect(heading()).toBe("Terms of Service"));
  },
);

it("says so when a page doesn't exist, and leads home", async () => {
  await open("/no-such-page");
  expect(heading()).toBe("This road doesn't exist");
  await tap("Back to home");
  await waitFor(() => expect(heading()).toBe("Know where the events are."));
});
