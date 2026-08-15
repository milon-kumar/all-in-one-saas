import Header from "@/components/Header";
import ViewTracker from "@/components/ViewTracker";
import { createClient } from "@/lib/supabase/server";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import divisions from "@/lib/locations/bd-division";
import districts from "@/lib/locations/bd-district";
import { Phone, Mail, MessageCircle, MapPin, Calendar } from "lucide-react";

export const revalidate = 30;

async function getListing(slug: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("to_lets")
    .select("*, categories(id, name, slug)")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();
  return data;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const listing = await getListing(slug);
  if (!listing) return {};
  return { title: listing.title, description: listing.sub_title ?? undefined };
}

export default async function ToLetDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const listing = await getListing(slug);
  const { t } = await getDictionary();

  if (!listing) notFound();

  const division = divisions.find((d) => d.id === listing.division_id);
  const district = districts.find((d) => d.id === listing.district_id);
  const contact = listing.contact_info || {};

  return (
    <>
      <Header />
      <ViewTracker contentType="tolet" contentId={listing.id} />
      <main className="flex-1">
        <div className="mx-auto max-w-4xl px-4 py-10">
          {listing.categories?.name && (
            <Link
              href={`/category/${listing.categories.slug}`}
              className="inline-block rounded-full bg-emerald-700 px-3 py-1 text-xs font-semibold text-white hover:bg-emerald-800"
            >
              {listing.categories.name}
            </Link>
          )}
          <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
            {listing.title}
          </h1>
          {listing.sub_title && (
            <p className="mt-2 text-lg text-muted-foreground">{listing.sub_title}</p>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            {(district || division) && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                {district?.bn_name}
                {district && division ? ", " : ""}
                {division?.bn_name}
              </span>
            )}
            {listing.available_from && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {t["tolet.field.availableFrom"]}:{" "}
                {new Date(listing.available_from).toLocaleDateString("bn-BD")}
              </span>
            )}
          </div>

          {listing.image_url && (
            <div className="relative mt-6 aspect-video w-full overflow-hidden rounded-2xl bg-muted shadow-md">
              <Image
                src={listing.image_url}
                alt={listing.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
          )}

          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {listing.description && (
              <div
                className="prose prose-sm max-w-none md:col-span-2"
                dangerouslySetInnerHTML={{ __html: listing.description }}
              />
            )}

            <div className="space-y-3 rounded-xl border bg-background p-5 shadow-sm md:col-span-1">
              <h2 className="text-sm font-semibold">{t["tolet.field.contactInfo"]}</h2>

              {contact.phone && (
                <a
                  href={`tel:${contact.phone}`}
                  className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:bg-muted"
                >
                  <Phone className="h-4 w-4 text-emerald-700" />
                  {contact.phone}
                </a>
              )}
              {contact.whatsapp && (
                <a
                  href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:bg-muted"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-700" />
                  {t["tolet.contact.whatsapp"]}
                </a>
              )}
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:bg-muted"
                >
                  <Mail className="h-4 w-4 text-emerald-700" />
                  {contact.email}
                </a>
              )}
              {contact.facebook && (
                <a
                  href={contact.facebook}
                  target="_blank"
                  className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:bg-muted"
                >
                  {/* <Facebook className="h-4 w-4 text-emerald-700" /> */}
                  {t["tolet.contact.facebook"]}
                </a>
              )}

              {/* কাস্টম (ডিফল্টের বাইরের) contact field গুলো */}
              {Object.entries(contact)
                .filter(([key]) => !["phone", "email", "whatsapp", "facebook"].includes(key))
                .map(([key, value]) =>
                  value ? (
                    <div key={key} className="rounded-lg border px-3 py-2 text-sm">
                      <span className="text-xs text-muted-foreground">{key}: </span>
                      {value as string}
                    </div>
                  ) : null
                )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}