import { supabase } from "@/lib/supabase";
import Link from "next/link";

// (optional) if you want to always render dynamically
export const dynamic = "force-dynamic";

const CATS = [
  { slug: "all", label: "All" },
  { slug: "venues", label: "Venue" },
  { slug: "photographers", label: "Photographer" },
  { slug: "makeup", label: "Makeup" },
  { slug: "dj", label: "DJ" },
  { slug: "dresses_accessories", label: "Dresses & Accessories" },
  { slug: "florists", label: "Florist" },
  { slug: "catering", label: "Caterer" },
  { slug: "planners", label: "Wedding Planner" },
];

export default async function Explore({
  searchParams,
}: {
  // Next.js App Router makes searchParams async in server components
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;        // ✅ await it
  const c = params.c ?? "all";

  let query = supabase
    .from("vendors")
    .select("*")
    .eq("city", "Alexandria")
    .order("is_featured", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(30);

  if (c !== "all") query = query.eq("category_slug", c);

  const { data: vendors, error } = await query;

  if (error) {
    return (
      <main className="p-6 text-red-600">
        DB error: {error.message}
      </main>
    );
  }

  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Explore Vendors</h1>

      <div className="flex flex-wrap gap-2">
        {CATS.map((x) => {
          const href = x.slug === "all" ? "/explore" : `/explore?c=${x.slug}`;
          const active = c === x.slug;
          return (
            <Link
              key={x.slug}
              href={href}
              className={`px-3 py-1 rounded-full border transition ${
                active ? "bg-black text-white" : "hover:bg-zinc-100"
              }`}
            >
              {x.label}
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {(vendors ?? []).map((v) => (
          <Link
            key={v.id}
            href={`/vendor/${v.id}`}
            className="border rounded-xl overflow-hidden hover:shadow"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={v.cover_image_url ?? ""}
              alt={v.name ?? ""}
              className="h-40 w-full object-cover"
            />
            <div className="p-3">
              <div className="font-medium">{v.name}</div>
              <div className="text-sm opacity-70">{v.category_slug}</div>
              <div className="text-sm opacity-70">{v.city}</div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
