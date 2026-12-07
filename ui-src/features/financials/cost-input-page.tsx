import type { DataTableColumnDef } from "@tetherto/mdk-react-devkit";
import {
  Button,
  DataTable,
  ErrorCard,
  Input,
  Loader,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Typography,
} from "@tetherto/mdk-react-devkit";
import { useMemo, useState } from "react";

import type { YearCosts } from "../../api/contract";
import { Page } from "../../components/page";
import { useSiteInfo } from "../site/site-gate";
import type { CostDraftRow, CostField } from "./cost-input-shape";
import {
  changesOf,
  COST_FIELDS,
  isEdited,
  isRowValid,
  monthName,
  parseAmount,
  tidyAmount,
  toDraft,
  yearIn,
  yearsFor,
} from "./cost-input-shape";
import { useSaveCosts, useYearCosts } from "./use-costs";

export const CostInputPage = () => {
  const { site, history } = useSiteInfo();
  const years = useMemo(
    () => yearsFor(history.firstTs, site.timezone),
    [history.firstTs, site.timezone],
  );
  const [year, setYear] = useState(() => yearIn(Date.now(), site.timezone));
  const view = useYearCosts(year);

  return (
    <Page title="Cost Input">
      <div className="reporting-page__header">
        <Typography variant="body">Monthly Costs</Typography>
        <Select value={String(year)} onValueChange={(v) => setYear(Number(v))}>
          <SelectTrigger className="reporting-period__granularity">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {years.map((y) => (
              <SelectItem key={y} value={String(y)}>
                {y}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {view.status === "loading" ? <Loader /> : null}
      {view.status === "error" ? <ErrorCard title="Could not load" error={view.message} /> : null}
      {view.status === "ready" ? (
        // A new draft for each year and each save.
        <CostTable key={`${year}-${updatedKey(view.data)}`} year={year} saved={view.data} />
      ) : null}
    </Page>
  );
};

const updatedKey = (costs: YearCosts): number =>
  costs.months.reduce((max, m) => Math.max(max, m.updatedAt ?? 0), 0);

const CostTable = ({ year, saved }: { year: number; saved: YearCosts }) => {
  const [draft, setDraft] = useState<CostDraftRow[]>(() => toDraft(saved));
  const { save, saving, error } = useSaveCosts();
  const changes = useMemo(() => changesOf(year, saved, draft), [year, saved, draft]);
  const allValid = draft.every(isRowValid);

  // Once: a cell reads its row's current text, and setDraft never changes. Rows are keyed by
  // month, so an input stays mounted, and keeps focus, as its row's text changes.
  const columns = useMemo<Array<DataTableColumnDef<CostDraftRow>>>(() => {
    const setField = (month: number, field: CostField, text: string) =>
      setDraft((rows) => rows.map((r) => (r.month === month ? { ...r, [field]: text } : r)));
    return [
      {
        id: "month",
        header: "Month",
        enableSorting: false,
        cell: ({ row }) => monthName(row.original.month),
      },
      ...COST_FIELDS.map(({ key: field, header, label }): DataTableColumnDef<CostDraftRow> => ({
        id: field,
        header,
        enableSorting: false,
        cell: ({ row: { original: row } }) => (
          <Input
            inputMode="decimal"
            prefix="$"
            wrapperClassName="reporting-costs__input"
            aria-label={`${monthName(row.month)} ${label} cost`}
            aria-invalid={parseAmount(row[field]) === undefined}
            value={row[field]}
            placeholder="Cost in USD"
            onChange={(e) => setField(row.month, field, e.target.value)}
            onBlur={() => setField(row.month, field, tidyAmount(row[field]))}
          />
        ),
      })),
    ];
  }, []);

  const edited = isEdited(saved, draft);

  return (
    <>
      {/* Scrolls sideways rather than squeezing its columns on a narrow page. */}
      <div className="reporting-costs__scroll">
        <DataTable<CostDraftRow>
          data={draft}
          columns={columns}
          getRowId={(r) => String(r.month)}
          enablePagination={false}
          bordered
        />
      </div>
      <div className="reporting-costs__footer">
        {allValid ? null : (
          <Typography variant="secondary" size="xs" color="error" className="reporting-error">
            Enter amounts as non-negative numbers, or leave them blank.
          </Typography>
        )}
        {error === null ? null : (
          <Typography variant="secondary" size="xs" color="error" className="reporting-error">
            {error}
          </Typography>
        )}
        {edited ? (
          <Button variant="secondary" disabled={saving} onClick={() => setDraft(toDraft(saved))}>
            Discard changes
          </Button>
        ) : null}
        <Button
          variant="primary"
          disabled={changes === null || saving}
          onClick={() => {
            if (changes !== null) void save(changes);
          }}
        >
          {saving ? "Saving…" : "Save Costs"}
        </Button>
      </div>
    </>
  );
};
