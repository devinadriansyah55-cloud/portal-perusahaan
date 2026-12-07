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
      className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
    >
      <h2 className="text-lg font-bold text-gray-900">
        Tambah Profil Perusahaan / Mitra
      </h2>

      {state?.message && (
        <div
          className={`rounded-md p-3 text-sm ${
            state.success
              ? "bg-green-50 text-green-700 border border-green-200"
              : "bg-red-50 text-red-700 border border-red-200"
          }`}
        >
          {state.message}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Nama Perusahaan
        </label>
        <input
          type="text"
          name="name"
          required
          placeholder="Contoh: PT Fondasi Logika Tech"
          className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Bidang Industri
        </label>
        <input
          type="text"
          name="industry"
          required
          placeholder="Software House / IT Consultant"
          className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Deskripsi Singkat
        </label>
        <textarea
          name="description"
          rows={3}
          placeholder="Jelaskan layanan utama perusahaan..."
          className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {isPending ? "Menyimpan..." : "Simpan Data"}
      </button>
    </form>
  );
}