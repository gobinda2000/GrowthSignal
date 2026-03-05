import Link from "next/link";
import LogoutButton from "@/components/auth/LogoutButton";

export default function ProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-6">
            <Link
              className="text-lg font-semibold text-slate-900"
              href="/dashboard"
            >
              Groth Signal
            </Link>
            <nav className="flex items-center gap-3 text-sm font-medium text-slate-600">
              <Link className="hover:text-slate-900" href="/brands">
                Brands
              </Link>
              <Link className="hover:text-slate-900" href="/categories">
                Categories
              </Link>
            </nav>
          </div>
          <LogoutButton />
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl px-6 py-10">{children}</main>
    </div>
  );
}
