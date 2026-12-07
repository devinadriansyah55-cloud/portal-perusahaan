import { CompanyItem } from "@/components/admin/company-item";
import { db } from "@/db";
import { companies, inquiries } from "@/db/schema";
import { desc } from "drizzle-orm";
import { AdminCompanyForm } from "@/components/admin/admin-company-form";
import { deleteInquiryAction } from "@/config/inquiry-actions";
import { logoutAdminAction } from "@/config/auth-actions";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";

async function AdminDashboardContent() {
  const [companyList, inquiryList] = await Promise.all([
    db.select().from(companies).orderBy(desc(companies.createdAt)),
    db.select().from(inquiries).orderBy(desc(inquiries.createdAt)),
  ]);

  const uniqueIndustries = new Set(companyList.map((c) => c.industry)).size;

  return (
    <div className="space-y-8">
      {/* Kartu Statistik Ringkasan */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Total Perusahaan
          </p>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">
            {companyList.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Aktif tampil di beranda publik
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Kategori Industri
          </p>
          <p className="mt-2 text-3xl font-extrabold text-blue-600">
            {uniqueIndustries}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Sektor bisnis terdaftar
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Pesan Klien Masuk
          </p>
          <p className="mt-2 text-3xl font-extrabold text-emerald-600">
            {inquiryList.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Dari formulir Hubungi Kami
          </p>
        </div>
      </div>

      {/* Form Tambah Perusahaan */}
      <AdminCompanyForm />

      {/* Daftar Perusahaan */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            Daftar Perusahaan Terdaftar ({companyList.length})
          </h2>
        </div>

        <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          {companyList.length === 0 ? (
            <p className="p-6 text-center text-sm text-slate-500">
              Belum ada data perusahaan.
            </p>
          ) : (
            companyList.map((item) => <CompanyItem key={item.id} item={item} />)
          )}
        </div>
      </section>

      {/* Kotak Masuk Pesan Klien */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            Kotak Masuk Pesan Klien ({inquiryList.length})
          </h2>
        </div>

        <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          {inquiryList.length === 0 ? (
            <p className="p-6 text-center text-sm text-slate-500">
              Belum ada pesan masuk.
            </p>
          ) : (
            inquiryList.map((msg) => (
              <div
                key={msg.id}
                className="flex flex-col justify-between gap-4 p-5 transition hover:bg-slate-50/70 sm:flex-row sm:items-start"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                      {msg.senderName.charAt(0).toUpperCase()}
                    </span>
                    <h3 className="font-semibold text-slate-900">
                      {msg.senderName}
                    </h3>
                    <a
                      href={`mailto:${msg.senderEmail}`}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-blue-600 hover:bg-blue-50"
                    >
                      {msg.senderEmail}
                    </a>
                  </div>
                  <p className="pl-9 text-sm leading-relaxed text-slate-600">
                    {msg.message}
                  </p>
                </div>

                <form action={deleteInquiryAction} className="shrink-0 pl-9 sm:pl-0">
                  <input type="hidden" name="id" value={msg.id} />
                  <button
                    type="submit"
                    className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                  >
                    Hapus
                  </button>
                </form>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

async function AdminGuard({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const session = cookieStore.get("admin_session");

  if (!session || session.value !== "authenticated") {
    redirect("/login");
  }

  return <>{children}</>;
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 p-8 text-sm text-slate-500">
          Memeriksa sesi admin...
        </div>
      }
    >
      <AdminGuard>
        <div className="min-h-screen bg-slate-50 text-slate-900">
          {/* Top Bar Admin */}
          <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold text-white">
                  CMS
                </div>
                <div>
                  <h1 className="text-base font-bold text-slate-900 sm:text-lg">
                    Admin CMS Dashboard
                  </h1>
                  <p className="text-xs text-slate-500">
                    Kelola data perusahaan &amp; pesan masuk pengunjung
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Link
                  href="/"
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  Lihat Website Utama →
                </Link>
                <form action={logoutAdminAction}>
                  <button
                    type="submit"
                    className="rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-red-700"
                  >
                    Logout
                  </button>
                </form>
              </div>
            </div>
          </header>

          <main className="mx-auto max-w-5xl px-6 py-8">
            <AdminDashboardContent />
          </main>
        </div>
      </AdminGuard>
    </Suspense>
  );
}