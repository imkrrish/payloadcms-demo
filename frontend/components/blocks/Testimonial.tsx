import Image from "next/image";
import { Page } from "@/types/payload-types";

export type TestimonialBlockType = Extract<
  NonNullable<Page["layout"]>[number],
  { blockType: "TestimonialBlock" }
>;

export default function TestimonialSection(props: TestimonialBlockType) {
  const { heading, subheading, testimonials } = props;

  return (
    <section className="w-full bg-white py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          {heading && (
            <h2 className="text-3xl md:text-4xl font-semibold mb-4">
              {heading}
            </h2>
          )}

          {subheading && (
            <p className="text-lg text-neutral-600">{subheading}</p>
          )}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {(testimonials || []).map((t, i) => {
            const avatar =
              t.authorImage &&
              typeof t.authorImage !== "string" &&
              "url" in t.authorImage
                ? t.authorImage.url
                : null;

            return (
              <div
                key={t.id || i}
                className="p-8 rounded-2xl border border-neutral-200 shadow-sm hover:shadow-md transition bg-white"
              >
                {/* Quote */}
                <p className="text-neutral-700 text-lg leading-relaxed mb-6 italic">
                  “{t.quote}”
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-4">
                  {avatar ? (
                    <Image
                      src={avatar}
                      alt={t.authorName}
                      width={56}
                      height={56}
                      className="rounded-full object-cover shadow"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-neutral-200" />
                  )}

                  <div>
                    <p className="font-semibold text-neutral-900">
                      {t.authorName}
                    </p>
                    {t.authorTitle && (
                      <p className="text-sm text-neutral-600">
                        {t.authorTitle}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
