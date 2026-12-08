// app/events/new/page.tsx

import { prisma } from "@/lib/prisma";
import NewEventForm from "@/components/NewEventForm";

// مهم: این صفحه را داینامیک می‌کند تا Prisma در مرحله‌ی build اجرا نشود
export const dynamic = "force-dynamic";

export default async function NewEventPage() {
  const organizations = await prisma.organization.findMany({
    orderBy: { name: "asc" },
  });

  return (
    <div>
      <section className="border-b border-paper-line bg-white">
        <div className="mx-auto max-w-4xl px-4 py-6">
          <h1 className="text-4xl font-bold">
            Create new event
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Admin-only form for adding conferences, workshops and webinars.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-8">
        <NewEventForm organizations={organizations} />
      </section>
    </div>
  );
}
