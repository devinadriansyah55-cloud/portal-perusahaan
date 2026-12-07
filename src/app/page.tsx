import { db } from "@/db";
import { companies } from "@/db/schema";
import { desc } from "drizzle-orm";
import Link from "next/link";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact-form";

async function PublicCompanyGrid() {
  const companyList = await db
    .select()
    .from(companies)
    .orderBy(desc(companies.createdAt));

  if (companyList.length === 0) {
    return (
      <div className="mt-10 rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center text-gray-500">
        Belum ada profil perusahaan. Tambahkan melalui Panel Admin.
      </div>
    );
  }

  return (
    <div className="mt-10 grid gap-6 md:grid-cols-2">
      {companyList.map((item) => (
        <div
          key={item.id}
          className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md"
        >
          <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
            {item.industry}
          </span>
          <h2 className="mt-3 text-xl font-bold text-gray-900">{item.name}</h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">
            {item.description}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <nav className="border-b bg-white px-8 py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <span className="text-xl font-bold text-blue-600">
            Portal Perusahaan
          </span>
          <Link
            href="/admin"
            className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
          >
            Panel Admin
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-5xl px-8 py-16">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
          Solusi Perangkat Lunak & Infrastruktur Digital
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-600">
          Daftar unit bisnis dan mitra perusahaan yang terkelola secara terpusat melalui sistem CMS.
        </p>

        <Suspense
          fallback={
            <p className="mt-10 text-sm text-gray-500">
              Memuat profil perusahaan...
            </p>
          }
        >
          <PublicCompanyGrid />
        </Suspense>

        <div className="mt-16">
          <ContactForm />
        </div>
      </section>
    </main>
  );
}