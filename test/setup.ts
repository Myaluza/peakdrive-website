import { format } from "node:util";
import { configure } from "@testing-library/dom";
import { afterEach, expect, vi } from "vitest";
import { errors, scrolls } from "./open";

configure({
  // A busy computer can need more than the usual second.
  asyncUtilTimeout: 10_000,
  // Without the whole page printed after every message.
  getElementError: (message) => new Error(message ?? ""),
});

// The pretend browser has no layout, so it can't scroll. Note where it was asked to go.
window.scrollTo = (_x?: number | ScrollToOptions, y?: number) => void scrolls.push(y ?? 0);
Element.prototype.scrollIntoView = function () {
  scrolls.push(`#${this.id}`);
};

console.error = (...args: unknown[]) => errors.push(format(...args));

// React reports a page that differs from the built one, and any crash, as an error.
afterEach(() => {
  vi.useRealTimers();
  expect(errors.splice(0)).toEqual([]);
});
