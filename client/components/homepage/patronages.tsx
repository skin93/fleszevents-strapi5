"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Patronage } from "@/lib/interfaces";
import Image from "strapi-next-image";
import Section from "../ui/custom/section";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type Props = {
  patronages: Patronage[];
};

export function Patronages({ patronages }: Props) {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: false }),
  );

  return (
    <Section ariaLabel="Promo events">
      <h2 className="scroll-m-20 text-2xl font-extrabold tracking-tight lg:text-3xl mt-0 mb-6 uppercase">
        PATRONAT I WSPÓŁPRACA
      </h2>
      <Carousel
        plugins={[plugin.current]}
        className="w-full"
        opts={{
          align: "center",
          loop: true,
        }}
      >
        <CarouselContent>
          {patronages?.map((patronage) => (
            <CarouselItem
              key={patronage.documentId}
              className="basis basis-1/3 md:basis-1/4 lg:basis-1/5"
            >
              <Tooltip>
                <TooltipTrigger>
                  <Card className="border-none">
                    <CardContent className="flex items-center justify-center p-0">
                      <Image
                        src={patronage.cover}
                        alt={patronage.cover.alternativeText}
                        sizes="(min-width: 1280px) 212px, (min-width: 1024px) 160px, (min-width: 768px) 295px, (min-width: 640px) 231px, calc(47.22vw - 81px)"
                        priority
                        style={{ objectFit: "cover" }}
                        className="rounded-sm aspect-[3/2]"
                      />
                    </CardContent>
                  </Card>
                </TooltipTrigger>
                <TooltipContent>
                  <h4 className="text-background font-bold text-sm">
                    {patronage.name}
                  </h4>
                </TooltipContent>
              </Tooltip>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </Section>
  );
}
