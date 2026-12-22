import type { TextPart } from "@/content/types";
import { SiteLink } from "./site/SiteLink";

export function RichText({ parts }: { parts: readonly TextPart[] }) {
  return parts.map((part, index) =>
    typeof part === "string" ? (
      <span key={index}>{part}</span>
    ) : (
      <SiteLink key={index} href={part.href}>
        {part.text}
      </SiteLink>
    ),
  );
}
