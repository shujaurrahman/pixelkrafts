import { SmartLink } from "@/components/ui/smart-link";
import type { WorkCase } from "@/content/work";

/** Older projects as plain rows: the name, what it was, and the year. */
export function WorkRows({ items }: { items: readonly WorkCase[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.slug} className="border-t border-divider last:border-b">
          <SmartLink href={`/work/${item.slug}`} className="sweep-host grid gap-x-8 gap-y-0.5 py-4 sm:grid-cols-[14rem_1fr_auto] sm:py-5">
            <span className="font-medium">
              <span className="sweep">{item.name}</span>
            </span>
            <span className="text-copy">{item.line}</span>
            <span className="text-muted max-sm:hidden">{item.year}</span>
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}
