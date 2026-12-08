export default function AuthCard({ title, children, footer }: {title:string; children:React.ReactNode; footer?:React.ReactNode}) {
  return (
    <div className="mx-auto w-full max-w-md rounded-3xl border border-paper-line bg-white p-8 shadow-sm">
      <h1 className="mb-6 text-center font-display text-3xl font-bold text-ink">{title}</h1>
      <div className="space-y-3">{children}</div>
      {footer && <div className="mt-4 text-center text-sm text-neutral-600">{footer}</div>}
    </div>
  );
}
