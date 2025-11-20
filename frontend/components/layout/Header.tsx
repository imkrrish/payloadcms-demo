"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Header as HeaderType } from "@/types/payload-types";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Header({ data }: { data: HeaderType }) {
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const logoUrl =
    data?.logo && typeof data.logo !== "string" && "url" in data.logo
      ? data.logo.url
      : null;

  return (
    <header
      className={cn(
        "w-full transition-all border-b bg-white z-50",
        sticky ? "shadow-sm" : ""
      )}
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          {logoUrl && (
            <Image
              src={logoUrl}
              alt="Logo"
              width={120}
              height={40}
              className="object-contain"
            />
          )}
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-6 text-sm font-medium">
          {data?.navigation?.map((nav, i) => {
            const label = nav?.label;
            const href =
              nav.linkType === "page"
                ? `/${
                    nav.internalPage &&
                    typeof nav.internalPage !== "string" &&
                    "slug" in nav.internalPage
                      ? nav.internalPage.slug
                      : ""
                  }`
                : nav.externalURL;

            return (
              <Link key={i} href={href || "#"} className="hover:underline">
                {label}
              </Link>
            );
          })}
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  );
}
