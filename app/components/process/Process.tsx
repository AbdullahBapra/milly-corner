import React from 'react'

export default function Process() {
  return (
    <div
  className="w-full min-h-screen bg-cover bg-center"
  style={{ backgroundImage: "url('/pocess-bg.png')" }} // Fixed typo from 'pocess-bg.png'
>
  <div className="flex flex-col md:flex-row px-4 sm:px-10 md:px-42 justify-between pt-8 sm:pt-12 md:pt-16 items-start gap-4 md:gap-0">
    <h1 style={{ fontFamily: "Glorify DEMO" }} className="text-3xl sm:text-4xl text-center md:text-left">
      A Detailed <span className="text-[#F48029]">Process</span> That Defines <br />Professional Excellence
    </h1>
    <button
      onClick={(e) => {
        e.preventDefault();
        const section = document.querySelector("#Contact"); // Contact section ID
        section?.scrollIntoView({ behavior: "smooth" });
      }}
      className="bg-[#F48029] text-white px-6 sm:px-8 py-3 sm:py-4 cursor-pointer hover:bg-[#e67326] transition-colors duration-300 mx-auto md:mx-0"
    >
      Start Your Project
    </button>
  </div>
  <div className="flex flex-col md:flex-row px-4 sm:px-10 md:px-42 justify-between pt-6 sm:pt-10 md:pt-28 gap-6 sm:gap-8 pb-6 md:pb-10">
    <div className="w-full md:w-78">
      <div className="flex justify-between items-center mb-2 sm:mb-4">
        <img src="goal1.png" alt="" className="h-8 sm:h-10 md:h-auto" />
        <h2
          className="text-4xl sm:text-6xl"
          style={{
            WebkitTextStroke: "0.5px white",
            WebkitTextFillColor: "transparent",
            display: "inline-block",
          }}
        >
          01
        </h2>
      </div>
      <h2 className="pt-2 sm:pt-3 text-2xl sm:text-3xl" style={{ fontFamily: "Glorify DEMO" }}>
        Analys and disuss
      </h2>
      <p className="pt-2 sm:pt-3 text-sm sm:text-base">
        Lorem ipsum dolor sit assumenda aliquid unde libero, ex, hic numquam asperiores laudantium, distinctio reprehenderit accusantium. Nulla architecto tenetur eligendi debitis. In?
      </p>
    </div>
    <div className="w-full md:w-78">
      <div className="flex justify-between items-center mb-2 sm:mb-4">
        <img src="goal2.png" alt="" className="h-8 sm:h-10 md:h-auto" />
        <h2
          className="text-4xl sm:text-6xl"
          style={{
            WebkitTextStroke: "0.5px white",
            WebkitTextFillColor: "transparent",
            display: "inline-block",
          }}
        >
          02
        </h2>
      </div>
      <h2 className="pt-2 sm:pt-3 text-2xl sm:text-3xl" style={{ fontFamily: "Glorify DEMO" }}>
        Decide and planning
      </h2>
      <p className="pt-2 sm:pt-3 text-sm sm:text-base">
        Lorem ipsum dolor sit assumenda aliquid unde libero, ex, hic numquam asperiores laudantium, distinctio reprehenderit accusantium. Nulla architecto tenetur eligendi debitis. In?
      </p>
    </div>
    <div className="w-full md:w-78">
      <div className="flex justify-between items-center mb-2 sm:mb-4">
        <img src="goal3.png" alt="" className="h-8 sm:h-10 md:h-auto" />
        <h2
          className="text-4xl sm:text-6xl"
          style={{
            WebkitTextStroke: "0.5px white",
            WebkitTextFillColor: "transparent",
            display: "inline-block",
          }}
        >
          03
        </h2>
      </div>
      <h2 className="pt-2 sm:pt-3 text-2xl sm:text-3xl" style={{ fontFamily: "Glorify DEMO" }}>
        Designing and testing
      </h2>
      <p className="pt-2 sm:pt-3 text-sm sm:text-base">
        Lorem ipsum dolor sit assumenda aliquid unde libero, ex, hic numquam asperiores laudantium, distinctio reprehenderit accusantium. Nulla architecto tenetur eligendi debitis. In?
      </p>
    </div>
    <div className="w-full md:w-78">
      <div className="flex justify-between items-center mb-2 sm:mb-4">
        <img src="goal4.png" alt="" className="h-8 sm:h-10 md:h-auto" />
        <h2
          className="text-4xl sm:text-6xl"
          style={{
            WebkitTextStroke: "0.5px white",
            WebkitTextFillColor: "transparent",
            display: "inline-block",
          }}
        >
          04
        </h2>
      </div>
      <h2 className="pt-2 sm:pt-3 text-2xl sm:text-3xl" style={{ fontFamily: "Glorify DEMO" }}>
        Launch and Have fun
      </h2>
      <p className="pt-2 sm:pt-3 text-sm sm:text-base">
        Lorem ipsum dolor sit assumenda aliquid unde libero, ex, hic numquam asperiores laudantium, distinctio reprehenderit accusantium. Nulla architecto tenetur eligendi debitis. In?
      </p>
    </div>
  </div>
</div>
  )
}
 