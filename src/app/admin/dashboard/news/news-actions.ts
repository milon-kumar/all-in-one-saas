"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { slugify } from "@/lib/slugify";

async function uploadCoverImage(
  supabase: Awaited<ReturnType<typeof createClient>>,
  file: File
): Promise<string | null> {
  if (!file || file.size === 0) return null;

  const ext = file.name.split(".").pop();
  const path = `${crypto.randomUUID()}.${ext}`;

  const { error } = await supabase.storage
    .from("news-images")
    .upload(path, file, { upsert: false });

  if (error) throw new Error(`ছবি আপলোড ব্যর্থ: ${error.message}`);

  const { data } = supabase.storage.from("news-images").getPublicUrl(path);
  return data.publicUrl;
}

export async function createNews(formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const title = formData.get("title") as string;
  const excerpt = formData.get("excerpt") as string;
  const content = formData.get("content") as string;
  const category_id = (formData.get("category_id") as string) || null;
  const is_published = formData.get("is_published") === "on";
  const coverFile = formData.get("cover_image") as File | null;

  let cover_image_url: string | null = null;
  if (coverFile && coverFile.size > 0) {
    cover_image_url = await uploadCoverImage(supabase, coverFile);
  }

  const slug = `${slugify(title)}-${Date.now().toString(36)}`;

  const { error } = await supabase.from("news").insert({
    title,
    slug,
    excerpt,
    content,
    category_id,
    is_published,
    cover_image_url,
    author_id: user.id,
  });

  if (error) {
    redirect(`/admin/dashboard/new?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/", "layout");
  redirect("/admin/dashboard");
}

export async function updateNews(id: string, formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const title = formData.get("title") as string;
  const excerpt = formData.get("excerpt") as string;
  const content = formData.get("content") as string;
  const category_id = (formData.get("category_id") as string) || null;
  const is_published = formData.get("is_published") === "on";
  const coverFile = formData.get("cover_image") as File | null;

  const updates: Record<string, unknown> = {
    title,
    excerpt,
    content,
    category_id,
    is_published,
  };

  if (coverFile && coverFile.size > 0) {
    updates.cover_image_url = await uploadCoverImage(supabase, coverFile);
  }

  const { error } = await supabase.from("news").update(updates).eq("id", id);

  if (error) {
    redirect(`/admin/dashboard/edit/${id}?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/", "layout");
  redirect("/admin/dashboard");
}

// আগের deleteNews ফাংশনটা এখানেই থাকবে (মুছো না)
export async function deleteNews(id: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  await supabase.from("news").delete().eq("id", id);
  revalidatePath("/", "layout");
  redirect("/admin/dashboard");
}