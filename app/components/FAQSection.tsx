export default function FAQSection() {
  
  const faqs = [
    {
      q: "01. Do I need coding skills?",
      a: "Nope! It’s 100% no-code.",
    },
    {
      q: "02. Can I customize designs?",
      a: "Absolutely, make it truly yours.",
    },
    {
      q: "03. When can I start?",
      a: "Early access coming soon! Join the waitlist now.",
    },
  ];

  return (
    <section className="w-full bg-neutral-50 py-24 px-6 flex justify-center">
      <div className="max-w-[900px] flex flex-col gap-10 text-zinc-900">
        <h2 className="text-5xl font-bold text-center">Frequently Asked Questions</h2>
        {faqs.map((faq, i) => (
          <div key={i} className="border-b border-zinc-200 pb-4">
            <h3 className="font-bold text-xl mb-2">{faq.q}</h3>
            <p className="text-zinc-600 text-lg">{faq.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

   
 
