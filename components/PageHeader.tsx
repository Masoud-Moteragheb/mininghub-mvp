export default function PageHeader({
  eyebrow,
  title,
  text,
  action,
}: {
  eyebrow: string;
  title: string;
  text: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl space-y-3">
        <p className="eyebrow text-copper">{eyebrow}</p>
        <h1 className="text-4xl font-bold sm:text-5xl">{title}</h1>
        <p className="text-lg text-ink-soft">{text}</p>
      </div>
      {action}
    </div>
  );
}
