"use client";
import { Carousel as Carousell } from "@material-tailwind/react";
import Image from "next/image";

const images = [
  "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2560&q=80",
  "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2940&q=80",
  "https://images.unsplash.com/photo-1518623489648-a173ef7824f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2762&q=80",
];

export function Carousel() {
  return (
    <Carousell className="rounded-xl h-[300px] md:h-[500px]">
      {images.map((src, index) => (
        <div key={index} className="relative h-full w-full">
          <Image
            src={src}
            alt={`carousel image ${index + 1}`}
            fill
            className="object-cover rounded-xl"
            priority
          />
        </div>
      ))}
    </Carousell>
  );
}
