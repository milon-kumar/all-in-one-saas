"use client";

import { deleteCategory } from "@/app/admin/dashboard/categories/category-actions";
import { Button } from "@/components/ui/button";

export default function DeleteCategoryButton({
  id,
  label,
  confirmMessage,
}: {
  id: string;
  label: string;
  confirmMessage: string;
}) {
  return (
    <form
      action={deleteCategory.bind(null, id)}
      onSubmit={(e) => {
        if (!confirm(confirmMessage)) e.preventDefault();
      }}
    >
      <Button type="submit" variant="destructive" size="sm">
        {label}
      </Button>
    </form>
  );
}