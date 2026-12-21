import { useMdkApp } from "@tetherto/mdk-react-adapter";
import { ErrorCard, Loader, SingleStatCard } from "@tetherto/mdk-react-devkit";
import { buildAppPagePath } from "@tetherto/mdk-ui-foundation";
import { Link } from "react-router";

import { SiteSetupNotice } from "../site/site-setup-notice";
import { useSite } from "../site/use-site";
import { useSiteFigures } from "./use-site-figures";

/** The card the app adds to the dashboard's Home: the site's last 24 hours, linking to the reports. */
export const SiteFiguresHomePanel = () => {
  const { name } = useMdkApp();
  // Home is not behind the site gate, so the card asks for itself: without a
  // site config the figures route answers 503, which is not an error to report.
  const siteView = useSite();
  const view = useSiteFigures();
  if (siteView.status === "ready" && !siteView.data.configured)
    return <SiteSetupNotice problem={siteView.data.problem} size="inline" />;
  if (view.status === "loading") return <Loader />;
  if (view.status === "error")
    return <ErrorCard title="Could not load the site's figures" error={view.message} />;
  return (
    <div className="reporting-home">
      <div className="reporting-tiles">
        <SingleStatCard variant="secondary" name="Hashrate, 24h avg" value={view.data.hashrate} />
        <SingleStatCard variant="secondary" name="Power, 24h avg" value={view.data.power} />
        <SingleStatCard
          variant="secondary"
          name="Efficiency, 24h avg"
          value={view.data.efficiency}
        />
      </div>
      {/* Home is the dashboard's page, not the app's: link by the installed name. */}
      <Link className="reporting-home__link" to={buildAppPagePath(name)}>
        Open the reports
      </Link>
    </div>
  );
};
