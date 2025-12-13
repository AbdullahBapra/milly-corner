"use client";
import Image from "next/image";
import Navbar from "./components/navbar/Navbar";
import { useEffect, useState } from "react";
import Services from "./components/services/Services";
import Process from "./components/process/Process";
import Work from "./components/work/Work";
import Testimonial from "./components/testimonial/Testimonial";
import Question from "./components/question/Question";
import Contact from "./components/contact/Contact";
import Footer from "./components/footer/Footer";


export default function Home() {
  
function AnimatedNumber({ value, duration = 2 }: { value: number; duration?: number }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
      let start = 0;
      const end = value;
      const increment = end / (duration * 60); // assuming 60fps
      const interval = setInterval(() => {
        start += increment;
        if (start >= end) { 
          start = end;
          clearInterval(interval);
        }
        setCount(Math.floor(start));
      }, 1000 / 60); // 60fps
      return () => clearInterval(interval);
    }, [value, duration]);

    return <span>{count}</span>;
  }

  return (
    <> 
    <div id="Home" className="w-full min-h-screen bg-cover bg-center" style={{ backgroundImage: "url('/hero-bg.png')" }}>
  <Navbar />
  {/* Social links: horizontal on small screens, rotated on md+ */}
  <div className="fixed bottom-4 left-1/2 -translate-x-1/2 flex md:hidden items-center gap-4 rounded-full bg-black/50 px-4 py-2 z-50">
    <a
      href="https://linkedin.com/in/yourusername"
      target="_blank"
      rel="noopener noreferrer"
      className="text-[13px] font-light uppercase text-white/85 hover:text-white hover:scale-125 transition-transform duration-300"
    >
      LinkedIn
    </a>
    <span className="text-white/30 font-normal">/</span>
    <a
      href="https://x.com/yourusername"
      target="_blank"
      rel="noopener noreferrer"
      className="text-[13px] font-light uppercase text-white/85 hover:text-white hover:scale-125 transition-transform duration-300"
    >
      X
    </a>
    <span className="text-white/30 font-normal">/</span>
    <a
      href="https://instagram.com/yourusername"
      target="_blank"
      rel="noopener noreferrer"
      className="text-[13px] font-light uppercase text-white/85 hover:text-white hover:scale-125 transition-transform duration-300"
    >
      Instagram
    </a>
    <span className="text-white/30 font-normal">/</span>
    <a
      href="https://instagram.com/yourusername"
      target="_blank"
      rel="noopener noreferrer"
      className="text-[13px] font-light uppercase text-white/85 hover:text-white hover:scale-125 transition-transform duration-300"
    >
      Furrafinity
    </a>
    <span className="text-white/30 font-normal">/</span>
    <a
      href="https://facebook.com/yourusername"
      target="_blank"
      rel="noopener noreferrer"
      className="text-[13px] font-light uppercase text-white/85 hover:text-white hover:scale-125 transition-transform duration-300"
    >
      Facebook
    </a>
  </div>
  <div className="hidden md:block fixed left-18 top-1/2 z-50 -translate-y-1/2 origin-left -rotate-90 mt-54">
    <div className="flex items-center gap-4 rounded-full">
      <a
        href="https://linkedin.com/in/yourusername"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[13px] font-light uppercase text-white/85 hover:text-white hover:scale-125 transition-transform duration-300"
      >
        LinkedIn
      </a>
      <span className="text-white/30 font-normal">/</span>
      <a
        href="https://x.com/yourusername"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[13px] font-light uppercase text-white/85 hover:text-white hover:scale-125 transition-transform duration-300"
      >
        X
      </a>
      <span className="text-white/30 font-normal">/</span>
      <a
        href="https://instagram.com/yourusername"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[13px] font-light uppercase text-white/85 hover:text-white hover:scale-125 transition-transform duration-300"
      >
        Instagram
      </a>
      <span className="text-white/30 font-normal">/</span>
      <a
        href="https://instagram.com/yourusername"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[13px] font-light uppercase text-white/85 hover:text-white hover:scale-125 transition-transform duration-300"
      >
        Furrafinity
      </a>
      <span className="text-white/30 font-normal">/</span>
      <a
        href="https://facebook.com/yourusername"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[13px] font-light uppercase text-white/85 hover:text-white hover:scale-125 transition-transform duration-300"
      >
        Facebook
      </a>
    </div>
  </div>
  <div className="ml-4 md:ml-56 mt-12 md:mt-24 px-4 md:px-0">
    <h1 className="text-4xl md:text-6xl text-white" style={{ fontFamily: "Glorify DEMO" }}>
      Transforming{" "}
      <span
        style={{
          WebkitTextStroke: "0.5px white",
          WebkitTextFillColor: "transparent",
          display: "inline-block",
        }}
      >
        ideas
      </span>
      <br />
      Digitally
    </h1>
    <div className="flex gap-6 mt-6"></div>
    <div className="flex flex-col md:flex-row gap-4 md:gap-8 mt-6">
      <img src="artwork1.jpg" alt="" className="h-48 md:h-74 w-full md:w-74" />
      <img src="artwork2.jpg" alt="" className="h-48 md:h-74 w-full md:w-82 relative top-0 md:-top-20" />
      <img src="artwork3.jpg" alt="" className="h-48 md:h-74 w-full md:w-82 relative top-0 md:-top-34" />
    </div>
    <div className="flex flex-col md:flex-row justify-center md:justify-end mr-0 md:mr-70 gap-8 md:gap-32 mt-8 md:mt-0">
      <div className="w-28 h-28 flex items-center justify-center relative top-0 md:-top-12 animate-spin-slow shadow-lg mx-auto md:mx-0">
        {/* SVG for circular text */}
        <svg viewBox="0 0 100 100" className="absolute w-full h-full">
          <defs>
            <path
              id="circlePath"
              d="M50,50 m-35,0 a35,35 0 1,1 70,0 a35,35 0 1,1 -70,0"
            />
          </defs>
          <text fill="white" fontSize="6" fontWeight="bold">
            <textPath href="#circlePath" startOffset="50%" textAnchor="middle" className="text-lg">
              Get Started - Get Started
            </textPath>
          </text>
        </svg>
        {/* Outer blue circle */}
        <div className="w-28 h-28 bg-[#0466A6] rounded-full flex items-center justify-center shadow-[0_0_20px_4px_rgba(4,102,166,0.7)]">
          {/* Center white circle */}
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
            <span className="text-[#0466A6] text-2xl">↓</span>
          </div>
        </div>
      </div>
      <div style={{ fontFamily: "Glorify DEMO" }} className="relative top-0 md:-top-5 right-0 md:-right-12 text-center md:text-left">
        <h1 className="text-2xl text-white"><AnimatedNumber value={200} />k<span className="text-[#F48029]">+</span></h1>
        <p className="text-md text-white">succes project</p>
      </div>
      <div style={{ fontFamily: "Glorify DEMO" }} className="relative top-0 md:-top-24 text-center md:text-left">
        <h1 className="text-2xl text-white"><AnimatedNumber value={300} /><span className="text-[#F48029]">+</span></h1>
        <p className="text-md text-white">World awards</p>
        <h1 className="text-2xl text-white mt-5"><AnimatedNumber value={95} />% <span className="text-[#F48029]">+</span></h1>
        <p className="text-md text-white ">Satisified client</p>
      </div>
    </div>
  </div>
</div>
    <div className="bg-[#0466A6] w-full h-auto md:h-24 flex items-center justify-center">
  <img src="/Group2.png" alt="" className="p-6 md:p-24 max-w-full h-auto" />
</div>
    <div id="Services"> 
    <Services />
    </div>
    <div id="Process"> 
    <Process />
    </div>
    <div id="Work"> 
    <Work />
    </div>
<div
  style={{ backgroundImage: "url('/question.png')" }}
  className="min-h-[20rem] sm:min-h-[30rem] md:min-h-[42rem] bg-cover bg-center"
>
  <div className="flex flex-col md:flex-row items-start md:items-start gap-6 md:gap-10 pt-6 md:pt-10 px-4 sm:px-10 md:px-20 lg:px-48 pb-6 md:pb-10">
    <h1
      className="text-2xl sm:text-3xl md:text-4xl text-center md:text-left"
      style={{ fontFamily: "Glorify DEMO" }}
    >
      Have a Question?<br /> We’re Here to Help.
    </h1>

    {/* Vertical divider for md+ */}
    <div className="hidden md:block w-[2px] bg-white self-stretch"></div>

    {/* Horizontal divider for mobile/sm */}
    <div className="block md:hidden h-[2px] bg-white w-full"></div>

    <p className="w-full md:w-72 text-center md:text-left text-sm md:text-base">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor...
    </p>

    <button
      onClick={(e) => {
        e.preventDefault();
        const section = document.querySelector("#Process"); // Contact section ID
        section?.scrollIntoView({ behavior: "smooth" });
      }}
      className="bg-[#0466A6] py-2 px-4 cursor-pointer text-white mx-auto md:mx-0"
    >
      Read About us
    </button>
  </div>
</div>
<Testimonial />
<Question />
<div
  style={{ backgroundImage: "url('/question.png')" }}
  className="min-h-[20rem] sm:min-h-[30rem] md:min-h-[42rem] bg-cover bg-center"
>
  <div className="flex flex-col md:flex-row items-start md:items-start gap-6 md:gap-10 pt-6 md:pt-10 px-4 sm:px-10 md:px-20 lg:px-48 pb-6 md:pb-10">
    <h1
      className="text-2xl sm:text-3xl md:text-4xl text-center md:text-left"
      style={{ fontFamily: "Glorify DEMO" }}
    >
      Have a Question?<br /> We’re Here to Help.
    </h1>

    {/* Vertical divider for md+ */}
    <div className="hidden md:block w-[2px] bg-white self-stretch"></div>

    {/* Horizontal divider for mobile/sm */}
    <div className="block md:hidden h-[2px] bg-white w-full"></div>

    <p className="w-full md:w-72 text-center md:text-left text-sm md:text-base">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor...
    </p>

    <button
      onClick={(e) => {
        e.preventDefault();
        const section = document.querySelector("#Process"); // Contact section ID
        section?.scrollIntoView({ behavior: "smooth" });
      }}
      className="bg-[#0466A6] py-2 px-4 cursor-pointer text-white mx-auto md:mx-0"
    >
      Read About us
    </button>
  </div>
</div>
<div id="Contact"> 
<Contact />
</div>
   <div className="bg-[#0466A6] w-full h-auto md:h-24 flex items-center justify-center">
  <img src="/Group2.png" alt="" className="p-6 md:p-24 max-w-full h-auto" />
</div>
 <Footer />
    </>

  );
}