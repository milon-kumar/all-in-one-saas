"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import type { ToLetContactInfo } from "@/lib/types";
import type { Locale } from "@/lib/i18n/dictionaries";
import { dictionaries } from "@/lib/i18n/dictionaries";

type CustomField = { key: string; value: string };

export default function ContactInfoEditor({
  defaultValue,
  locale,
}: {
  defaultValue?: ToLetContactInfo;
  locale: Locale;
}) {
  const t = dictionaries[locale];
  const DEFAULT_KEYS = ["phone", "email", "whatsapp", "facebook"] as const;

  const [fixed, setFixed] = useState({
    phone: defaultValue?.phone ?? "",
    email: defaultValue?.email ?? "",
    whatsapp: defaultValue?.whatsapp ?? "",
    facebook: defaultValue?.facebook ?? "",
  });

  // defaultValue এ থাকা যেকোনো এক্সট্রা key (phone/email/whatsapp/facebook ছাড়া)
  // কে শুরুতেই custom field হিসেবে দেখাও
  const [customFields, setCustomFields] = useState<CustomField[]>(() => {
    if (!defaultValue) return [];
    return Object.entries(defaultValue)
      .filter(([key]) => !DEFAULT_KEYS.includes(key as (typeof DEFAULT_KEYS)[number]))
      .map(([key, value]) => ({ key, value: value ?? "" }));
  });

  function buildJson(): ToLetContactInfo {
    const result: ToLetContactInfo = { ...fixed };
    for (const field of customFields) {
      if (field.key.trim()) result[field.key.trim()] = field.value;
    }
    return result;
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact_phone">{t["tolet.field.phone"]}</Label>
          <Input
            id="contact_phone"
            value={fixed.phone}
            onChange={(e) => setFixed((f) => ({ ...f, phone: e.target.value }))}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact_email">{t["tolet.field.email"]}</Label>
          <Input
            id="contact_email"
            type="email"
            value={fixed.email}
            onChange={(e) => setFixed((f) => ({ ...f, email: e.target.value }))}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact_whatsapp">{t["tolet.field.whatsapp"]}</Label>
          <Input
            id="contact_whatsapp"
            value={fixed.whatsapp}
            onChange={(e) => setFixed((f) => ({ ...f, whatsapp: e.target.value }))}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact_facebook">{t["tolet.field.facebook"]}</Label>
          <Input
            id="contact_facebook"
            value={fixed.facebook}
            onChange={(e) => setFixed((f) => ({ ...f, facebook: e.target.value }))}
          />
        </div>
      </div>

      {customFields.length > 0 && (
        <div className="space-y-2">
          {customFields.map((field, index) => (
            <div key={index} className="flex items-end gap-2">
              <div className="flex-1 space-y-1">
                <Label className="text-xs">{t["tolet.field.customFieldName"]}</Label>
                <Input
                  value={field.key}
                  onChange={(e) => {
                    const next = [...customFields];
                    next[index] = { ...next[index], key: e.target.value };
                    setCustomFields(next);
                  }}
                  placeholder="e.g. imo, telegram"
                />
              </div>
              <div className="flex-1 space-y-1">
                <Label className="text-xs">{t["tolet.field.customFieldValue"]}</Label>
                <Input
                  value={field.value}
                  onChange={(e) => {
                    const next = [...customFields];
                    next[index] = { ...next[index], value: e.target.value };
                    setCustomFields(next);
                  }}
                />
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setCustomFields(customFields.filter((_, i) => i !== index))}
                title={t["tolet.field.removeField"]}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => setCustomFields([...customFields, { key: "", value: "" }])}
      >
        <Plus className="mr-1 h-4 w-4" />
        {t["tolet.field.addCustomField"]}
      </Button>

      {/* সব ফিল্ড (ফিক্সড + কাস্টম) একটাই JSON string আকারে hidden input এ যাচ্ছে */}
      <input type="hidden" name="contact_info" value={JSON.stringify(buildJson())} readOnly />
    </div>
  );
}