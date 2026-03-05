import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <section className="space-y-4">
      <div>
        <p className="text-sm font-medium text-slate-500">Dashboard</p>
        <h1 className="text-2xl font-semibold text-slate-900">
          Welcome back{user?.email ? `, ${user.email}` : ""}!
        </h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Link
          href="/brands"
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-300"
        >
          <p className="text-sm font-semibold text-slate-900">Brands</p>
          <p className="mt-2 text-sm text-slate-600">
            Create and manage your brand list.
          </p>
        </Link>
        <Link
          href="/categories"
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-300"
        >
          <p className="text-sm font-semibold text-slate-900">Categories</p>
          <p className="mt-2 text-sm text-slate-600">
            Keep your product categories organized.
          </p>
        </Link>
      </div>
    </section>
  );
}
