import { Footer as FooterType } from "@/types/payload-types";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { Logo } from "./Header/logo";

export default function Footer({ data }: { data: FooterType }) {
  return (
    <footer className="mt-12 xs:mt-20 dark bg-background border-t">
      <div className="max-w-(--breakpoint-xl) mx-auto py-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-x-8 gap-y-10 px-6">
        <div className="col-span-full xl:col-span-2">
          {/* Logo */}
          <Logo />
        </div>
        {data?.columnLinks?.map((column) => (
          <div key={column.columnTitle} className="xl:justify-self-end">
            <h6 className="font-semibold text-foreground">
              {column.columnTitle}
            </h6>
            <ul className="mt-6 space-y-4">
              {column.links?.map((link) => (
                <li key={link.text}>
                  <Link
                    href={link.url}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {link.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Separator />
      <div className="max-w-(--breakpoint-xl) mx-auto py-8 flex flex-col-reverse sm:flex-row items-center justify-between gap-x-2 gap-y-5 px-6">
        {/* Copyright */}
        <span className="text-muted-foreground text-center xs:text-start">
          {data?.copyright?.replace(
            "${currentYear}",
            new Date().getFullYear().toString()
          )}
        </span>

        <div className="flex items-center gap-5 text-muted-foreground">
          {data?.socialLinks?.map((social, i) => (
            <Link
              key={i}
              href={social.url}
              target="_blank"
              className="hover:opacity-80"
            >
              {social.platform}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
