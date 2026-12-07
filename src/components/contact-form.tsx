"use client";

import { useActionState } from "react";
import { submitInquiryAction } from "@/config/inquiry-actions";

const initialState = {
  success: false,
  message: "",
};

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitInquiryAction,
    initialState
  );

  return (
    <form
      action={formAction}
      className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
    >
      <h2 className="text-xl font-bold text-gray-900">Hubungi Kami</h2>
      <p className="text-sm text-gray-600">
        Tertarik bekerja sama dengan unit bisnis kami? Kirimkan pesan langsung di bawah ini.
      </p>

      {state?.message && (
        <div
          className={`rounded-md border p-3 text-sm ${
            state.success
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {state.message}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Nama Lengkap
          </label>
          <input
            type="text"
            name="senderName"
            required
            placeholder="Budi Santoso"
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Alamat Email
          </label>
          <input
            type="email"
            name="senderEmail"
            required
            placeholder="budi@perusahaan.com"
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Pesan / Kebutuhan Proyek
        </label>
        <textarea
          name="message"
          rows={4}
          required
          placeholder="Jelaskan kebutuhan kolaborasi atau pertanyaan Anda..."
          className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {isPending ? "Mengirim..." : "Kirim Pesan"}
      </button>
    </form>
  );
}