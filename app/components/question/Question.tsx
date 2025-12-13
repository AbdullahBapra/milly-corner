import React, { useState } from 'react'
import { Plus , Minus  } from 'lucide-react'

const questions = [
  {
    question: "What is your return policy?",
    answer: "Our return policy allows returns within 30 days of purchase with a valid receipt 5-7 business days for standard delivery5-7 business days for standard delivery5-7 business days for standard delivery5-7 business days for standard delivery5-7 business days for standard delivery.",
  },
  {
    question: "How long does shipping take?",
    answer: "Shipping typically takes 5-7 business days for standard delivery 5-7 business days for standard delivery 5-7 business days for standard delivery5-7 business days for standard delivery5-7 business days for standard delivery5-7 business days for standard delivery.",
  },
  {
    question: "Do you offer international shipping?",
    answer: "Yes, we offer international shipping to select countries. Shipping fees may vary 5-7 business days for standard delivery 5-7 business days for standard delivery5-7 business days for standard delivery5-7 business days for standard delivery.",
  },
  {
    question: "How can I track my order?",
    answer: "Once your order is shipped, you will receive a tracking number via email 5-7 business days for standard delivery 5-7 business days for standard delivery5-7 business days for standard delivery.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept major credit cards, PayPal, and Apple Pay 5-7 business days for standard delivery 5-7 business days for standard delivery 5-7 business days for standard delivery.",
  },
];

export default function Question() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index : number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
   <div
  className="w-full min-h-screen bg-cover bg-center"
  style={{ backgroundImage: "url('/question-sec.png')" }}
>
  <div className="flex flex-col justify-center items-center pt-8 sm:pt-12 md:pt-16 px-4 sm:px-6 md:px-10">
    
    <h1
      style={{ fontFamily: "Glorify DEMO" }}
      className="text-3xl sm:text-4xl md:text-5xl text-white text-center"
    >
      Frequently Asked Questions
    </h1>

    {/* Line */}
    <div className="w-32 sm:w-48 md:w-[148px] mt-4"> {/* Adjusted w-148 to w-[148px], made responsive */}
      <div className="w-full h-0.5 bg-white"></div>
    </div>

    {/* FAQ Items */}
    <div className="mt-6 sm:mt-8 md:mt-10 w-full max-w-2xl px-4 sm:px-0">
      {questions.map((q, index) => (
        <div key={index} className="mb-4 sm:mb-6">
          
          {/* Question Row */}
          <div
            className="flex justify-between items-center cursor-pointer mt-2 sm:mt-4"
            onClick={() => toggle(index)}
          >
            <h2 
              className="text-xl sm:text-2xl md:text-3xl text-white font-semibold pt-3 sm:pt-4 md:pt-5"  
              style={{ fontFamily: "Glorify DEMO" }}
            >
              {q.question}
            </h2>

            {/* Icon */}
            <div className="text-white text-2xl sm:text-3xl font-bold border-1 p-1 sm:p-2">
              {openIndex === index ? <Minus /> : <Plus />}
            </div>
          </div>

          {/* Answer */}
          {openIndex === index && (
            <p className="mt-2 sm:mt-3 text-white opacity-80 text-sm sm:text-base">
              {q.answer}
            </p>
          )}
          
          <div className="w-full mt-2 sm:mt-4">
            <div className="h-0.5 bg-white"></div>
          </div>
        </div>
      ))}
    </div>

  </div>
</div>
  );
}
