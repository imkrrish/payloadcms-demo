import { Footer, Header } from "@/types/payload-types";
import axios from "axios";

const CMS_URL = process.env.NEXT_PUBLIC_CMS_URL;

export async function fetchHeader(locale = "en"): Promise<Header> {
  const res = await axios.get(`${CMS_URL}/api/globals/header`, {
    params: {
      locale,
      draft: false,
    },
    headers: {
      "Cache-Control": "no-cache",
    },
  });

  return res.data;
}

export async function fetchFooter(locale = "en"): Promise<Footer> {
  const res = await axios.get(`${CMS_URL}/api/globals/footer`, {
    params: {
      locale,
      draft: false,
    },
    headers: {
      "Cache-Control": "no-cache",
    },
  });

  return res.data;
}
