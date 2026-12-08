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
      className="space-y-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:space-y-5 sm:p-8"
    >
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          Hubungi Kami
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Tertarik bekerja sama dengan unit bisnis kami? Kirimkan pesan langsung
          di bawah ini.
        </p>
      </div>

      {state?.message && (
        <div
          className={`rounded-xl border p-3.5 text-sm ${
            state.success
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {state.message}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Nama Lengkap
          </label>
          <input
            type="text"
            name="senderName"
            required
            placeholder="Budi Santoso"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">
            Alamat Email
          </label>
          <input
            type="email"
            name="senderEmail"
            required
            placeholder="budi@perusahaan.com"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">
          Pesan / Kebutuhan Proyek
        </label>
        <textarea
          name="message"
          rows={4}
          required
          placeholder="Jelaskan kebutuhan kolaborasi atau pertanyaan Anda..."
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 disabled:opacity-50 sm:w-auto"
      >
        {isPending ? "Mengirim..." : "Kirim Pesan"}
      </button>
    </form>
  );
}