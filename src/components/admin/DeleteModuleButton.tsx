"use client";

import { deleteModule } from "@/app/admin/dashboard/modules/module-actions";
import { Button } from "@/components/ui/button";

export default function DeleteModuleButton({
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
      action={deleteModule.bind(null, id)}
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