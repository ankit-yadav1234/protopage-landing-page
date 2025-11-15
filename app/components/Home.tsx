// export default function Home() {
//   return (
//     <div className="w-[1440px] px-32 py-2.5 bg-white shadow-[0px_4px_80px_0px_rgba(0,0,0,0.05)] inline-flex flex-col justify-center items-center gap-2.5">
//       <nav className="w-full flex justify-between items-center gap-20">
        
//         {/* 🔹 Logo Section */}
//         <div className="flex items-center gap-2 w-40 h-14 px-4 py-2">
//           <img className="w-8 h-8" src="image 235.png" alt="ProtoPage" />
//           <h1 className="text-black text-xl font-semibold font-['Lexend_Deca'] capitalize">
//             ProtoPage
//           </h1>
//         </div>

//         {/* 🔹 Navigation Links */}
//         <ul className="flex items-center gap-10 font-['Raleway'] font-semibold text-base text-black">
//           {["Product", "Solution", "What’s New", "Pricing", "Resources"].map(
//             (item) => (
//               <li
//                 key={item}
//                 className="flex items-center gap-2 cursor-pointer hover:text-blue-600 transition"
//               >
//                 <span>{item}</span>
//                 <img src="arrow-down.svg" alt="down arrow" className="w-3 h-3" />
//               </li>
//             )
//           )}
//         </ul>

//         {/* 🔹 Login + Button */}
//         <div className="flex items-center gap-10">
//           <div className="text-black text-base font-bold font-['Raleway'] leading-8 cursor-pointer hover:text-blue-700">
//             Login
//           </div>
//           <button className="h-12 px-7 py-3 bg-gradient-to-r from-blue-500 to-blue-700 rounded-[50px] text-white text-base font-bold font-['Raleway'] leading-6">
//             Get Started
//           </button>
//         </div>
//       </nav>
//     </div>
//   );
// }


// export default function Home() {
//   return (
// <div className="px-10">
//   <nav className="w-full flex  h-14 bg-white justify-between px-5 items-center md:px-4 ">
//     <div className="text-2xl text-black- font-">
//       <img className="h-12 w-12" src="image 235.png" alt="ProtoPage" /><h1>ProtoPage</h1>
//     </div>
//     <ul className="md:flex hidden font-semibold">
//       <li className="mx-[10px] cursor-pointer">Product
//         <img src="arrow-down.svg" alt="down arrow" /> </li>
//       <li className="px-3 cursor-pointer">Solution 
//         <img src="arrow-down.svg" alt="down arrow" /></li>
//       <li className="px-3 cursor-pointer">What’s New
//         <img src="arrow-down.svg" alt="down arrow" />
//       </li>
//       <li className="px-3 cursor-pointer">Pricing
//         <img src="arrow-down.svg" alt="down arrow" />
//       </li>
//       <li className="px-3 cursor-pointer">Resources
//         <img src="arrow-down.svg" alt="down arrow" />
//       </li>
//     </ul>

//     <div className="hidden md:block px-2 py-2 bg-indigo-700 text-white rounded font-bold cursor-pointer">
// <div>login</div>
// <button className="bg-blue-500 text-white font-bold px-4 py-2 rounded ml-2">Get Started</button>

//     </div>


//     <div className="md:hidden">
//       <a className="text-4xl" href="#">&#8801;
//       </a>
//     </div>
//   </nav>
// </div>
//   );
// }

import Image from "next/image";
import logo from "@/public/logo.svg";
import arrowDown from "@/public/arrow-down.svg";

export default function Home() {
  return (
    <div className="w-full bg-white shadow-[0px_4px_80px_0px_rgba(0,0,0,0.05)] px-10 md:px-32 py-2.5">
      <nav className="w-full flex justify-between items-center h-16">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image
            src={logo}
            alt="ProtoPage"
            width={48}
            height={48}
            className="h-12 w-12"
          />
          <h1 className="text-xl md:text-2xl font-semibold text-black">
            ProtoPage
          </h1>
        </div>

        {/* Menu Items */}
        <ul className="hidden md:flex items-center font-semibold text-black gap-6">
          {["Product", "Solution", "What’s New", "Pricing", "Resources"].map(
            (item) => (
              <li
                key={item}
                className="flex items-center gap-1 cursor-pointer hover:text-blue-600 transition"
              >
                <span>{item}</span>
                <Image
                  src={arrowDown}
                  alt="down arrow"
                  width={12}
                  height={12}
                  className="w-3 h-3"
                />
              </li>
            )
          )}
        </ul>

        {/* Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button className="text-black font-bold hover:text-blue-700 transition">
            Login
          </button>
          <button className="bg-gradient-to-r from-blue-500 to-blue-700 text-white font-bold px-6 py-2 rounded-[50px] hover:opacity-90 transition">
            Get Started
          </button>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <button className="text-3xl text-black">&#8801;</button>
        </div>
      </nav>
    </div>
  );
}

