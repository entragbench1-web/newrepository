const logos = [
  'https://xfloor.ai/webapp/images/partner1.png',
  'https://xfloor.ai/webapp/images/partner2.png',
  'https://xfloor.ai/webapp/images/partner3.png',
  'https://xfloor.ai/webapp/images/partner4.png',
  'https://xfloor.ai/webapp/images/partner5.png',
  'https://xfloor.ai/webapp/images/partner6.png',
  'https://xfloor.ai/webapp/images/partner7.png',
];

// Repeat enough times to always fill the screen
const repeated = [...logos, ...logos, ...logos, ...logos];

export default function PartnersSection() {
  return (
    <section className="bg-gradient-to-r from-[#0f172a] to-[#1e1b4b] py-14 overflow-hidden">
      <p className="text-center text-white/50 text-xs font-semibold uppercase tracking-widest mb-8">We Work With</p>
      <div className="relative w-full overflow-hidden">
        {/* fade edges */}
        <div className="absolute left-0 top-0 h-full w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #0f172a, transparent)' }} />
        <div className="absolute right-0 top-0 h-full w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #1e1b4b, transparent)' }} />

        <div className="flex animate-marquee" style={{ width: 'max-content' }}>
          {repeated.map((src, i) => (
            <div key={i} className="flex-shrink-0 px-10">
              <img
                src={src}
                alt={`partner-${(i % logos.length) + 1}`}
                className="h-20 w-auto grayscale invert opacity-50 hover:opacity-90 transition duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
