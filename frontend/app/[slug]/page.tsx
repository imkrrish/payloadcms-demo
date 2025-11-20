import { fetchPage } from "@/lib/cms";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic"; // important for live preview (no caching)

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams?: {
    locale?: string;
    draft?: string;
  };
};

export default async function Page({ params, searchParams }: PageProps) {
  const { slug } = await params;

  const locale =
    searchParams?.locale ?? process.env.NEXT_PUBLIC_DEFAULT_LOCALE ?? "en";
  const draft = searchParams?.draft === "false" ? false : true; // default to draft=true for preview

  try {
    const page = await fetchPage({ slug, locale, draft });

    return (
      <main className="min-h-screen p-6">
        <h1 className="text-2xl font-bold mb-4">
          Page from CMS: {page?.title ?? slug}
        </h1>
        <p className="mb-4 text-sm text-gray-600">
          slug: <code>{slug}</code> | locale: <code>{locale}</code> | draft:{" "}
          <code>{String(draft)}</code>
        </p>
        <pre className="text-xs bg-gray-100 rounded p-4 overflow-x-auto">
          {JSON.stringify(page, null, 2)}
        </pre>
      </main>
    );
  } catch (err) {
    console.error(err);
    notFound();
  }
}
