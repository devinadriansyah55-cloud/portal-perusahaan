"use client";

import { useState } from "react";
import {
  deleteCompanyAction,
  updateCompanyAction,
} from "@/config/admin-operations";

type Company = {
  id: number;
  name: string;
  industry: string;
  description: string | null;
};

export function CompanyItem({ item }: { item: Company }) {
  const [isEditing, setIsEditing] = useState(false);

  if (isEditing) {
    return (
      <form
        action={async (formData) => {
          await updateCompanyAction(formData);
          setIsEditing(false);
        }}
        className="space-y-3 bg-blue-50/40 p-4 sm:p-5"
      >
        <input type="hidden" name="id" value={item.id} />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-gray-700">
              Nama Perusahaan
            </label>
            <input
              type="text"
              name="name"
              defaultValue={item.name}
              required
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700">
              Bidang Industri
            </label>
            <input
              type="text"
              name="industry"
              defaultValue={item.industry}
              required
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700">
            Deskripsi Singkat
          </label>
          <textarea
            name="description"
            rows={2}
            defaultValue={item.description || ""}
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="submit"
            className="inline-flex min-h-[38px] flex-1 items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 sm:flex-initial"
          >
            Simpan Perubahan
          </button>
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="inline-flex min-h-[38px] flex-1 items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100 sm:flex-initial"
          >
            Batal
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-start sm:p-5">
      <div className="min-w-0">
        <h3 className="break-words font-semibold text-slate-900">{item.name}</h3>
        <span className="mt-0.5 inline-block text-xs font-semibold text-blue-600">
          {item.industry}
        </span>
        <p className="mt-1.5 break-words text-sm text-slate-600">
          {item.description}
        </p>
      </div>

      <div className="flex w-full shrink-0 items-center gap-2 sm:w-auto">
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          className="inline-flex min-h-[36px] flex-1 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 sm:flex-initial"
        >
          Edit
        </button>

        <form action={deleteCompanyAction} className="flex-1 sm:flex-initial">
          <input type="hidden" name="id" value={item.id} />
          <button
            type="submit"
            className="inline-flex min-h-[36px] w-full items-center justify-center rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-100 sm:w-auto"
          >
            Hapus
          </button>
        </form>
      </div>
    </div>
  );
}