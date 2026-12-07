import { db } from "@/db";
import { companies, inquiries } from "@/db/schema";
import { desc } from "drizzle-orm";
import { AdminCompanyForm } from "@/components/admin/admin-company-form";
import { deleteCompanyAction } from "@/config/admin-operations";
import { deleteInquiryAction } from "@/config/inquiry-actions";
import { logoutAdminAction } from "@/config/auth-actions";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";

async function CompanyList() {
  const companyList = await db
    .select()
    .from(companies)
    .orderBy(desc(companies.createdAt));

  return (
    <div className="divide-y rounded-lg border bg-white">
      {companyList.length === 0 ? (
        <p className="p-4 text-sm text-gray-500">Belum ada data perusahaan.</p>
      ) : (
        companyList.map((item) => (
          <div
            key={item.id}
            className="flex items-start justify-between gap-4 p-4"
          >
            <div>
              <h3 className="font-medium text-gray-900">{item.name}</h3>
              <span className="text-xs font-semibold text-blue-600">
                {item.industry}
              </span>
              <p className="mt-1 text-sm text-gray-600">{item.description}</p>
            </div>

            <form action={deleteCompanyAction}>
              <input type="hidden" name="id" value={item.id} />
              <button
                type="submit"
                className="rounded-md border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-100"
              >
                Hapus
              </button>
            </form>
          </div>
        ))
      )}
    </div>
  );
}

async function InquiryList() {
  const inquiryList = await db
    .select()
    .from(inquiries)
    .orderBy(desc(inquiries.createdAt));

  return (
    <div className="divide-y rounded-lg border bg-white">
      {inquiryList.length === 0 ? (
        <p className="p-4 text-sm text-gray-500">Belum ada pesan masuk.</p>
      ) : (
        inquiryList.map((msg) => (
          <div
            key={msg.id}
            className="flex items-start justify-between gap-4 p-4"
          >
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-gray-900">{msg.senderName}</h3>
                <span className="text-xs text-blue-600">({msg.senderEmail})</span>
              </div>
              <p className="mt-2 text-sm text-gray-700">{msg.message}</p>
            </div>

            <form action={deleteInquiryAction}>
              <input type="hidden" name="id" value={msg.id} />
              <button
                type="submit"
                className="rounded-md border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-100"
              >
                Hapus
              </button>
            </form>
          </div>
        ))
      )}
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
        <div className="min-h-screen bg-gray-50 p-8 text-sm text-gray-500">
          Memeriksa sesi admin...
        </div>
      }
    >
      <AdminGuard>
        <main className="min-h-screen bg-gray-50 p-8 text-gray-900">
          <div className="mx-auto max-w-4xl space-y-8">
            <header className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold">Admin CMS Dashboard</h1>
                <p className="text-sm text-gray-500">
                  Kelola data perusahaan, konten utama, dan pesan masuk pengunjung.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Link
                  href="/"
                  className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                >
                  Lihat Website Utama →
                </Link>
                <form action={logoutAdminAction}>
                  <button
                    type="submit"
                    className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                  >
                    Logout
                  </button>
                </form>
              </div>
            </header>

            <AdminCompanyForm />

            <section className="space-y-3">
              <h2 className="text-lg font-semibold">
                Daftar Perusahaan Terdaftar
              </h2>
              <CompanyList />
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-semibold">Kotak Masuk Pesan Klien</h2>
              <InquiryList />
            </section>
          </div>
        </main>
      </AdminGuard>
    </Suspense>
  );
}