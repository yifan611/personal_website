import type { WorkEntry } from "@/content/types";
import { SiteLink } from "./site/SiteLink";

export function WorkList({
  entries,
  hrefBase = "/work",
}: {
  entries: WorkEntry[];
  hrefBase?: string;
}) {
  return (
    <ol className="proofs">
      {entries.map((entry, index) => (
        <li key={entry.slug}>
          <SiteLink href={`${hrefBase}/${entry.slug}`}>
            <span className="proof-label">
              {String(index + 1).padStart(2, "0")} · {entry.label}
            </span>
            <span className="claim">{entry.title}</span>
            <span className="proof-summary">{entry.summary}</span>
          </SiteLink>
        </li>
      ))}
    </ol>
  );
}
