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
    <div
      id="cta"
      className="w-full max-w-(--breakpoint-xl) mx-auto py-6 xs:py-12 px-6"
    >
      <div className="container w-full mx-auto">
        <div className="mb-8 bg-accent rounded-xl py-8 px-6 sm:py-6 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">
            {headline}
          </h2>
          {subtext && (
            <p className="text-lg text-gray-500 mb-4 max-w-2xl mx-auto">
              {subtext}
            </p>
          )}
          {primaryBtn?.text && (
            <Button
              size="lg"
              variant={primaryBtn.style === "secondary" ? "outline" : "default"}
              className="w-full sm:w-auto rounded-full text-base"
            >
              <a href={primaryBtn.link || "#"}>{primaryBtn.text}</a>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
