"use client";
import { Button } from "./ui/button";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

// const LOCALES = [
//   { code: "en", label: "English" },
//   { code: "hi", label: "Hindi" },
// ];

export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentLocale = searchParams.get("locale") || "en";

  function handleChange(newLocale: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("locale", newLocale);

    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => handleChange(currentLocale === "en" ? "hi" : "en")}
    >
      {currentLocale || "en"}
    </Button>
  );
}
