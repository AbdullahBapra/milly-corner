import React, { useState } from "react";
import { AnimatedTooltipPreview } from "../AnimatedTooltipPreview";
import { ArrowRight, ArrowLeft } from "lucide-react";


export const testimonials = [
  {
    name: "Abdullah Shah",
    role: "President Of XYZ",
    text1:
      "It is a long established fact that a reader  t is a long established fact that a reader will be distracted by the readable content will be distracted by the readable content t is a long established fact that a reader will be distracted by the readable content...",
    text2:
      "It is a long established fact that a reader will be distracted...",
  },
  {
    name: "John Doe",
    role: "CEO at Alpha",
    text1:
      "Lorem ipsum dolor sit amet, consectetur t is a t is a long established fact that a reader will be distracted by the readable content long established fact that a reader will be distracted by the readable content adipiscing elit...",
    text2:
      "Lorem ipsum is used because it has a more normal distribution...",
  },
  {
    name: "Sarah Connor",
    role: "Product Manager",
    text1:
      "Readable content helps users understand the  t is a long  t is a long established fact that a reader will be distracted by the readable content established fact that a reader will be distracted by the readable content layout...",
    text2:
      "Even more readable than random text...",
  },
  // Add more testimonials if needed
];


export default function Testimonial() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const t = testimonials[current];

  return (
 <div
  className="w-full min-h-screen bg-cover bg-center"
  style={{ backgroundImage: "url('/testimonial.png')" }}
>
  <div className="flex flex-col justify-center items-center pt-8 sm:pt-12 md:pt-16 px-4 sm:px-10 md:px-20 lg:px-42">
    <h1
      style={{ fontFamily: "Glorify DEMO" }}
      className="text-3xl sm:text-4xl md:text-5xl text-white text-center"
    >
      Some of our clients from <br className="hidden md:inline" /> different industries!
    </h1>
  </div>

  {/* Avatar Row */}
  <div className="flex mt-4 sm:mt-6 justify-center flex-wrap">
    <AnimatedTooltipPreview />
  </div>

  {/* Testimonial Box */}
  <div className="w-full max-w-[480px] text-white flex flex-col mx-auto mt-4 sm:mt-6 px-4 sm:px-0 pb-4">
    <h3 className="mt-4 text-base leading-relaxed">{t.text1}</h3>
    <h4 className="mt-4 text-sm leading-relaxed opacity-80">{t.text2}</h4>

    <div className="flex flex-col sm:flex-row justify-between items-center mt-5 gap-4 sm:gap-0">
      <div className="text-center sm:text-left">
        <h1
          style={{ fontFamily: "Glorify DEMO" }}
          className="text-xl sm:text-2xl font-semibold"
        >
          {t.name}
        </h1>
        <p className="text-sm opacity-80">{t.role}</p>
      </div>

      {/* Buttons */}
      <div className="flex items-center">
        <button
          onClick={prevSlide}
          className="p-2 rounded-full border border-white/40 hover:bg-white/10 transition mr-3"
        >
          <ArrowLeft />
        </button>
        <button
          onClick={nextSlide}
          className="p-2 rounded-full border border-white/40 hover:bg-white/10 transition"
        >
          <ArrowRight />
        </button>
      </div>
    </div>
  </div>
</div>
  );
}
