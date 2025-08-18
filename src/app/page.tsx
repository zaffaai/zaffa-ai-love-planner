import Link from "next/link";

export default function Home() {
  return (
    <main className="p-10 space-y-6">
      <h1 className="text-3xl font-bold">Zaffa AI (local)</h1>
      <Link href="/explore" className="inline-block px-4 py-2 rounded-lg border hover:bg-black hover:text-white">
        Explore Vendors
      </Link>
    </main>
  );
}
