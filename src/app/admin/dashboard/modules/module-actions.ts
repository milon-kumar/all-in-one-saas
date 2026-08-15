"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { slugify } from "@/lib/slugify";

function parseMeta(raw: string): Record<string, unknown> {
  const trimmed = raw.trim();
  if (!trimmed) return {};
  try {
    const parsed = JSON.parse(trimmed);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      throw new Error("must be a JSON object");
    }
    return parsed;
  } catch {
    throw new Error("INVALID_META_JSON");
  }
}

export async function createModule(formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const title = formData.get("title") as string;
  const description = (formData.get("description") as string) || null;
  const status = formData.get("status") as string;
  const metaRaw = formData.get("meta") as string;
  const rawSlug = (formData.get("slug") as string)?.trim();

  let meta: Record<string, unknown>;
  try {
    meta = parseMeta(metaRaw);
  } catch {
    redirect(
      `/admin/dashboard/modules/new?error=${encodeURIComponent("INVALID_META_JSON")}`
    );
  }

  const slug = rawSlug ? slugify(rawSlug) : `${slugify(title)}-${Date.now().toString(36)}`;

  const { error } = await supabase.from("modules").insert({
    title,
    slug,
    description,
    status,
    meta,
  });

  if (error) {
    redirect(`/admin/dashboard/modules/new?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/dashboard/modules");
  redirect("/admin/dashboard/modules");
}

export async function updateModule(id: string, formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const title = formData.get("title") as string;
  const description = (formData.get("description") as string) || null;
  const status = formData.get("status") as string;
  const metaRaw = formData.get("meta") as string;
  const rawSlug = (formData.get("slug") as string)?.trim();

  let meta: Record<string, unknown>;
  try {
    meta = parseMeta(metaRaw);
  } catch {
    redirect(
      `/admin/dashboard/modules/edit/${id}?error=${encodeURIComponent("INVALID_META_JSON")}`
    );
  }

  const { error } = await supabase
    .from("modules")
    .update({
      title,
      slug: rawSlug ? slugify(rawSlug) : undefined,
      description,
      status,
      meta,
    })
    .eq("id", id);

  if (error) {
    redirect(
      `/admin/dashboard/modules/edit/${id}?error=${encodeURIComponent(error.message)}`
    );
  }

  revalidatePath("/admin/dashboard/modules");
  redirect("/admin/dashboard/modules");
}

export async function deleteModule(id: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  await supabase.from("modules").delete().eq("id", id);
  revalidatePath("/admin/dashboard/modules");
  redirect("/admin/dashboard/modules");
}