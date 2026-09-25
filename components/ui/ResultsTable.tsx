import { site } from "@/data/site";
import type { RaceWithDetails } from "@/lib/content";
import { formatPosition, formatValue } from "@/lib/format";

type ResultsTableProps = {
  caption: string;
  results: RaceWithDetails["resultsWithRiders"];
};

export function ResultsTable({ caption, results }: ResultsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[20rem] border-collapse text-left">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-bone/15 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-steel">
            <th scope="col" className="py-3 pr-4 font-normal">
              {site.labels.position}
            </th>
            <th scope="col" className="py-3 pr-4 font-normal">
              {site.labels.rider}
            </th>
            <th scope="col" className="py-3 pr-4 font-normal">
              {site.labels.session}
            </th>
            <th scope="col" className="py-3 text-right font-normal">
              {site.labels.points}
            </th>
          </tr>
        </thead>
        <tbody>
          {results.map((result, index) => {
            const statusLabel = site.labels.resultStatus[result.status];
            return (
              <tr
                key={`${result.riderId}-${result.session}-${index}`}
                className="border-b border-bone/8 transition-colors hover:bg-bone/[0.03]"
              >
                <td className="py-3.5 pr-4 font-display text-xl font-bold text-racing">
                  {statusLabel || formatPosition(result.position)}
                </td>
                <th scope="row" className="py-3.5 pr-4 font-display text-lg font-semibold uppercase text-bone">
                  {result.rider ? `${result.rider.firstName} ${result.rider.lastName}` : site.labels.tbc}
                </th>
                <td className="py-3.5 pr-4 font-mono text-xs uppercase tracking-[0.12em] text-mist">{result.session}</td>
                <td className="py-3.5 text-right font-mono text-sm text-bone">{formatValue(result.points)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
