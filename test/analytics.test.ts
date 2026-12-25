import { fireEvent, waitFor } from "@testing-library/dom";
import { expect, it, vi } from "vitest";
import { finished, open, tap } from "./open";

const switchedOn = () => vi.stubEnv("VITE_GA4_MEASUREMENT_ID", "G-MADEUP");
const googlesTag = () => document.querySelectorAll('script[src*="googletagmanager.com"]');
const commands = () => window.dataLayer.map((entry) => [...(entry as IArguments)]);
const events = (name: string) =>
  commands()
    .filter(([command, event]) => command === "event" && event === name)
    .map(([, , details]) => details as Record<string, string>);

/** Taps every download link. The pretend browser can't leave the page, so it stays. */
function tapDownloads() {
  const stay = (e: Event) => e.preventDefault();
  document.addEventListener("click", stay);
  document.querySelectorAll('a[href="/download"]').forEach((link) => fireEvent.click(link));
  document.removeEventListener("click", stay);
}

it("asks nothing of Google unless counting is switched on", async () => {
  await open("/");
  tapDownloads();
  await tap("Support", "header");
  expect(googlesTag()).toHaveLength(0);
  expect(window.dataLayer).toBeUndefined();
});

it("hands its commands over in the only form Google's tag reads", async () => {
  switchedOn();
  await open("/");
  expect(googlesTag()).toHaveLength(1);
  expect(googlesTag()[0].getAttribute("src")).toContain("?id=G-MADEUP");
  expect(new Set(window.dataLayer.map((entry) => String(entry)))).toEqual(
    new Set(["[object Arguments]"]),
  );
  expect(commands().slice(0, 2)).toEqual([
    ["js", expect.any(Date)],
    ["config", "G-MADEUP", { send_page_view: false }],
  ]);
});

it("counts each page once by its own title, and not the sections on it", async () => {
  switchedOn();
  // The page can be ready before the screen is next drawn.
  vi.spyOn(window, "requestAnimationFrame").mockReturnValue(0);
  const seen = (...pages: string[]) =>
    waitFor(() =>
      expect(events("page_view").map((view) => [view.page_path, view.page_title])).toEqual(
        pages.map((address) => [address, finished(address).title]),
      ),
    );
  await open("/support");
  await tap("Features", "header");
  await seen("/support", "/");
  await tap("How it works", "header");
  await waitFor(() => expect(window.location.hash).toBe("#how"));
  await tap("Phanda Plus", "footer");
  await seen("/support", "/", "/plus");
  expect(googlesTag()).toHaveLength(1);
});

it("counts every download link by where it is", async () => {
  switchedOn();
  await open("/");
  tapDownloads();
  expect(events("click_get_app").map((click) => click.location)).toEqual([
    "header",
    "hero",
    "organisers",
    "cta_band",
    "footer",
  ]);
});
