import Image from "next/image";

export default function CollaborationSection() {
  return (
    <section className="w-full bg-white py-24 px-6 flex flex-col justify-center items-center">
      <div className="w-full max-w-[1180px] flex flex-col justify-start items-center gap-14">
        
        <div className="flex flex-col justify-start items-center gap-8 text-center">
          
          <div className="max-w-[843px] flex flex-col justify-start items-center gap-4">
            <h2 className="text-zinc-900 text-4xl md:text-5xl font-semibold font-['Raleway'] leading-tight md:leading-[70px]">
              Collaboration Made Simple
            </h2>
            <p className="text-zinc-800 text-lg md:text-xl font-medium font-['Raleway'] leading-7">
              Enhance your design workflow with real-time feedback and collaboration. Keep your
              team aligned, track changes effortlessly, and resolve issues faster — all in one
              place.
            </p>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-8 mt-4">
            {["Inline Comments", "Efficient Collaboration", "Task Tracking"].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 text-neutral-950 text-base font-semibold font-['Raleway']"
              >
                <Image
                  src="/check.svg"
                  alt="check icon"
                  width={24}
                  height={24}
                />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full flex justify-center">
          <Image
            src="/image245.png"
            alt="Collaboration dashboard"
            width={1180}
            height={600}
            className="w-full max-w-[1180px] h-auto rounded-[30px] border border-black/20 shadow-sm"
          />
        </div>
      </div>
    </section>
  );
}
