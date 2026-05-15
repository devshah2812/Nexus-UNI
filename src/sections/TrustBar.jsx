'use client';

const partners = [
  'Google', 'Microsoft', 'Amazon', 'Meta', 'Apple', 'IBM', 'Oracle', 'Salesforce',
  'Adobe', 'Nvidia', 'Intel', 'SAP', 'Infosys', 'TCS', 'Wipro', 'Accenture',
];

export default function TrustBar() {
  const doubled = [...partners, ...partners];

  return (
    <div className="border-y border-white/[0.06] bg-white/[0.02] py-5 overflow-hidden">
      <div className="flex items-center gap-4 mb-1">
        <div className="whitespace-nowrap px-6 text-xs font-semibold uppercase tracking-widest text-white/30 flex-shrink-0">
          Our Recruiters
        </div>
        <div className="flex-1 overflow-hidden">
          <div className="flex gap-10 animate-marquee">
            {doubled.map((name, i) => (
              <div
                key={i}
                className="flex-shrink-0 text-white/25 font-semibold text-sm tracking-wide hover:text-amber-400/60 transition-colors cursor-default"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
