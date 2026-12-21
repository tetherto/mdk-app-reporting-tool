import { createQueryGate } from "@tetherto/mdk-react-adapter";
import { ErrorCard, Loader } from "@tetherto/mdk-react-devkit";
import type { ComponentType, ReactNode } from "react";

import type { SiteInfo } from "../../api/contract";
import { SiteSetupNotice } from "./site-setup-notice";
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

/**
 * The second half of the gate: the app runs without a site config, so a page
 * can load and still have no site to report on. It gets the setup notice
 * instead, which is why `useSiteInfo` below only ever sees a configured site.
 */
const Configured = ({ children }: { children: ReactNode }): ReactNode => {
  const response = site.useGated();
  if (response.configured) return children;
  return (
    <div className="reporting-center">
      <SiteSetupNotice problem={response.problem} />
    </div>
  );
};

/** Renders its children once the site is known and configured. */
export const SiteGate = ({ children }: { children: ReactNode }) => (
  <site.Gate>
    <Configured>{children}</Configured>
  </site.Gate>
);

/** The site, inside a SiteGate. */
export const useSiteInfo = (): SiteInfo => {
  const response = site.useGated();
  // Unreachable from a page: Configured renders the setup notice in its place.
  if (!response.configured) throw new Error("useSiteInfo needs a configured site");
  return response;
};

/** A page that reads the site first. */
export const withSite = <P extends object>(Page: ComponentType<P>): ComponentType<P> => {
  const WithSite = (props: P): ReactNode => (
    <SiteGate>
      <Page {...props} />
    </SiteGate>
  );
  WithSite.displayName = `WithSite(${Page.displayName ?? Page.name})`;
  return WithSite;
};
