"use server";

import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

function readField(formData: FormData, field: string) {
  const value = formData.get(field);
  return typeof value === "string" ? value.trim() : "";
}

function readPassword(formData: FormData) {
  const value = formData.get("password");
  return typeof value === "string" ? value : "";
}

export async function signIn(formData: FormData) {
  if (!isSupabaseConfigured()) {
    redirect("/login?error=The+dedicated+backend+is+not+configured+for+this+deployment.");
  }

  const email = readField(formData, "email").toLowerCase();
  const password = readPassword(formData);

  if (!email.includes("@") || password.length < 8) {
    redirect("/login?error=Enter+a+valid+email+and+your+password.");
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    redirect("/login?error=We+could+not+sign+you+in.+Check+your+details+and+try+again.");
  }

  redirect("/workspaces");
}

export async function signUp(formData: FormData) {
  if (!isSupabaseConfigured()) {
    redirect("/login?error=The+dedicated+backend+is+not+configured+for+this+deployment.");
  }

  const name = readField(formData, "name");
  const email = readField(formData, "email").toLowerCase();
  const password = readField(formData, "password");

  if (name.length > 80 || !email.includes("@") || password.length < 8) {
    redirect("/login?error=Enter+a+valid+email,+a+name+under+80+characters,+and+a+password+of+at+least+8+characters.");
  }

  const supabase = await createClient();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const emailRedirectTo = new URL(
    "/auth/confirm?next=%2Fworkspaces",
    siteUrl,
  ).toString();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo,
      data: name ? { name } : {},
    },
  });

  if (error) {
    redirect("/login?error=We+could+not+create+your+account.+Check+your+details+and+try+again.");
  }

  if (data.session) {
    redirect("/workspaces");
  }

  redirect("/login?message=Account+created.+Check+your+email+to+confirm+your+address.");
}

export async function signOut() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut({ scope: "local" });
  }

  redirect("/login");
}
