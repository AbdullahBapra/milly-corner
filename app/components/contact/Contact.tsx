import React from "react";
import { useState } from "react";
import { FormEvent , ChangeEvent } from "react";

export default function Contact() {


  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handlesubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        alert("Message sent successfully!");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        alert("Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("An error occurred. Please try again.");
    }

  };




  const handelcahnge = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div
      id="contact"
      style={{ backgroundImage: "url('/contact-sec.png')" }}
      className="w-full min-h-screen bg-cover bg-center flex items-center"
    >
      <div className="w-full max-w-3xl mx-auto p-10 rounded-2xl shadow-lg">
        <h1
          className="text-5xl md:text-6xl text-white mb-6 leading-tight"
          style={{ fontFamily: "Glorify DEMO" }}
        >
          Prices That <br /> <span className="text-[#F48029]"> Work for You</span>
        </h1>

        <p className="text-white/80 mb-10 max-w-lg">
          Affordable pricing tailored to your needs, delivering high-quality
          design and digital solutions that drive growth.
        </p>

        <form onSubmit={handlesubmit} className="space-y-6">
          {/* Row 1 */}
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Full Name"
              name="name"
              value={formData.name}
              onChange={handelcahnge} 
              className="w-full px-4 py-3  bg-white/20 text-white placeholder-white/60 outline-none focus:ring-2 focus:ring-[#F48029]"
            />

            <input
              type="text"
              placeholder="Phone Number"
              className="w-full px-4 py-3  bg-white/20 text-white placeholder-white/60 outline-none focus:ring-2 focus:ring-[#F48029]"
              name="phone"
              value={formData.phone}
              onChange={handelcahnge}
            />
          </div>

          {/* Email */}
          <input
            type="email"
            placeholder="Email Address"
            name="email"
            value={formData.email}
            onChange={handelcahnge}
            className="w-full px-4 py-3  bg-white/20 text-white placeholder-white/60 outline-none focus:ring-2 focus:ring-[#F48029]"
          />

          {/* Message */}
          <textarea
            placeholder="Write a message"
            rows={4}
            className="w-full px-4 py-3  bg-white/20 text-white placeholder-white/60 outline-none focus:ring-2 focus:ring-[#F48029]"
            name="message"
            value={formData.message}
            onChange={handelcahnge}
          ></textarea>

          {/* Button */}
          <button
            type="submit"
            className="bg-[#F48029] text-white font-semibold px-6 py-3 cursor-pointer shadow-lg hover:bg-[#d86c21] transition"
          >
            Submit Now
          </button>
        </form>
      </div>
    </div>
  );
}
