"use server";

import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export async function createWorkspace(formData: FormData) {
  if (!isSupabaseConfigured()) {
    redirect("/login?error=The+dedicated+backend+is+not+configured+for+this+deployment.");
  }

  const rawName = formData.get("name");
  const name = typeof rawName === "string" ? rawName.trim() : "";

  if (name.length < 2 || name.length > 80) {
    redirect("/workspaces?error=Workspace+names+must+be+between+2+and+80+characters.");
  }

  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();

  if (authError || !authData?.user?.id) {
    redirect("/login?error=Your+session+has+expired.+Please+sign+in+again.");
  }

  const { error } = await supabase.rpc("create_workspace", {
    workspace_name: name,
  });

  if (error) {
    redirect("/workspaces?error=We+could+not+create+that+workspace.+Please+try+again.");
  }

  redirect("/workspaces?created=1");
}
