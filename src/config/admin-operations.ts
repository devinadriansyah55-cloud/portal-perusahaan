"use server";

import { db } from "@/db";
import { companies } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

type FormState = {
  success?: boolean;
  message?: string;
};

export async function createCompanyAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const name = String(formData.get("name") || "").trim();
  const industry = String(formData.get("industry") || "").trim();
  const description = String(formData.get("description") || "").trim();

  if (!name || !industry) {
    return {
      success: false,
      message: "Nama perusahaan dan bidang industri wajib diisi.",
    };
  }

  try {
    await db.insert(companies).values({
      name,
      industry,
      description,
    });

    revalidatePath("/admin");
    revalidatePath("/");

    return {
      success: true,
      message: "Data perusahaan berhasil disimpan!",
    };
  } catch (error) {
    console.error("Gagal menyimpan data:", error);
    return {
      success: false,
      message: "Terjadi kesalahan saat menyimpan ke database.",
    };
  }
}

export async function deleteCompanyAction(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!id) return;

  await db.delete(companies).where(eq(companies.id, id));
  revalidatePath("/admin");
  revalidatePath("/");
}

export async function updateCompanyAction(formData: FormData) {
  const id = Number(formData.get("id"));
  const name = String(formData.get("name") || "").trim();
  const industry = String(formData.get("industry") || "").trim();
  const description = String(formData.get("description") || "").trim();

  if (!id || !name || !industry) return;

  await db
    .update(companies)
    .set({ name, industry, description })
    .where(eq(companies.id, id));

  revalidatePath("/admin");
  revalidatePath("/");
}