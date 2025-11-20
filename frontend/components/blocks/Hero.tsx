import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { Page } from "@/types/payload-types";
import Image from "next/image";
import { Badge } from "../ui/badge";

export type HeroBlockType = Extract<
  NonNullable<Page["layout"]>[number],
  { blockType: "HeroBlock" }
>;

export default function HeroSection(props: HeroBlockType) {
  const { heading, subheading, image, ctaButton } = props;

  const imageUrl =
    image && typeof image !== "string" && "url" in image
      ? image.url
      : "/placeholder.svg";

  const altText =
    image && typeof image !== "string" && "alt" in image
      ? image.alt
      : "Hero image";

  return (
    <div className="min-h-[calc(100vh-4rem)] w-full flex items-center justify-center overflow-hidden border-b border-accent">
      <div className="max-w-(--breakpoint-xl) w-full flex flex-col lg:flex-row mx-auto items-center justify-between gap-y-14 gap-x-10 px-6 py-12 lg:py-0">
        <div className="max-w-xl">
          <Badge className="rounded-full py-1 border-none">
            Just released v1.0.0
          </Badge>
          <h1 className="mt-6 max-w-[20ch] text-3xl xs:text-4xl sm:text-5xl lg:text-[2.75rem] xl:text-5xl font-bold leading-[1.2]! tracking-tight">
            {heading || "Your heading goes here"}
          </h1>
          {subheading && (
            <p className="mt-6 max-w-[60ch] xs:text-lg">{subheading}</p>
          )}
          <div className="mt-12 flex flex-col sm:flex-row items-center gap-4">
            {ctaButton && (
              <Button
                size="lg"
                className="w-full sm:w-auto rounded-full text-base"
              >
                {ctaButton.text} <ArrowUpRight className="h-5! w-5!" />
              </Button>
            )}
          </div>
        </div>
        <div className="relative lg:max-w-lg xl:max-w-xl w-full bg-accent rounded-xl aspect-square">
          <Image
            src={imageUrl || "/placeholder.svg"}
            fill
            alt={altText}
            className="object-cover rounded-xl"
          />
        </div>
      </div>
    </div>
  );
}
