import { db } from "@/db";
import { companies } from "@/db/schema";
import { desc } from "drizzle-orm";
import { ContactForm } from "@/components/contact-form";
import { CompanyDirectory } from "@/components/company-directory";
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
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm">
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              Portal<span className="text-blue-600">Perusahaan</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#direktori" className="hover:text-blue-600">
              Direktori Mitra
            </a>
            <a href="#hubungi-kami" className="hover:text-blue-600">
              Hubungi Kami
            </a>
          </nav>

          <Link
            href="/admin"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-slate-800"
          >
            <span>Panel Admin</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:20px_20px] opacity-50" />
        <div className="relative mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              Ekosistem Bisnis &amp; Solusi Digital Terpadu
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.15]">
              Solusi Perangkat Lunak &amp;{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Infrastruktur Digital
              </span>
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Temukan unit bisnis, mitra strategis, dan penyedia layanan
              teknologi terpercaya yang dikelola secara terpusat untuk
              mendukung transformasi perusahaan Anda.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#direktori"
                className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700"
              >
                Jelajahi Perusahaan
              </a>
              <a
                href="#hubungi-kami"
                className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Konsultasi Proyek
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Konten Utama */}
      <main className="mx-auto w-full max-w-6xl flex-1 space-y-16 px-6 py-14">
        <section id="direktori" className="scroll-mt-24 space-y-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Direktori Unit Bisnis &amp; Mitra
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Gunakan pencarian atau filter kategori industri untuk menemukan
              mitra yang sesuai.
            </p>
          </div>

          <Suspense
            fallback={
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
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
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-slate-500 sm:flex-row">
          <p className="font-medium text-slate-700">
            © {new Date().getFullYear()} Portal Perusahaan CMS. Hak Cipta
            Dilindungi.
          </p>
          <div className="flex items-center gap-6 text-xs">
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
