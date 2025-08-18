import { supabase } from "@/lib/supabase";

export default async function Vendor({ params }: { params: { id: string } }) {
  const { data: v, error } = await supabase
    .from("vendors")
    .select("*")
    .eq("id", params.id)
    .single();

  if (error || !v) return <main className="p-6">Vendor not found.</main>;

  return (
    <main className="p-6 space-y-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={v.cover_image_url ?? ""} className="h-56 w-full object-cover rounded-xl" alt="" />
      <h1 className="text-2xl font-semibold">{v.name}</h1>
      <p className="opacity-80">{v.about}</p>
      <div className="text-sm opacity-70">Category: {v.category_slug} • City: {v.city}</div>

      <section className="pt-2">
        <h2 className="font-medium mb-1">Contact (login-gated later)</h2>
        <div className="text-sm">
          Instagram: {v.instagram ?? "—"}<br/>
          Phone: {v.phone ?? "—"}<br/>
          Website: {v.website ?? "—"}
        </div>
      </section>
    </main>
  );
}
