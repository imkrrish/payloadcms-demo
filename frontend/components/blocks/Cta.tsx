import { Button } from "@/components/ui/button";
import { Page } from "@/types/payload-types";

export type CtaBlockType = Extract<
  NonNullable<Page["layout"]>[number],
  { blockType: "CtaBlock" }
>;

export default function CtaSection(props: CtaBlockType) {
  const { headline, subtext, button: buttonProp } = props;

  const ButtonsGroup = Array.isArray(buttonProp) ? buttonProp : [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const primaryBtn = ButtonsGroup.length > 0 ? (ButtonsGroup[0] as any) : null;

  return (
    <section className="w-full py-20 md:py-28 bg-neutral-50">
      <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
        {/* Headline */}
        <h2 className="text-3xl md:text-4xl font-semibold mb-4">{headline}</h2>

        {/* Subtext */}
        {subtext && (
          <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
            {subtext}
          </p>
        )}

        {/* CTA Button */}
        {primaryBtn?.text && (
          <Button
            asChild
            size="lg"
            variant={primaryBtn.style === "secondary" ? "outline" : "default"}
            className="px-8 py-6 rounded-xl shadow-sm hover:shadow-md transition-all"
          >
            <a href={primaryBtn.link || "#"}>{primaryBtn.text}</a>
          </Button>
        )}
      </div>
    </section>
  );
}
