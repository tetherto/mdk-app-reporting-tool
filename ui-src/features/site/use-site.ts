import type { QueryView } from "@tetherto/mdk-react-adapter";
import { useMdkApp } from "@tetherto/mdk-react-adapter";

import type { SiteResponse } from "../../api/contract";
import { siteResponseSchema } from "../../api/contract";
import { API_ROUTES } from "../../api/routes";
import { useParsedQuery } from "../../lib/use-parsed-query";

/**
 * The site: names, timezone, units, miner types and which sources are wired —
 * or, while nobody has written a site config, why the app has none.
 */
export const useSite = (): QueryView<SiteResponse> => {
  const { apiUrl } = useMdkApp();
  return useParsedQuery(apiUrl(API_ROUTES.SITE), siteResponseSchema);
};
