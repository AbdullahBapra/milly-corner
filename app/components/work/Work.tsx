import React, { useState } from "react";

export default function Work() {  
  type Category = "furry" | "character" | "logo" | "nft";

 const [category, setCategory] = useState<Category>("furry");
const [selectedImg, setSelectedImg] = useState<string | null>(null);


 const portfolioData: Record<Category, string[]> = {
  furry: ["/artwork1.jpg", "/artwork2.jpg", "/artwork3.jpg", "/artwork1.jpg"],
  character: ["/character1.png", "/character2.png", "/character3.png", "/character4.png"],
  logo: ["/logo1.png", "/logo2.png", "/logo3.png", "/logo4.png"],
  nft: ["/nft1.png", "/nft2.png", "/nft3.png", "/nft4.png"],
};

const currentImages = portfolioData[category];

  return (
   <div
  className="w-full min-h-screen bg-cover bg-center p-4 sm:p-6 md:p-10"
  style={{ backgroundImage: "url('/work-sec-bg.png')" }}
>
  <h1
    className="text-center text-3xl sm:text-4xl md:text-5xl text-white mb-6 md:mb-10"
    style={{ fontFamily: "Glorify DEMO" }}
  >
    Take a Look at Our Award <br /> <span className="text-[#F48029]">Winning Portfolio</span>
  </h1>

  {/* Buttons */}
  <div className="flex gap-4 justify-center mb-6 md:mb-10 flex-wrap">
  {Object.keys(portfolioData).map((cat) => {
  const categoryKey = cat as Category; // cast string to Category
  return (
    <button
      key={categoryKey}
      onClick={() => setCategory(categoryKey)}
      className={`px-4 py-2 md:px-5 md:py-2 cursor-pointer rounded-full border ${
        category === categoryKey ? "bg-white text-[#F48029] text-base md:text-lg" : "text-white"
      }`}
      style={{ fontFamily: "Glorify DEMO" }}
    >
      {categoryKey === "furry"
        ? "Furry Art"
        : categoryKey === "character"
        ? "Character Art"
        : categoryKey === "logo"
        ? "Logo"
        : "NFT"}
    </button>
  );
})}

  </div>

  {/* Images Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 px-4 sm:px-8 md:px-14 pt-8 md:pt-14">
    {currentImages.map((img, index) => (
      <div
        key={index}
        className="group relative cursor-pointer overflow-hidden transition-shadow duration-300 ease-in-out hover:shadow-lg hover:shadow-gray-500/50"
        onClick={() => setSelectedImg(img)}
      >
        {/* Image */}
        <img
          src={img}
          alt="Portfolio"
          className="h-48 sm:h-60 md:h-72 w-full transition-transform duration-300 ease-in-out transform group-hover:scale-105 group-hover:opacity-90"
        />
        {/* Gray overlay layer on hover */}
        <div className="absolute inset-0 bg-gray-500 opacity-0 group-hover:opacity-40 transition-opacity duration-300 ease-in-out"></div>
      </div>
    ))}
  </div>

  {/* Modal */}
  {selectedImg && (
    <div
      className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
      onClick={() => setSelectedImg(null)} // click outside to close
    >
      <img
        src={selectedImg}
        alt="Zoomed"
        className="max-w-[90vw] max-h-[90vh] rounded-lg"
      />
    </div>
  )}
</div>
  );
}
