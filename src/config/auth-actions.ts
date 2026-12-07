"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

type AuthState = {
  message?: string;
};

export async function loginAdminAction(
  prevState: AuthState,
  formData: FormData
): Promise<AuthState> {
  const password = String(formData.get("password") || "");
  const validPassword = process.env.ADMIN_PASSWORD || "admin123";

  if (password !== validPassword) {
    return { message: "Password admin salah. Silakan coba lagi." };
  }

  const cookieStore = await cookies();
  cookieStore.set("admin_session", "authenticated", {
    httpOnly: true,
    path: "/",
    maxAge: 60 * 60 * 24, // Berlaku 24 jam
  });

  redirect("/admin");
}

export async function logoutAdminAction() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_session");
  redirect("/login");
}