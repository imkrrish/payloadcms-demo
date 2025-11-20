import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Page } from "@/types/payload-types";

export type HeroBlockType = Extract<
  NonNullable<Page["layout"]>[number],
  { blockType: "HeroBlock" }
>;

export default function HeroSection(props: HeroBlockType) {
  const { heading, subheading, image, ctaButton } = props;

  const imageUrl =
    image && typeof image !== "string" && "url" in image ? image.url : null;

  const altText =
    image && typeof image !== "string" && "alt" in image
      ? image.alt
      : "Hero image";

  return (
    <section className="w-full py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* LEFT TEXT AREA */}
        <div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight mb-6">
            {heading || "Your heading goes here"}
          </h1>

          {subheading && (
            <p className="text-lg md:text-xl text-neutral-600 leading-relaxed mb-8 max-w-lg">
              {subheading}
            </p>
          )}

          {ctaButton?.text && (
            <Button
              size="lg"
              asChild
              className="px-8 py-6 text-base rounded-xl shadow-sm hover:shadow-md transition-all"
            >
              <a href={ctaButton.link || "#"}>{ctaButton.text}</a>
            </Button>
          )}
        </div>

        {/* RIGHT IMAGE AREA */}
        <div className="flex justify-center md:justify-end">
          {imageUrl ? (
            <div className="w-full max-w-lg">
              <Image
                src={imageUrl}
                alt={altText}
                width={800}
                height={600}
                className="rounded-2xl shadow-lg object-cover w-full h-auto"
                priority
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
