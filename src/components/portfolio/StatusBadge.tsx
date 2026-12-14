import type { ProjectStatus } from "@/data/portfolio";
import { useLocale } from "@/lib/i18n";
export function StatusBadge({ status }: { status: ProjectStatus }) { const { t } = useLocale(); return <span className="status-badge">{t.status[status]}</span>; }
export function Contribution({ items }: { items: string[] }) {
  const { t } = useLocale();
  return <div className="border-s-2 border-signal ps-4"><p className="mono-label">{t.myContribution}</p><ul className="mt-2 space-y-1 text-sm text-foreground">{items.map(i => <li key={i}>{i}</li>)}</ul></div>;
}
