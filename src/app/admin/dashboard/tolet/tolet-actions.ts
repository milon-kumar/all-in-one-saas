"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { slugify } from "@/lib/slugify";

async function uploadImage(
  supabase: Awaited<ReturnType<typeof createClient>>,
  file: File
): Promise<string | null> {
  if (!file || file.size === 0) return null;
  const ext = file.name.split(".").pop();
  const path = `${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("tolet-images").upload(path, file);
  if (error) throw new Error(`ছবি আপলোড ব্যর্থ: ${error.message}`);
  const { data } = supabase.storage.from("tolet-images").getPublicUrl(path);
  return data.publicUrl;
}

function extractFields(formData: FormData) {
  const contactRaw = formData.get("contact_info") as string;
  let contact_info = {};
  try {
    contact_info = contactRaw ? JSON.parse(contactRaw) : {};
  } catch {
    contact_info = {};
  }

  return {
    title: formData.get("title") as string,
    sub_title: (formData.get("sub_title") as string) || null,
    description: (formData.get("description") as string) || null,
    category_id: (formData.get("category_id") as string) || null,
    division_id: (formData.get("division_id") as string) || null,
    district_id: (formData.get("district_id") as string) || null,
    available_from: (formData.get("available_from") as string) || null,
    is_published: formData.get("is_published") === "on",
    contact_info,
  };
}

export async function createToLet(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const fields = extractFields(formData);
  const imageFile = formData.get("image") as File | null;

  let image_url: string | null = null;
  if (imageFile && imageFile.size > 0) {
    image_url = await uploadImage(supabase, imageFile);
  }

  const slug = `${slugify(fields.title)}-${Date.now().toString(36)}`;

  const { error } = await supabase.from("to_lets").insert({
    ...fields,
    slug,
    image_url,
    author_id: user.id,
  });

  if (error) {
    redirect(`/admin/dashboard/tolet/new?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/dashboard/tolet");
  redirect("/admin/dashboard/tolet");
}

export async function updateToLet(id: string, formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const fields = extractFields(formData);
  const imageFile = formData.get("image") as File | null;

  const updates: Record<string, unknown> = { ...fields };
  if (imageFile && imageFile.size > 0) {
    updates.image_url = await uploadImage(supabase, imageFile);
  }

  const { error } = await supabase.from("to_lets").update(updates).eq("id", id);

  if (error) {
    redirect(
      `/admin/dashboard/tolet/edit/${id}?error=${encodeURIComponent(error.message)}`
    );
  }

  revalidatePath("/admin/dashboard/tolet");
  redirect("/admin/dashboard/tolet");
}

export async function deleteToLet(id: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  await supabase.from("to_lets").delete().eq("id", id);
  revalidatePath("/admin/dashboard/tolet");
  redirect("/admin/dashboard/tolet");
}