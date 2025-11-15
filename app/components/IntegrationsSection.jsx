
// export default function IntegrationsSection() {
//   return (
//     <section className="w-full bg-gradient-to-b from-black to-indigo-900 px-6 md:px-16 lg:px-32 py-24 flex flex-col justify-start items-center overflow-hidden">
//       <div className="w-full max-w-[1180px] flex flex-col lg:flex-row justify-between items-center gap-16">
//         {/* 🟣 LEFT CONTENT */}
//         <div className="flex-1 flex flex-col justify-start items-start gap-7 text-white">
//           {/* Heading + Description */}
//           <div className="flex flex-col gap-5">
//             <h2 className="text-2xl md:text-4xl font-semibold font-['Raleway'] leading-tight md:leading-[60px]">
//               Manage and Optimize Your <br/>Landing Pages Effortlessly
//             </h2>
//             <div className="self-stretch justify-center text-white text-lg font-medium font-['Raleway'] leading-6">Connect your favorite tools and communication channels to streamline workflows and enhance engagement. Our platform integrates with leading apps, ensuring a smooth and unified experience.</div>
//           </div>

//           {/* Feature Points */}
//           <ul className="mt-6 flex flex-col gap-4">
//             {["Omnichannel Support", "Instant Syncing", "Effortless Setup"].map((item, i) => (
//               <li
//                 key={i}
//                 className="flex items-center gap-3 text-lg font-medium font-['Raleway'] text-white"
//               >
//                 <span className="w-4 h-4 bg-gradient-to-r from-blue-700 to-blue-500 rounded-full flex-shrink-0"></span>
//                 {item}
//               </li>
//             ))}
//           </ul>

//           {/* CTA Button */}
//           <button className="mt-10 px-10 py-4 bg-indigo-800 hover:bg-indigo-700 text-white text-lg font-medium font-['Raleway'] rounded-full shadow transition-all duration-300">
//             Explore Integrations
//           </button>
//         </div>

//         {/* 🟣 RIGHT VISUAL — Integrations Grid */}
//         <div className="flex-1 flex justify-center items-center">
//           <div className="w-full max-w-[480px] bg-gradient-to-b from-stone-950 to-zinc-700 rounded-2xl p-10 flex flex-col justify-center items-center gap-6 shadow-2xl border border-gray-700/20">
//             <div className="grid grid-cols-3 gap-6">
//               {[
//                 "/mailchimp.svg",
//                 "/slack.svg",
//                 "/microsoft-excel.svg",
//                 "/slack.svg",
//                 "/microsoft-excel.svg",
//                 "/mailchimp.svg",
//                 "/slack.svg",
//               ].map((src, i) => (
//                 <div
//                   key={i}
//                   className="bg-white/90 rounded-xl border border-gray-200 p-4 flex justify-center items-center hover:scale-105 hover:shadow-lg transition-transform duration-300 ease-out"
//                 >
//                   <img
//                     src={src}
//                     alt={`Integration ${i + 1}`}
//                     className="w-12 h-12 object-contain"
//                   />
//                 </div>
//               ))}
//             </div>
//             <p className="text-gray-300 text-sm mt-4 font-['Inter'] text-center">
//               Seamlessly connect with your favorite tools
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import Image from "next/image";

export default function IntegrationsSection() {
  return (
    <section className="w-full bg-gradient-to-b from-black to-indigo-900 px-6 md:px-16 lg:px-32 py-24 flex flex-col justify-start items-center overflow-hidden">
      <div className="w-full max-w-[1180px] flex flex-col lg:flex-row justify-between items-center gap-16">
        
        {/* 🟣 LEFT CONTENT */}
        <div className="flex-1 flex flex-col justify-start items-start gap-7 text-white">
          
          {/* Heading + Description */}
          <div className="flex flex-col gap-5">
            <h2 className="text-3xl md:text-5xl font-semibold font-['Raleway'] leading-tight md:leading-[60px]">
              Manage and Optimize Your <br /> Landing Pages Effortlessly
            </h2>
            <p className="text-lg font-medium text-gray-200 leading-relaxed">
              Connect your favorite tools and communication channels to streamline
              workflows and enhance engagement. Our platform integrates with leading
              apps, ensuring a smooth and unified experience.
            </p>
          </div>

          {/* Feature Points */}
          <ul className="mt-6 flex flex-col gap-4">
            {["Omnichannel Support", "Instant Syncing", "Effortless Setup"].map((item, i) => (
              <li
                key={i}
                className="flex items-center gap-3 text-lg font-medium text-white"
              >
                <span className="w-4 h-4 bg-gradient-to-r from-blue-700 to-blue-500 rounded-full flex-shrink-0"></span>
                {item}
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <button className="mt-10 px-10 py-4 bg-indigo-800 hover:bg-indigo-700 text-white text-lg font-medium rounded-full shadow transition-all duration-300">
            Explore Integrations
          </button>
        </div>

        {/* 🟣 RIGHT VISUAL — Integrations Grid */}
        <div className="flex-1 flex justify-center items-center">
          <div className="relative w-[460px] h-96 bg-gradient-to-b from-stone-950 to-zinc-700 rounded-2xl overflow-hidden flex flex-col justify-center items-center border border-gray-700/30 shadow-2xl">
            
            {/* First Row */}
            <div className="absolute top-[70px] left-[-86px] flex justify-start items-center gap-5">
              {["/mailchimp.svg", "/mailchimp.svg","/slack.svg", "/microsoft-excel.svg", "/mailchimp.svg","/slack.svg",].map((src, i) => (
                <div
                  key={i}
                  className="w-28 h-28 p-3 bg-slate-50 rounded-lg border border-neutral-200 flex justify-center items-center hover:scale-104 hover:shadow-xl transition-transform duration-300"
                >
                  <Image src={src} alt={`Logo ${i}`} width={55} height={55} />
                </div>
              ))}
            </div>

            {/* Second Row */}
            <div className="absolute top-[210px] left-[-34px] flex justify-start items-center gap-6">
              {["/slack.svg",, "/microsoft-excel.svg", "/mailchimp.svg", "/slack.svg", "/notion.svg"].map((src, i) => (
                <div
                  key={i}
                  className="w-28 h-28 p-3 bg-slate-50 rounded-lg border border-neutral-200 flex justify-center items-center hover:scale-105 hover:shadow-xl transition-transform duration-300"
                >
                  <Image src={src} alt={`Logo ${i}`} width={56} height={56} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
