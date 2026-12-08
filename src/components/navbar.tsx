"use client";

import { useState } from "react";
import Link from "next/link";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4">
        <Link
          href="/"
          onClick={closeMenu}
          className="flex min-w-0 items-center gap-2.5"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm">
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
          <span className="truncate text-base font-bold tracking-tight text-slate-900 sm:text-lg">
            Portal<span className="text-blue-600">Perusahaan</span>
          </span>
        </Link>

        {/* Navigasi Desktop */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          <a href="#direktori" className="transition-colors hover:text-blue-600">
            Direktori Mitra
          </a>
          <a
            href="#hubungi-kami"
            className="transition-colors hover:text-blue-600"
          >
            Hubungi Kami
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/admin"
            className="hidden items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-slate-800 sm:inline-flex"
          >
            <span>Panel Admin</span>
            <span aria-hidden="true">→</span>
          </Link>

          {/* Tombol Menu Mobile */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 md:hidden"
          >
            {isMenuOpen ? (
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Menu Dropdown Mobile */}
      {isMenuOpen && (
        <div className="border-t border-slate-200/80 bg-white px-4 py-3 shadow-sm md:hidden">
          <nav className="flex flex-col gap-1 text-sm font-medium text-slate-700">
            <a
              href="#direktori"
              onClick={closeMenu}
              className="rounded-xl px-3 py-2.5 transition hover:bg-slate-100 hover:text-blue-600"
            >
              Direktori Mitra
            </a>
            <a
              href="#hubungi-kami"
              onClick={closeMenu}
              className="rounded-xl px-3 py-2.5 transition hover:bg-slate-100 hover:text-blue-600"
            >
              Hubungi Kami
            </a>
            <Link
              href="/admin"
              onClick={closeMenu}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 sm:hidden"
            >
              <span>Panel Admin</span>
              <span aria-hidden="true">→</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
