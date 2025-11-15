// export default function HeroSection() {
//   return (
//     <section className="w-full bg-gradient-to-b from-white to-indigo-100  pt-[80px] pb-20 flex flex-col justify-start items-center gap-16">
//       {/* 🟣 Content Container */}
//       <div className="w-full max-w-[1180px] flex flex-col justify-start items-center gap-10 px-4 md:px-0">

//         {/* 🟣 Heading Section */}
//         <div className="max-w-[990px] relative flex flex-col justify-start items-center gap-6 text-center">
//           <img
//             className="w-[542px] h-56 md:absolute md:right-0 md:top-0"
//             src="image236.png"
//             alt="Illustration"
//           />
//           <h1 className="text-black text-4xl md:text-7xl font-bold font-['Raleway'] leading-tight md:leading-[100px]">
//             Build & Launch Without <br /> Code – Faster Than Ever!
//           </h1>
//           <p className="text-neutral-950 text-lg md:text-xl font-normal font-['Raleway'] leading-8">
//             Build, launch, and scale your app effortlessly—no coding required. Empower your ideas with a seamless<br /> drag-and-drop builder, pre-built templates, and powerful integrations to accelerate your growth.
//           </p>
//         </div>

//         {/* 🟣 Email Input + Button */}
//         <div className="w-full max-w-[600px] relative flex flex-col items-start gap-2">
//           <input
//             type="email"
//             placeholder="Enter your e-mail address"
//             className="w-full h-14 pl-5 pr-44 bg-white rounded-full border border-stone-300 text-stone-500 placeholder-stone-500 focus:outline-none"
//           />
//           <button className="absolute right-1 top-1 bottom-1 px-8 py-2.5 bg-gradient-to-r from-blue-700 to-blue-500 rounded-full text-white text-base font-bold font-['Inter'] hover:from-blue-800 hover:to-blue-600 transition-all">
//             Join the Waiting List
//           </button>
//         </div>

//         {/* 🟣 Feature Points */}
//         <div className="flex flex-wrap justify-center items-center gap-6 mt-4">
//           <div className="flex items-center gap-2">
//             <img className="w-6 h-6" src="check.png" alt="check" />
//             <span className="text-neutral-950 text-base font-semibold font-['Raleway'] leading-8">
//               No credit card required
//             </span>
//           </div>
//           <div className="flex items-center gap-2">
//             <img className="w-6 h-6" src="check.png" alt="check" />
//             <span className="text-neutral-950 text-base font-semibold font-['Raleway'] leading-8">
//               7-day free trial
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* 🟣 Product Screenshot Section */}
//       <div className="w-full flex justify-center">
//         <img
//           className="w-[1101px] h-auto rounded-[34px] border border-blue-700/50 shadow-md"
//           src="image244.png"
//           alt="Product screenshot"
//         />
//       </div>
//     </section>
//   );
// }
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative w-full bg-gradient-to-b from-white via-indigo-50 to-white pt-20 pb-24 flex flex-col items-center overflow-hidden">
      <div className="w-full max-w-[1180px] flex flex-col items-center gap-12 px-4 md:px-6 text-center">
        {/* Heading + Illustration */}
        <div className="w-full max-w-[990px] flex flex-col items-center gap-6 relative">
          {/* Wrapper to stack heading & brush */}
          <div className="relative inline-block text-center">
            {/* Main Heading */}
            <h1
              className="
                relative
                text-4xl sm:text-5xl md:text-6xl lg:text-7xl 
                font-bold font-raleway
                leading-tight md:leading-[80px] lg:leading-[100px] 
                text-black mt-6 md:mt-0
                z-10
              "
            >
              Build & Launch Without <br className="hidden md:block" />
              Code – Faster Than Ever!
            </h1>

            {/* Brush Image Behind Text */}
            <Image
              src="/hero2.svg"
              alt="Illustration"
              width={542}
              height={224}
              className="
                absolute 
                left-1/2 
                top-1/2 
                -translate-x-[8rem]
                -translate-y-1/2
                -z-1
                w-[542px]
              "
            />
          </div>

          {/* Sub Text */}
          <p className="text-neutral-950 text-base sm:text-lg md:text-xl font-normal font-['Raleway'] leading-7 md:leading-8 max-w-[850px]">
            Build, launch, and scale your app effortlessly—no coding required.
            Empower your ideas with a seamless drag-and-drop builder, pre-built
            templates, and powerful integrations to accelerate your growth.
          </p>
        </div>

        {/* Email Input + CTA */}
        <div className="w-full max-w-[600px] flex items-center relative mt-2">
          <input
            type="email"
            placeholder="Enter your e-mail address"
            className="
              w-full h-14 
              pl-5 pr-40 
              bg-white rounded-full 
              border border-stone-300 
              text-stone-600 placeholder-stone-500 
              focus:outline-none focus:ring-2 focus:ring-blue-400
            "
          />

          <button
            className="
              absolute right-1 top-1 bottom-1 
              px-6 sm:px-8 
              bg-gradient-to-r from-blue-700 to-blue-500 
              rounded-full text-white text-sm sm:text-base font-bold font-['Inter']
              hover:from-blue-800 hover:to-blue-600 
              transition-all
            "
          >
            Join the Waiting List
          </button>
        </div>

        {/* Feature Points */}
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 mt-6">
          <div className="flex items-center gap-3">
            <Image src="/check.svg" alt="check" width={24} height={24} />
            <span className="text-neutral-950 text-base font-semibold font-['Raleway']">
              No credit card required
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Image src="/check.svg" alt="check" width={24} height={24} />
            <span className="text-neutral-950 text-base font-semibold font-['Raleway']">
              7-day free trial
            </span>
          </div>
        </div>
      </div>

      {/* Product Screenshot */}
      <div className="w-full flex justify-center mt-16 px-4">
        <Image
          src="/hero.svg"
          alt="Product screenshot"
          width={1101}
          height={722}
          className="
            w-full max-w-[1100px] 
            h-auto 
            rounded-[34px] 
            border border-blue-700/30 
            shadow-lg
          "
        />
      </div>
    </section>
  );
}
