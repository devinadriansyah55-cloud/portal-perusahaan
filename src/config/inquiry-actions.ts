"use server";

import { db } from "@/db";
import { inquiries } from "@/db/schema";
import { revalidatePath } from "next/cache";

type InquiryState = {
  success?: boolean;
  message?: string;
};

export async function submitInquiryAction(
  prevState: InquiryState,
  formData: FormData
): Promise<InquiryState> {
  const senderName = String(formData.get("senderName") || "").trim();
  const senderEmail = String(formData.get("senderEmail") || "").trim();
  const message = String(formData.get("message") || "").trim();

  if (!senderName || !senderEmail || !message) {
    return {
      success: false,
      message: "Nama, email, dan pesan wajib diisi lengkap.",
    };
  }

  try {
    await db.insert(inquiries).values({
      senderName,
      senderEmail,
      message,
    });

    revalidatePath("/admin");
    return {
      success: true,
      message: "Pesan Anda berhasil dikirim! Tim kami akan segera menghubungi Anda.",
    };
  } catch (error) {
    console.error("Gagal mengirim pesan:", error);
    return {
      success: false,
      message: "Terjadi kesalahan sistem saat mengirim pesan.",
    };
  }
}
import { eq } from "drizzle-orm";

export async function deleteInquiryAction(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!id) return;

  await db.delete(inquiries).where(eq(inquiries.id, id));
  revalidatePath("/admin");
}