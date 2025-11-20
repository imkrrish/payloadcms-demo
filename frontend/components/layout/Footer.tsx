import { Footer as FooterType } from "@/types/payload-types";

export default function Footer({ data }: { data: FooterType }) {
  return (
    <footer className="bg-neutral-950 text-neutral-200 py-10 mt-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {data?.columnLinks?.map((column, index) => (
            <div key={index}>
              <h4 className="font-semibold mb-4">{column.columnTitle}</h4>
              <ul className="space-y-2 text-sm">
                {column.links?.map((link, i) => (
                  <li key={i}>
                    <a href={link.url} className="hover:underline">
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-neutral-800 pt-6 text-sm">
          <p>
            {data?.copyright?.replace(
              "${currentYear}",
              new Date().getFullYear().toString()
            )}
          </p>

          <div className="flex gap-4">
            {data?.socialLinks?.map((social, i) => (
              <a
                key={i}
                href={social.url}
                target="_blank"
                className="hover:opacity-80"
              >
                {social.platform}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
