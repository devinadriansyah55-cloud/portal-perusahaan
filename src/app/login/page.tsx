"use client";

import { useActionState } from "react";
import { loginAdminAction } from "@/config/auth-actions";
import Link from "next/link";

const initialState = {
  message: "",
};

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(
    loginAdminAction,
    initialState
  );

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-4 text-slate-900 sm:p-6">
      <div className="w-full max-w-md space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div>
          <h1 className="text-xl font-bold sm:text-2xl">Login Admin CMS</h1>
          <p className="mt-1 text-sm text-slate-500">
            Masukkan password administrator untuk mengelola portal perusahaan.
          </p>
        </div>

        {state?.message && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {state.message}
          </div>
        )}

        <form action={formAction} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Password Admin
            </label>
            <input
              type="password"
              name="password"
              required
              placeholder="••••••••"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="min-h-[44px] w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {isPending ? "Memverifikasi..." : "Masuk ke Dashboard"}
          </button>
        </form>

        <div className="text-center">
          <Link href="/" className="text-xs text-slate-500 hover:underline">
            ← Kembali ke Halaman Utama
          </Link>
        </div>
      </div>
    </main>
  );
}