"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";

const LOCALES = [
  { code: "en", label: "English" },
  { code: "hi", label: "Hindi" },
];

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
    <select
      value={currentLocale}
      onChange={(e) => handleChange(e.target.value)}
      className="border rounded-md px-2 py-1 text-sm bg-white"
    >
      {LOCALES.map((loc) => (
        <option key={loc.code} value={loc.code}>
          {loc.label}
        </option>
      ))}
    </select>
  );
}
