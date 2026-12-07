import type { QueryView } from "@tetherto/mdk-react-adapter";
import { useMdkApp } from "@tetherto/mdk-react-adapter";
import { periodSearchParams } from "@tetherto/mdk-ui-foundation";

import type { OperationsReport, RangeQuery } from "../../api/contract";
import { operationsReportSchema } from "../../api/contract";
import { API_ROUTES } from "../../api/routes";
import { useParsedQuery } from "../../lib/use-parsed-query";

/** The operations report for a period. The last report stays on screen while the next period loads. */
export const useOperations = (query: RangeQuery): QueryView<OperationsReport> => {
  const { apiUrl } = useMdkApp();
  return useParsedQuery(
    `${apiUrl(API_ROUTES.OPERATIONS)}?${periodSearchParams(query)}`,
    operationsReportSchema,
    {
      keepPrevious: true,
    },
  );
};
