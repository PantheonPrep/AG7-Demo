export default function SlidesSection() {
  return (
    <section
      id="deck"
      className="border-t border-[#1e2330] py-28 md:py-36 px-6 text-center"
    >
      <div className="max-w-5xl mx-auto">
        <p className="text-xs tracking-[0.2em] uppercase text-[#c9a84c]">
          Program Overview
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#eeeae0] mt-3">
          Read Our Full Program Deck
        </h2>
        <p className="text-[#7a8099] text-sm max-w-md mx-auto mt-4">
          Explore our curriculum, methodology, and impact data in our complete
          program overview.
        </p>
        <a
          href="#"
          className="inline-block mt-8 border border-[#c9a84c] text-[#c9a84c] text-xs tracking-widest uppercase px-6 py-3 hover:bg-[#c9a84c] hover:text-[#0d0f14] transition-colors duration-200"
        >
          View Full Deck &rarr;
        </a>
        <p className="text-xs text-[#7a8099] mt-3">Opens in Google Slides</p>
      </div>
    </section>
  );
}
