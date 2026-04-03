export default function PantheonSection() {
  return (
    <section
      id="network"
      className="border-t border-[#1e2330] py-28 md:py-36 px-6 text-center"
    >
      <div className="max-w-5xl mx-auto">
        <p className="text-xs tracking-[0.2em] uppercase text-[#c9a84c]">
          Our Network
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#eeeae0] mt-3">
          Proudly Operating Under Pantheon Prep
        </h2>
        <p className="text-[#7a8099] text-sm max-w-lg mx-auto mt-4 leading-relaxed">
          Pantheon Prep is a nationally recognized education infrastructure
          organization serving 23 countries and over 11,000 students. We are
          proud to operate as part of their ecosystem.
        </p>
        <a
          href="https://pantheonprep.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-8 border border-[#c9a84c] text-[#c9a84c] text-xs tracking-widest uppercase px-6 py-3 hover:bg-[#c9a84c] hover:text-[#0d0f14] transition-colors duration-200"
        >
          Visit Pantheon Prep &rarr;
        </a>
      </div>
    </section>
  );
}
