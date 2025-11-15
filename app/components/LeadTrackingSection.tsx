// export default function LeadTrackingSection() {
//   return (
//     <section className="w-full bg-zinc-900 text-white px-6 md:px-16 lg:px-32 py-20 flex flex-col items-center gap-12">
//       <div className="w-full max-w-[1180px] flex flex-col items-end gap-14">
//         {/* 🟣 Top Heading Row */}
//         <div className="w-full flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
//           <h2 className="text-4xl md:text-6xl font-bold font-['Raleway'] leading-tight md:leading-[70px]">
//             Track Leads <br className="hidden md:block" /> Effortlessly
//           </h2>
//           <p className="max-w-[500px] text-lg md:text-xl font-normal font-['Raleway'] leading-8 text-gray-300">
//             Turn prospects into customers with powerful lead tracking tools. Keep your pipeline
//             organized and never miss an opportunity.
//           </p>
//         </div>

//         {/* 🟣 Main Content Block */}
//         <div className="relative w-full bg-neutral-900 rounded-2xl p-8 lg:p-16 flex flex-col lg:flex-row justify-between items-start gap-10 shadow-xl border border-zinc-800/40 overflow-hidden">
//           {/* 🟢 Left Images */}
//           <div className="relative flex-1 flex justify-center lg:justify-start">
//             <img
//               src="/image243.png"
//               alt="Lead tracking dashboard"
//               className="w-[450px] md:w-[500px] h-auto rounded-2xl shadow-md"
//             />
//             <img
//               src="/image242.png"
//               alt="Pipeline snapshot"
//               className="absolute bottom-[-50px] left-10 w-[300px] md:w-[380px] h-auto rounded-2xl border border-blue-900/20 shadow-[0_0_25px_rgba(59,130,246,0.1)]"
//             />
//           </div>

//           {/* 🔵 Right Text Content */}
//           <div className="flex-1 flex flex-col justify-start items-start gap-6">
//             <div>
//               <h3 className="text-3xl md:text-4xl font-bold font-['Raleway'] leading-snug">
//                 Seamless Lead <br className="hidden md:block" /> Tracking, Effortlessly
//               </h3>
//               <p className="text-lg font-normal font-['Raleway'] leading-7 text-gray-300 mt-3">
//                 Convert prospects into customers with smart lead tracking. Stay organized and seize
//                 every opportunity effortlessly.
//               </p>
//             </div>

//             {/* ✅ Features List */}
//             <ul className="flex flex-col gap-3 mt-4">
//               {[
//                 <img src="/arrow-down.svg" alt="right" />,
//                 "Real-time Lead Insights",
//                 "Automated Follow-ups",
//                 "Seamless CRM Integration",
//               ].map((feature, i) => (
//                 <li key={i} className="flex items-center gap-3">
//                   <span className="w-3.5 h-3.5 bg-white rounded-sm" />
//                   <span className="text-white text-lg font-medium font-['Raleway'] leading-7">
//                     {feature}
//                   </span>
//                 </li>
//               ))}
//             </ul>

//             {/* 🟣 CTA Button */}
//             <button className="mt-6 px-7 py-4 bg-white text-blue-700 text-lg font-semibold font-['Raleway'] rounded-lg shadow-lg hover:bg-blue-50 transition-all">
//               Request Demo
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* 🟣 Decorative Bottom Icons */}
//       <div className="flex justify-center items-center gap-5 mt-10 opacity-80">
//         {[...Array(2)].map((_, i) => (
//           <div
//             key={i}
//             className="relative w-7 h-7 flex justify-center items-center"
//           >
//             <div className="absolute inset-0 bg-white rounded-full" 
//             img src="/left.svg" alt="right" />
//             <div className="w-2 h-3.5 bg-blue-900 rounded-sm z-10"
//             img src="/right.svg" alt="right"  />
            
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }



import Image from "next/image";

export default function LeadTrackingSection() {
  return (
    <section className="w-full bg-zinc-900 text-white px-6 md:px-16 lg:px-32 py-20 flex flex-col items-center gap-12 overflow-hidden">
      {/* 🟣 Container */}
      <div className="w-full max-w-[1180px] flex flex-col items-end gap-14">
        {/* 🟣 Heading Section */}
        <div className="w-full flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <h2 className="text-4xl md:text-6xl font-bold font-['Raleway'] leading-tight md:leading-[70px]">
            Track Leads <br className="hidden md:block" /> Effortlessly
          </h2>
          <p className="max-w-[500px] text-lg md:text-xl font-normal font-['Raleway'] leading-8 text-gray-300">
            Turn prospects into customers with powerful lead<br /> tracking tools. Keep your pipeline organized and never<br /> miss an opportunity.
          </p>
        </div>

        {/* 🟣 Main Card Section */}
        <div className="relative w-full bg-neutral-900 rounded-2xl p-8 lg:p-16 flex flex-col lg:flex-row justify-between items-start gap-10 shadow-xl border border-zinc-800/40">
          {/* 🟢 Left Images */}
          <div className="relative flex-1 flex justify-center lg:justify-start">
            <Image
              src="/image243.png"
              alt="Lead tracking dashboard"
              width={500}
              height={400}
              className="rounded-2xl shadow-md"
            />
            <Image
              src="/image242.png"
              alt="Pipeline snapshot"
              width={380}
              height={300}
              className="absolute bottom-[-50px] left-10 rounded-2xl border border-blue-900/20 shadow-[0_0_25px_rgba(59,130,246,0.1)]"
            />
          </div>

          {/* 🔵 Right Text Content */}
          <div className="flex-1 flex flex-col justify-start items-start gap-6">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold font-['Raleway'] leading-snug">
                Seamless Lead <br className="hidden md:block" /> Tracking, Effortlessly
              </h3>
              <p className="text-lg font-normal font-['Raleway'] leading-7 text-gray-300 mt-3">
                Convert prospects into customers with smart lead tracking. Stay<br /> organized and seize every opportunity effortlessly.
              </p>
            </div>

            {/* ✅ Features List */}
            <ul className="flex flex-col gap-3 mt-4">
              {[
                "Real-time Lead Insights",
                "Automated Follow-ups",
                "Seamless CRM Integration",
              ].map((feature, i) => (
                <li key={i} className="flex items-center gap-3">
                  <Image
                    src="/arrow-down.svg"
                    alt="arrow"
                    width={16}
                    height={16}
                    className="invert"
                  />
                  <span className="text-white text-lg font-medium font-['Raleway'] leading-7">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            {/* 🟣 CTA Button */}
            <button className="mt-6 px-7 py-4 bg-white text-blue-700 text-lg font-semibold font-['Raleway'] rounded-lg shadow-lg hover:bg-blue-50 transition-all">
              Request Demo
            </button>
          </div>
        </div>
      </div>

      {/* 🟣 Bottom Decorative Icons */}
      <div className="flex justify-center items-center gap-5 mt-10 opacity-80">
        {/* Left Circle Icon */}
        <div className="relative w-7 h-7 flex justify-center items-center">
          <div className="absolute inset-0 bg-white rounded-full" />
          <Image
            src="/arrow1.svg"
            alt="left"
            width={30}
            height={30}
            className="z-10"
          />
        </div>

        {/* Right Circle Icon */}
        <div className="relative w-7 h-7 flex justify-center items-center">
          <div className="absolute inset-0 bg-white rounded-full" />
          <Image
            src="/arrow2.svg"
            alt="right"
            width={30}
            height={30}
            className="z-10"
          />
        </div>
      </div>
    </section>
  );
}
