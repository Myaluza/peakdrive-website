import { trackEvent } from "./analytics";

/**
 * Click handler for every link to `site.downloadPath`, which redirects to the
 * Play listing: counts the click, then lets the link do the rest.
 */
export function useDownloadClick(location: string) {
  return () => trackEvent("click_get_app", { location });
}
