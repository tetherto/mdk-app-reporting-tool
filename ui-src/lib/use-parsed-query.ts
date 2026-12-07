import type { QueryView } from "@tetherto/mdk-react-adapter";
import { useQueryView } from "@tetherto/mdk-react-adapter";
import { TIME } from "@tetherto/mdk-react-devkit";
import type { z } from "zod";

/** Every query key starts with this, so one invalidation refreshes the app's data. */
export const QUERY_ROOT = "reporting";

/** What an operator should do when the app's runtime doesn't answer. */
export const UNREACHABLE_HINT =
  "Check that the reporting app is running in the stack (`mdk run`), then reload.";

/**
 * One route's body, parsed with its contract schema, as MDK's `useQueryView` reads it, with
 * the app's settings: keyed under `QUERY_ROOT`, refreshed every minute, and the hint above
 * when the runtime doesn't answer. With `keepPrevious`, the last body stays on screen while
 * the next one (another period, say) loads.
 */
export const useParsedQuery = <Schema extends z.ZodType>(
  url: string,
  schema: Schema,
  options: { keepPrevious?: boolean } = {},
): QueryView<z.infer<Schema>> =>
  useQueryView({
    url,
    parse: (body) => schema.parse(body),
    queryKey: [QUERY_ROOT, url],
    refetchInterval: TIME.ONE_MIN,
    keepPrevious: options.keepPrevious === true,
    unreachableHint: UNREACHABLE_HINT,
  });
