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

  // Ambil daftar kategori industri unik secara otomatis dari data database
  const industries = [
    "Semua",
    ...Array.from(new Set(companies.map((c) => c.industry))),
  ];

  // Filter data berdasarkan kategori terpilih dan kata kunci pencarian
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
    <div className="space-y-6">
      {/* Bar Pencarian & Filter */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama perusahaan atau layanan..."
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 shadow-xs focus:border-blue-500 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-400 hover:text-gray-600"
            >
              Reset
            </button>
          )}
        </div>

        {/* Tombol Filter Kategori */}
        <div className="flex flex-wrap items-center gap-2">
          {industries.map((industry) => {
            const isActive = selectedIndustry === industry;
            return (
              <button
                key={industry}
                type="button"
                onClick={() => setSelectedIndustry(industry)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? "bg-blue-600 text-white shadow-xs"
                    : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-100"
                }`}
              >
                {industry}
              </button>
            );
          })}
        </div>
      </div>

      {/* Daftar Kartu Perusahaan */}
      {filteredCompanies.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center">
          <p className="text-sm font-medium text-gray-700">
            Tidak ada perusahaan yang cocok dengan pencarian Anda.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedIndustry("Semua");
            }}
            className="mt-2 text-xs font-semibold text-blue-600 hover:underline"
          >
            Tampilkan semua perusahaan
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filteredCompanies.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-xs transition hover:border-blue-300 hover:shadow-md"
            >
              <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                {item.industry}
              </span>
              <h2 className="mt-3 text-xl font-bold text-gray-900">
                {item.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}