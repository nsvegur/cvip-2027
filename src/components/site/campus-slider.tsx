"use client";

import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const slides = [
  { src: "/images/campus-entrance.jpg", alt: "IIT Indore main entrance at twilight" },
  { src: "/images/lrc-facade.jpg", alt: "Learning Resource Centre facade" },
  { src: "/images/lrc-reflections.jpg", alt: "Learning Resource Centre reflected in the campus pond" },
  { src: "/images/admin-building.jpg", alt: "Administration building at sunset" },
  { src: "/images/nalanda.jpg", alt: "Nalanda Auditorium" },
  { src: "/images/auditorium.jpg", alt: "Auditorium with curved seating" },
  { src: "/images/pod.jpg", alt: "Residential PODs reflected in water" },
];

export function CampusSlider() {
  return (
    <Carousel
      opts={{ loop: true }}
      plugins={[Autoplay({ delay: 4500, stopOnInteraction: true })]}
      className="overflow-hidden rounded-2xl shadow-xl ring-1 ring-white/15"
      aria-label="IIT Indore campus photos"
    >
      <CarouselContent>
        {slides.map((s, i) => (
          <CarouselItem key={s.src}>
            <div className="relative aspect-[4/3]">
              <Image
                src={s.src}
                alt={s.alt}
                fill
                sizes="(min-width:1024px) 40vw, 90vw"
                className="object-cover"
                priority={i === 0}
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselDots count={slides.length} className="absolute inset-x-0 bottom-4" />
    </Carousel>
  );
}
