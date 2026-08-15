"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { slugify } from "@/lib/slugify";

export async function createCategory(formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const name = formData.get("name") as string;
  const rawSlug = (formData.get("slug") as string)?.trim();
  const module_id = (formData.get("module_id") as string) || null;

  const slug = rawSlug ? slugify(rawSlug) : slugify(name);

  const { error } = await supabase.from("categories").insert({
    name,
    slug,
    module_id,
  });

  if (error) {
    redirect(
      `/admin/dashboard/categories/new?error=${encodeURIComponent(error.message)}`
    );
  }

  revalidatePath("/admin/dashboard/categories");
  revalidatePath("/", "layout"); // public site-এর Header-এও category list আছে
  redirect("/admin/dashboard/categories");
}

export async function updateCategory(id: string, formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const name = formData.get("name") as string;
  const rawSlug = (formData.get("slug") as string)?.trim();
  const module_id = (formData.get("module_id") as string) || null;

  const { error } = await supabase
    .from("categories")
    .update({
      name,
      slug: rawSlug ? slugify(rawSlug) : slugify(name),
      module_id,
    })
    .eq("id", id);

  if (error) {
    redirect(
      `/admin/dashboard/categories/edit/${id}?error=${encodeURIComponent(error.message)}`
    );
  }

  revalidatePath("/admin/dashboard/categories");
  revalidatePath("/", "layout");
  redirect("/admin/dashboard/categories");
}

export async function deleteCategory(id: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { error } = await supabase.from("categories").delete().eq("id", id);

  // news টেবিলের category_id foreign key "on delete set null" করা আছে,
  // তাই এই delete নিরাপদ — সংশ্লিষ্ট news মুছে যাবে না
  if (error) {
    redirect(
      `/admin/dashboard/categories?error=${encodeURIComponent(error.message)}`
    );
  }

  revalidatePath("/admin/dashboard/categories");
  revalidatePath("/", "layout");
  redirect("/admin/dashboard/categories");
}