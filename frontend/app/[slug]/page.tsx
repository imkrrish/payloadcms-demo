import RenderBlocks from "@/components/RenderBlocks";
import { fetchPage } from "@/lib/cms";
import { Metadata } from "next";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic"; // important for live preview (no caching)

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{
    locale?: string;
    draft?: string;
  }>;
};

export async function generateMetadata({
  params,
  searchParams,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const searchParamsResolved = await searchParams;
  const locale =
    searchParamsResolved?.locale ??
    process.env.NEXT_PUBLIC_DEFAULT_LOCALE ??
    "en";

  const page = await fetchPage({ slug, locale, draft: false });

  const title = page?.meta?.metaTitle || page?.title || "Restroworks";
  const description = page?.meta?.metaDescription || "";
  const ogImage =
    page?.meta?.openGraphImage && typeof page.meta.openGraphImage !== "string"
      ? page.meta.openGraphImage.url
      : null;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: ogImage ? [ogImage] : [],
      url: `${process.env.NEXT_PUBLIC_SITE_URL}/${slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage ? [ogImage] : [],
    },
  };
}

export default async function Page({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const searchParamsResolved = await searchParams;

  const locale =
    searchParamsResolved?.locale ??
    process.env.NEXT_PUBLIC_DEFAULT_LOCALE ??
    "en";

  const draft = searchParamsResolved?.draft === "true" ? true : false; // default to draft=true for preview

  try {
    const page = await fetchPage({ slug, locale, draft });

    return (
      <main className="min-h-screen">
        <RenderBlocks layout={page?.layout} />
      </main>
    );
  } catch (err) {
    console.error(err);
    notFound();
  }
}
