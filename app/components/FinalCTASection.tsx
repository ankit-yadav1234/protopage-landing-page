export default function FinalCTASection() {
  return (
    <section className="w-full px-10 md:px-32 py-24">
      <div className="bg-gradient-to-b from-blue-600 to-blue-700 rounded-[40px] text-white py-20 text-center flex flex-col items-center gap-6 max-w-[1180px] mx-auto">
        <h2 className="text-4xl md:text-5xl font-semibold">
          Get Started with ProtoPage Today
        </h2>
        <p className="text-lg max-w-2xl">
          Take control of your projects effortlessly. Plan, organize, and track progress in one
          place to stay on top of deadlines and optimize efficiency.
        </p>
        <div className="flex mt-4 w-full max-w-md bg-white rounded-xl overflow-hidden shadow">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 text-neutral-800 focus:outline-none"
          />
          <button className="bg-blue-600 text-white font-bold px-6">
            Join the Waiting List
          </button>
        </div>
      </div>
    </section>
  );
}
