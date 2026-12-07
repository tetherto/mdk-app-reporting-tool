import type { QueryView } from "@tetherto/mdk-react-adapter";
import { useMappedView, useNow } from "@tetherto/mdk-react-adapter";
import type { Period } from "@tetherto/mdk-ui-foundation";
import { periodRange, presetGranularity } from "@tetherto/mdk-ui-foundation";
import { useMemo } from "react";

import type { RangeQuery } from "../../api/contract";
import { useOperations } from "../operations/use-operations";
import type { SiteFigures } from "./site-figures-shape";
import { toSiteFigures } from "./site-figures-shape";

const PERIOD: Period = { preset: "24h", granularity: presetGranularity("24h") };

/** The site's averages over the last 24 hours, to the minute: the window moves forward every minute. */
export const useSiteFigures = (): QueryView<SiteFigures> => {
  const now = useNow();
  const query = useMemo<RangeQuery>(
    // A rolling preset never reads the timezone (only custom days and YTD do), and this
    // panel sits on Home, outside the site gate that knows the site's.
    () => ({ ...periodRange(PERIOD, "UTC", now), granularity: PERIOD.granularity }),
    [now],
  );
  return useMappedView(useOperations(query), toSiteFigures);
};
