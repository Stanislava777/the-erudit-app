import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center gap-6 px-6">
      <h1 className="font-display text-display-2 text-pomona">Vertex</h1>
      <p className="text-body-lg text-neutral-600">The Vertex learning platform.</p>
      <Link href="/design-system" className="w-fit rounded-md border border-primary-500 px-4 py-3 font-medium text-primary-700 hover:bg-primary-100">
        View design system
      </Link>
    </main>
  );
}
