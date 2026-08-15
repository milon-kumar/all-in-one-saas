"use client";

import { deleteNews } from "@/app/admin/dashboard/news/news-actions";
import { Button } from "@/components/ui/button";

export default function DeleteNewsButton({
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
      action={deleteNews.bind(null, id)}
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