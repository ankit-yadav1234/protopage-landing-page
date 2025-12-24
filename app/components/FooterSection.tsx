"use client";
import Image from "next/image";
import backF from "@/public/backF.png"; // static import (auto width/height)

export default function FooterSection() {
  const socialIcons = [
    "/Icon.svg",
    "/x_icon.svg",
    "/v_Icon.svg",
    "/i_Icon.svg",
  ];

  return (
    <footer className="w-full bg-slate-900 relative overflow-hidden flex flex-col justify-center items-center px-6 md:px-20 lg:px-72 py-10">
      {/* Background image (fixed) */}
      <Image
        src={backF}
        alt="Footer Background"
        className="absolute left-0 top-10 w-full h-[400px] object-cover opacity-30"
      />

      {/* Container */}
      <div className="relative w-full max-w-[1180px] flex flex-col gap-24">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-14">
          {/* --- Logo + About Column --- */}
          <div className="w-full md:w-1/3 flex flex-col gap-7">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Image src="/logo.svg" width={32} height={32} alt="Logo" />
              <span className="text-white text-xl font-semibold font-lexend_Deca">
                ProtoPage
              </span>
            </div>

            {/* About */}
            <p className="text-white text-base font-normal font-['Raleway'] leading-6">
              Build, customize, and launch apps
              <br />
              effortlessly with our no-code platform—no
              <br />
              coding skills required!
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              {socialIcons.map((src, i) => (
                <div
                  key={i}
                  className="w-7 h-7 bg-white rounded-2xl flex justify-center items-center"
                >
                  <Image src={src} width={16} height={16} alt={`icon-${i}`} />
                </div>
              ))}
            </div>
          </div>

          {/* --- Company Links --- */}
          <div className="w-full md:w-1/4 flex flex-col gap-6">
            <h4 className="text-white/60 text-xs font-semibold tracking-[3px] font-['Raleway']">
              COMPANY
            </h4>

            <div className="flex flex-col gap-3">
              {["Product", "Solution", "Pricing", "Resource", "What’s New"].map(
                (item, i) => (
                  <p
                    key={i}
                    className="text-white/60 text-base font-['Raleway'] hover:text-white transition"
                  >
                    {item}
                  </p>
                )
              )}
            </div>
          </div>

          {/* --- Newsletter --- */}
          <div className="w-full md:w-1/3 flex flex-col gap-6">
            <h4 className="text-white/60 text-xs tracking-[3px] font-semibold font-['Raleway']">
              SUBSCRIBE TO NEWSLETTER
            </h4>

            {/* Input */}
            <input
              type="text"
              placeholder="Enter your email"
              className="w-full h-14 px-6 bg-purple-50 border border-gray-900/25 rounded-md text-neutral-800 placeholder-neutral-800/75 font-['Raleway']"
            />

            {/* Button */}
            <button className="px-9 py-3.5 bg-blue-600 rounded-md text-white font-semibold font-raleway hover:bg-blue-700 transition">
              Subscribe
            </button>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="w-full border-t border-zinc-700 pt-6 flex justify-center">
          <p className="text-white/60 text-base font-['Inter']">
            © 2025 Ankit Yadav. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
