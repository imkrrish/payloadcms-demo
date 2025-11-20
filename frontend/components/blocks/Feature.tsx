"use client";
import Image from "next/image";
import { Page } from "@/types/payload-types";
import { Card, CardContent, CardHeader } from "../ui/card";

export type FeatureBlockType = Extract<
  NonNullable<Page["layout"]>[number],
  { blockType: "FeatureBlock" }
>;

export default function FeatureSection(props: FeatureBlockType) {
  const { heading, subheading, features } = props;

  return (
    <div
      id="features"
      className="max-w-(--breakpoint-xl) mx-auto w-full py-12 xs:py-20 px-6"
    >
      {heading && (
        <h2 className="text-3xl xs:text-4xl md:text-5xl md:leading-14 font-bold tracking-tight sm:max-w-xl sm:text-center sm:mx-auto">
          {heading}
        </h2>
      )}
      {subheading && (
        <p className="text-lg text-neutral-600 text-center">{subheading}</p>
      )}
      <div className="mt-8 xs:mt-14 w-full mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
        {(features || []).map((feature) => {
          const iconUrl =
            feature.icon &&
            typeof feature.icon !== "string" &&
            "url" in feature.icon
              ? feature.icon.url
              : null;

          return (
            <Card
              key={feature.title}
              className="flex flex-col border rounded-xl overflow-hidden shadow-none"
            >
              <CardHeader>
                {iconUrl && (
                  <Image
                    src={iconUrl}
                    alt={feature.title}
                    width={48}
                    height={48}
                  />
                )}
                <h4 className="mt-3! text-xl font-bold tracking-tight">
                  {feature.title}
                </h4>
                <p className="mt-1 text-muted-foreground text-sm xs:text-[17px]">
                  {feature.description}
                </p>
              </CardHeader>
              <CardContent className="mt-auto px-0 pb-0">
                <div className="bg-muted h-52 ml-6 rounded-tl-xl" />
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
