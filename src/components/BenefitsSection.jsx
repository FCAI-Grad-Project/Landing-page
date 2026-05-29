const benefits = [
  {
    name: 'Better Health',
    desc: 'Eat right and improve your overall well-being.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
        <path d="M18 31C18 31 6 24 6 14.5 6 10 9.8 7 14 7c2.2 0 4.4 1.1 5 3 .6-1.9 2.8-3 5-3 4.2 0 8 3.5 8 8.5C32 24 18 31 18 31Z" stroke="#65a30d" strokeWidth="2.2"/>
        <path d="M10 16l4 4 4.5-4.5 4.5 4.5 4-4" stroke="#65a30d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: 'More Energy',
    desc: 'Nutritious meals to fuel your day.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
        <path d="M21 4L10 21h10L18 34 29 17H19L21 4Z" stroke="#65a30d" strokeWidth="2.2" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: 'Weight Management',
    desc: 'Stay on track with smart meal planning.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
        <path d="M12 9h12l3 7.5H9L12 9Z" stroke="#65a30d" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M9 16.5l3 16h12l3-16" stroke="#65a30d" strokeWidth="2"/>
        <circle cx="18" cy="25" r="4.5" stroke="#65a30d" strokeWidth="2"/>
        <circle cx="18" cy="25" r="1.8" fill="#65a30d"/>
      </svg>
    ),
  },
  {
    name: 'Healthy Habits',
    desc: 'Build sustainable habits that last a lifetime.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
        <path d="M18 32C18 32 7 27.5 7 17v-7l11-4 11 4v7C29 27.5 18 32 18 32Z" stroke="#65a30d" strokeWidth="2.2"/>
        <path d="M13 19l4 4 7.5-8" stroke="#65a30d" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
]

export default function BenefitsSection() {
  return (
    <section className="section bg-[#fbfdf8] justify-center" id="benefits">
      <div className="w-full max-w-6xl mx-auto px-8 md:px-20">
        <div className="text-center mb-8 md:mb-14">
          <p className="text-[#74b816] font-bold text-3xl md:text-5xl mb-2">Benefits</p>
          <p className="text-neutral-500 text-base md:text-lg">Small changes, big results.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-7">
          {benefits.map(({ name, desc, icon }) => (
            <div
              key={name}
              className="bg-white border border-neutral-100 rounded-[1.5rem] md:rounded-[2rem] p-5 md:p-9 text-center shadow-sm hover:shadow-xl transition-shadow duration-300"
            >
              <div className="w-14 h-14 md:w-20 md:h-20 mx-auto rounded-full bg-[#f7fee7] flex items-center justify-center mb-4 md:mb-7">
                {icon}
              </div>
              <h3 className="font-bold text-base md:text-xl mb-1.5 md:mb-3">{name}</h3>
              <p className="text-neutral-500 leading-relaxed text-xs md:text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
