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
        className="space-y-3 bg-blue-50/40 p-4"
      >
        <input type="hidden" name="id" value={item.id} />

        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-gray-700">
              Nama Perusahaan
            </label>
            <input
              type="text"
              name="name"
              defaultValue={item.name}
              required
              className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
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
              className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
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
            className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="submit"
            className="rounded-md bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
          >
            Simpan Perubahan
          </button>
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100"
          >
            Batal
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="flex items-start justify-between gap-4 p-4">
      <div>
        <h3 className="font-medium text-gray-900">{item.name}</h3>
        <span className="text-xs font-semibold text-blue-600">
          {item.industry}
        </span>
        <p className="mt-1 text-sm text-gray-600">{item.description}</p>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100"
        >
          Edit
        </button>

        <form action={deleteCompanyAction}>
          <input type="hidden" name="id" value={item.id} />
          <button
            type="submit"
            className="rounded-md border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-100"
          >
            Hapus
          </button>
        </form>
      </div>
    </div>
  );
}