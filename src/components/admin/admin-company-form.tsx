"use client";

import { useActionState } from "react";
import { createCompanyAction } from "@/config/admin-operations";

const initialState = {
  success: false,
  message: "",
};

export function AdminCompanyForm() {
  const [state, formAction, isPending] = useActionState(
    createCompanyAction,
    initialState
  );

  return (
    <form
      action={formAction}
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6"
    >
      <h2 className="text-lg font-bold text-slate-900">
        Tambah Profil Perusahaan / Mitra
      </h2>

      {state?.message && (
        <div
          className={`rounded-xl p-3 text-sm ${
            state.success
              ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {state.message}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Nama Perusahaan
          </label>
          <input
            type="text"
            name="name"
            required
            placeholder="Contoh: PT Fondasi Logika Tech"
            className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">
            Bidang Industri
          </label>
          <input
            type="text"
            name="industry"
            required
            placeholder="Software House / IT Consultant"
            className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">
          Deskripsi Singkat
        </label>
        <textarea
          name="description"
          rows={3}
          placeholder="Jelaskan layanan utama perusahaan..."
          className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex min-h-[42px] w-full items-center justify-center rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50 sm:w-auto"
      >
        {isPending ? "Menyimpan..." : "Simpan Data"}
      </button>
    </form>
  );
}