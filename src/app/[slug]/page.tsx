import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import ClientSite from "./ClientSite";

export default async function SitePage({ params }: { params: Promise<{ slug: string }> | { slug: string } }) {
  // Support for both Next 14 and Next 15 param structures gracefully
  const resolvedParams = await Promise.resolve(params);
  const slug = resolvedParams.slug;

  const supabase = createClient();

  const { data: site, error } = await supabase
    .from("sites")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !site) {
    console.error("Site not found error:", error);
    notFound();
  }

  return <ClientSite site={site} />;
}
