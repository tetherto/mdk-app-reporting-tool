import { createQueryGate } from "@tetherto/mdk-react-adapter";
import { ErrorCard, Loader } from "@tetherto/mdk-react-devkit";

import { useSite } from "./use-site";

/**
 * The site, loaded once before any page renders, on MDK's `createQueryGate`: a loader while
 * it loads, an error if the app doesn't answer. Cached across pages.
 */
const site = createQueryGate(useSite, {
  name: "Site",
  // Both states in the same centred block.
  loading: (
    <div className="reporting-center">
      <Loader />
    </div>
  ),
  error: (message) => (
    <div className="reporting-center">
      <ErrorCard title="The reporting app is not reachable" error={message} />
    </div>
  ),
});

/** Renders its children once the site is known. */
export const SiteGate = site.Gate;
/** The site, inside a SiteGate. */
export const useSiteInfo = site.useGated;
/** A page that reads the site first. */
export const withSite = site.withGate;
