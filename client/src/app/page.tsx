"use client";
import { Carousel } from "@/components/Carousel";
import { Button } from "@material-tailwind/react";
export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold underline">Hello world!</h1>;
      <Button>Hello.</Button>
      <Carousel />
    </div>
  );
}
