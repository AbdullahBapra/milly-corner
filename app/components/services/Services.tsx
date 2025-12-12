import React from 'react'

export default function Services() {
  return (
 <div
  className="w-full min-h-screen bg-cover bg-center"
  style={{ backgroundImage: "url('/services-bg.png')" }}
>
  <div className="flex flex-col md:flex-row justify-between pt-8 sm:pt-12 md:pt-16 px-4 sm:px-10 md:px-42">
    <h1
      className="text-3xl sm:text-4xl text-white"
      style={{ fontFamily: "Glorify DEMO" }}
    >
      Delivering Excellence in <br />
      Every{" "}
      <span
        style={{
          WebkitTextStroke: "0.5px white",
          WebkitTextFillColor: "transparent",
          display: "inline-block",
        }}
      >
        Services
      </span>
    </h1>
    <p className="w-full md:w-[500px] text-xs sm:text-sm mt-4 md:mt-0">
      Lorem ipsum dolor sit psum dolor sit amet, um dolor sit psum dolor sit amet,consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna incididunt
    </p>
  </div>
  <div className="flex flex-col md:flex-row gap-4 sm:gap-6 px-4 sm:px-10 md:px-42 mt-6 sm:mt-8 md:pb-[72px]">
    <div className="">
      <div className="text-center relative top-0 md:top-10">
        <h1 className="text-3xl sm:text-4xl" style={{ fontFamily: "Glorify DEMO" }}>
          LOGO
        </h1>
        <h3
          style={{
            WebkitTextStroke: "0.5px white",
            WebkitTextFillColor: "transparent",
            display: "inline-block",
          }}
          className="text-5xl sm:text-7xl"
        >
          01
        </h3>
      </div>
      <img
        src="/artwork1.jpg"
        alt="LOGO artwork"
        className="h-40 sm:h-48 md:h-74 w-full md:w-74 object-cover"
      />
    </div>
    <div className="relative top-0 md:top-18">
      <div className="text-center relative top-0 md:top-10">
        <h1 className="text-3xl sm:text-4xl" style={{ fontFamily: "Glorify DEMO" }}>
          Furry
        </h1>
        <h3
          style={{
            WebkitTextStroke: "0.5px white",
            WebkitTextFillColor: "transparent",
            display: "inline-block",
          }}
          className="text-5xl sm:text-7xl"
        >
          02
        </h3>
      </div>
      <img
        src="/artwork2.jpg"
        alt="Furry artwork"
        className="h-40 sm:h-48 md:h-74 w-full md:w-74 object-cover"
      />
    </div>
    <div className="">
      <div className="text-center relative top-0 md:top-10">
        <h1 className="text-3xl sm:text-4xl" style={{ fontFamily: "Glorify DEMO" }}>
          Character Art
        </h1>
        <h3
          style={{
            WebkitTextStroke: "0.5px white",
            WebkitTextFillColor: "transparent",
            display: "inline-block",
          }}
          className="text-5xl sm:text-7xl"
        >
          03
        </h3>
      </div>
      <img
        src="/artwork3.jpg"
        alt="Character Art artwork"
        className="h-40 sm:h-48 md:h-74 w-full md:w-74 object-cover"
      />
    </div>
    <div className="relative top-0 md:top-18">
      <div className="text-center relative top-0 md:top-10">
        <h1 className="text-3xl sm:text-4xl" style={{ fontFamily: "Glorify DEMO" }}>
          NFT
        </h1>
        <h3
          style={{
            WebkitTextStroke: "0.5px white",
            WebkitTextFillColor: "transparent",
            display: "inline-block",
          }}
          className="text-5xl sm:text-7xl"
        >
          04
        </h3>
      </div>
      <img
        src="/artwork1.jpg"
        alt="NFT artwork"
        className="h-40 sm:h-48 md:h-74 w-full md:w-74 object-cover"
      />
    </div>
  </div>
</div>
  )
}
