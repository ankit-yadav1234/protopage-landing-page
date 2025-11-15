import Image from "next/image";

export default function HeadingSection() {
  return (
    <section className="w-full bg-gradient-to-b from-white  pt-20 pb-24 flex flex-col justify-start items-center gap-16">
      {/* 🟣 Content Container */}
      <div className="w-full max-w-[1180px] flex flex-col justify-start items-center gap-10 px-6">
        
        {/* 🟣 Heading Section */}
        <div className="max-w-[782px] flex flex-col items-center text-center gap-6 relative">
          <h2 className="text-black text-4xl md:text-6xl font-bold font-['Raleway'] leading-tight md:leading-[70px]">
            Wide range of SaaS solutions
          </h2>
          <p className="text-gray-600 text-lg md:text-xl font-normal font-['Inter'] leading-8">
            Property managers, owners, and accountants worldwide use DoorLoop to manage any combination of properties.
          </p>
          <button className="mt-4 px-10 py-4 bg-gradient-to-r from-blue-700 to-blue-500 text-white text-base font-bold font-['Inter'] rounded-full shadow hover:from-blue-800 hover:to-blue-600 transition-all">
            View all services
          </button>
        </div>

        {/* 🟣 Feature Cards Section */}
        <div className="w-full flex flex-col justify-center items-center gap-6 mt-4">
          {/* Feature Cards Row 1 */}
          <div className="w-full flex flex-wrap justify-center items-stretch gap-6">
            {[
              {
                img: "/Frame1.svg",
                title: "Quick Development",
                desc: "Drag, drop, and launch instantly.",
              },
              {
                img: "/Frame2.svg",
                title: "Track Analytics",
                desc: "Monitor performance with real-time insights.",
              },
              {
                img: "/Frame3.svg",
                title: "Track Leads",
                desc: "Capture and nurture prospects effortlessly.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex-1 min-w-[280px] max-w-[360px] p-6 rounded-2xl border border-black/20 flex flex-col items-start gap-4 text-left bg-white shadow-sm hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 mb-2 relative">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-contain rounded-md"
                  />
                </div>
                <h3 className="text-neutral-900 text-xl font-semibold font-['Raleway'] leading-8">
                  {item.title}
                </h3>
                <p className="text-neutral-800/70 text-lg font-normal font-['Raleway'] leading-7">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Feature Cards Row 2 */}
          <div className="w-full flex flex-wrap justify-center items-stretch gap-6">
            {[
              {
                img: "/Frame4.svg",
                title: "Conversion-Focused",
                desc: "Boost conversions effortlessly with optimized tools.",
              },
              {
                img: "/Frame5.svg",
                title: "Pre-Built Templates",
                desc: "Get started instantly with ready-to-use designs.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex-1 min-w-[280px] max-w-[360px] p-6 rounded-2xl border border-black/20 flex flex-col items-start gap-4 text-left bg-white shadow-sm hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 mb-2 relative">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-contain rounded-md"
                  />
                </div>
                <h3 className="text-neutral-900 text-xl font-semibold font-['Raleway'] leading-8">
                  {item.title}
                </h3>
                <p className="text-neutral-800/70 text-lg font-normal font-['Raleway'] leading-7">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


    
  