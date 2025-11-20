"use client";
import Image from "next/image";
import { Page } from "@/types/payload-types";

export type FeatureBlockType = Extract<
  NonNullable<Page["layout"]>[number],
  { blockType: "FeatureBlock" }
>;
export default function FeatureSection(props: FeatureBlockType) {
  const { heading, subheading, features } = props;
  return (
    <section className="w-full bg-white py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* SECTION HEADINGS */}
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

        {/* FEATURE GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 mt-10">
          {(features || []).map((feat, i) => {
            const iconUrl =
              feat.icon && typeof feat.icon !== "string" && "url" in feat.icon
                ? feat.icon.url
                : null;

            return (
              <div
                key={feat.id || i}
                className="p-6 rounded-2xl border border-neutral-200 hover:shadow-md transition shadow-sm"
              >
                {/* Icon */}
                {iconUrl && (
                  <Image
                    src={iconUrl}
                    alt={feat.title}
                    width={48}
                    height={48}
                    className="mb-5"
                  />
                )}

                {/* Title */}
                <h3 className="text-xl font-semibold mb-3">{feat.title}</h3>

                {/* Description */}
                <p className="text-neutral-600 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
