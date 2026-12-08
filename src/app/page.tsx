import { db } from "@/db";
import { companies } from "@/db/schema";
import { desc } from "drizzle-orm";
import { ContactForm } from "@/components/contact-form";
import { CompanyDirectory } from "@/components/company-directory";
import { Navbar } from "@/components/navbar";
import Link from "next/link";
import { Suspense } from "react";

async function CompanyDirectorySection() {
  const companyList = await db
    .select()
    .from(companies)
    .orderBy(desc(companies.createdAt));

  return <CompanyDirectory companies={companyList} />;
}

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {/* Sticky Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:20px_20px] opacity-50" />
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
          <div className="max-w-3xl space-y-4 sm:space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-semibold text-blue-700 sm:px-3.5 sm:text-xs">
              <span className="h-2 w-2 shrink-0 rounded-full bg-blue-600" />
              Ekosistem Bisnis &amp; Solusi Digital Terpadu
            </span>
            <h1 className="text-3xl leading-tight font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.15]">
              Solusi Perangkat Lunak &amp;{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Infrastruktur Digital
              </span>
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base md:text-lg">
              Temukan unit bisnis, mitra strategis, dan penyedia layanan
              teknologi terpercaya yang dikelola secara terpusat untuk
              mendukung transformasi perusahaan Anda.
            </p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#direktori"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-center text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 sm:w-auto"
              >
                Jelajahi Perusahaan
              </a>
              <a
                href="#hubungi-kami"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:w-auto"
              >
                Konsultasi Proyek
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Konten Utama */}
      <main className="mx-auto w-full max-w-6xl flex-1 space-y-12 px-4 py-10 sm:space-y-16 sm:px-6 sm:py-14">
        <section id="direktori" className="scroll-mt-24 space-y-5 sm:space-y-6">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Direktori Unit Bisnis &amp; Mitra
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Gunakan pencarian atau filter kategori industri untuk menemukan
              mitra yang sesuai.
            </p>
          </div>

          <Suspense
            fallback={
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 sm:p-10">
                Memuat daftar perusahaan...
              </div>
            }
          >
            <CompanyDirectorySection />
          </Suspense>
        </section>

        <section id="hubungi-kami" className="scroll-mt-24">
          <ContactForm />
        </section>
      </main>

      {/* Footer Korporat */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-center text-sm text-slate-500 sm:flex-row sm:px-6 sm:py-8 sm:text-left">
          <p className="font-medium text-slate-700">
            © 2026 Portal Perusahaan CMS. Hak Cipta Dilindungi.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs">
            <a href="#direktori" className="hover:text-slate-900">
              Direktori
            </a>
            <a href="#hubungi-kami" className="hover:text-slate-900">
              Kontak
            </a>
            <Link href="/admin" className="hover:text-slate-900">
              Akses Admin
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}