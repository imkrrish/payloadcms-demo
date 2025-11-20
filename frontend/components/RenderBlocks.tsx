import HeroSection from "@/components/blocks/Hero";
import FeatureSection from "@/components/blocks/Feature";
import TestimonialSection from "@/components/blocks/Testimonial";
import CtaSection from "@/components/blocks/Cta";
import { Page } from "@/types/payload-types";

export type LayoutBlock = NonNullable<Page["layout"]>[number];

/* eslint-disable @typescript-eslint/no-explicit-any */
const blockComponents: Record<LayoutBlock["blockType"], any> = {
  HeroBlock: HeroSection,
  FeatureBlock: FeatureSection,
  TestimonialBlock: TestimonialSection,
  ctaBlock: CtaSection,
};

export default function RenderBlocks({ layout }: { layout: Page["layout"] }) {
  if (!layout || layout.length === 0) return null;

  return (
    <>
      {layout.map((block, index) => {
        const BlockComponent = blockComponents[block.blockType];
        if (!BlockComponent) return null;
        return <BlockComponent key={block.id || index} {...block} />;
      })}
    </>
  );
}
