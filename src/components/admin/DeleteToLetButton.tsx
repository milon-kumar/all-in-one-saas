"use client";

import { deleteToLet } from "@/app/admin/dashboard/tolet/tolet-actions";
import { Button } from "@/components/ui/button";

export default function DeleteToLetButton({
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
      action={deleteToLet.bind(null, id)}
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