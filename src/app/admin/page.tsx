import { db } from "@/db";
import { companies } from "@/db/schema";
import { desc } from "drizzle-orm";
import { ContactForm } from "@/components/contact-form";
import { CompanyDirectory } from "@/components/company-directory";
import Link from "next/link";

export default async function HomePage() {
  const companyList = await db
    .select()
    .from(companies)
    .orderBy(desc(companies.createdAt));

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-lg font-bold text-blue-600">
            Portal Perusahaan
          </Link>
          <Link
            href="/admin"
            className="rounded-md bg-gray-900 px-4 py-2 text-xs font-semibold text-white hover:bg-gray-800"
          >
            Panel Admin
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-12 px-6 py-12">
        <section className="space-y-3">
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Solusi Perangkat Lunak &amp; Infrastruktur Digital
          </h1>
          <p className="max-w-2xl text-base text-gray-600">
            Daftar unit bisnis dan mitra perusahaan yang terkelola secara
            terpusat melalui sistem CMS.
          </p>
        </section>

        <section>
          <CompanyDirectory companies={companyList} />
        </section>

        <section>
          <ContactForm />
        </section>
      </main>
    </div>
  );
}