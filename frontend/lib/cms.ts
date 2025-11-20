import axios from "axios";

const CMS_URL = process.env.NEXT_PUBLIC_CMS_URL;

if (!CMS_URL) {
  throw new Error("NEXT_PUBLIC_CMS_URL is not set");
}

export type FetchPageOptions = {
  slug: string;
  locale?: string;
  draft?: boolean;
};

export async function fetchPage({
  slug,
  locale = "en",
  draft = true,
}: FetchPageOptions) {
  const params = new URLSearchParams({
    slug,
    locale,
    draft: draft ? "true" : "false",
  });

  const url = `${CMS_URL}/api/preview?${params.toString()}`;

  const res = await axios.get(url, {
    headers: draft
      ? {
          "Cache-Control": "no-cache",
          Pragma: "no-cache",
        }
      : {},
    validateStatus: () => true,
  });

  if (res.status === 404) {
    throw new Error("Page not found");
  }

  if (res.status >= 400) {
    console.error("CMS error:", res.data);
    throw new Error("Failed to fetch page from CMS");
  }

  return res.data.page;
}
