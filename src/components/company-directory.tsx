"use client";

import { useState } from "react";

type Company = {
  id: number;
  name: string;
  industry: string;
  description: string | null;
};

export function CompanyDirectory({ companies }: { companies: Company[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("Semua");

  const industries = [
    "Semua",
    ...Array.from(new Set(companies.map((c) => c.industry))),
  ];

  const filteredCompanies = companies.filter((company) => {
    const matchesIndustry =
      selectedIndustry === "Semua" || company.industry === selectedIndustry;

    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      company.name.toLowerCase().includes(query) ||
      company.industry.toLowerCase().includes(query) ||
      (company.description &&
        company.description.toLowerCase().includes(query));

    return matchesIndustry && matchesSearch;
  });

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Bar Pencarian & Filter */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-col gap-3.5 sm:gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Input Pencarian dengan Ikon */}
          <div className="relative w-full lg:max-w-md">
            <svg
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
              />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari perusahaan, bidang, atau layanan..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-16 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md bg-slate-200/70 px-2 py-0.5 text-xs font-medium text-slate-600 hover:bg-slate-300"
              >
                Hapus
              </button>
            )}
          </div>

          {/* Pil Filter Kategori */}
          <div className="flex flex-wrap items-center gap-2">
            {industries.map((industry) => {
              const isActive = selectedIndustry === industry;
              return (
                <button
                  key={industry}
                  type="button"
                  onClick={() => setSelectedIndustry(industry)}
                  className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all sm:px-4 ${
                    isActive
                      ? "bg-blue-600 text-white shadow-sm shadow-blue-600/25"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900"
                  }`}
                >
                  {industry}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
          <span>
            Menampilkan{" "}
            <strong className="font-semibold text-slate-800">
              {filteredCompanies.length}
            </strong>{" "}
            dari {companies.length} unit perusahaan
          </span>
          {(searchQuery || selectedIndustry !== "Semua") && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedIndustry("Semua");
              }}
              className="font-medium text-blue-600 hover:text-blue-700 hover:underline"
            >
              Reset Filter
            </button>
          )}
        </div>
      </div>

      {/* Grid Kartu Perusahaan */}
      {filteredCompanies.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center sm:p-12">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
          </div>
          <h3 className="mt-3 text-base font-semibold text-slate-900">
            Perusahaan tidak ditemukan
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Coba gunakan kata kunci lain atau pilih kategori &ldquo;Semua&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
          {filteredCompanies.map((item) => {
            const initials = item.name
              .split(" ")
              .slice(0, 2)
              .map((w) => w[0])
              .join("")
              .toUpperCase();

            return (
              <article
                key={item.id}
                className="group relative flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg hover:shadow-slate-200/60 sm:p-6"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    {/* Avatar Inisial Perusahaan */}
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-sm font-bold tracking-wider text-white shadow-sm sm:h-12 sm:w-12">
                      {initials || "PT"}
                    </div>

                    <span className="inline-flex max-w-full items-center truncate rounded-full border border-blue-100 bg-blue-50/80 px-3 py-1 text-xs font-semibold text-blue-700">
                      {item.industry}
                    </span>
                  </div>

                  <h3 className="mt-4 break-words text-base font-bold tracking-tight text-slate-900 transition-colors group-hover:text-blue-600 sm:mt-5 sm:text-lg">
                    {item.name}
                  </h3>

                  <p className="mt-2 line-clamp-3 break-words text-sm leading-relaxed text-slate-600">
                    {item.description ||
                      "Mitra terverifikasi dalam jaringan ekosistem perusahaan."}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500 sm:mt-6">
                  <span className="inline-flex items-center gap-1.5 text-emerald-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Mitra Terverifikasi
                  </span>
                  <a
                    href="#hubungi-kami"
                    className="inline-flex items-center gap-1 font-semibold text-blue-600 transition-transform group-hover:translate-x-0.5"
                  >
                    Ajukan Kerja Sama →
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}