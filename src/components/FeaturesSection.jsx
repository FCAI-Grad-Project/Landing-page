const features = [
  {
    name: 'Personalized Plans',
    desc: 'Meal plans tailored to your goals and lifestyle.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="11" r="5" stroke="#65a30d" strokeWidth="2"/>
        <path d="M4 28c0-5.5 5.4-9.5 12-9.5s12 4 12 9.5" stroke="#65a30d" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: 'Healthy Recipes',
    desc: 'Discover easy and delicious recipes.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
        <path d="M5 16c0-6 4.9-11 11-11s11 4.9 11 11c0 6-4.9 11-11 11S5 22 5 16Z" stroke="#65a30d" strokeWidth="2"/>
        <path d="M10 14l3.5 3.5 3.5-3.5 3.5 3.5 3.5-3.5" stroke="#65a30d" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: 'Nutrition Tracking',
    desc: 'Track calories and macros effortlessly.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
        <rect x="6" y="4" width="18" height="24" rx="2.5" stroke="#65a30d" strokeWidth="2"/>
        <path d="M11 4V2.5c0-.6.4-1 1-1h8c.6 0 1 .4 1 1V4" stroke="#65a30d" strokeWidth="2"/>
        <line x1="10" y1="13" x2="22" y2="13" stroke="#65a30d" strokeWidth="1.8"/>
        <line x1="10" y1="17" x2="22" y2="17" stroke="#65a30d" strokeWidth="1.8"/>
        <line x1="10" y1="21" x2="17" y2="21" stroke="#65a30d" strokeWidth="1.8"/>
        <circle cx="26" cy="26" r="5" fill="#65a30d"/>
        <path d="M23.5 26l1.8 1.8L28.5 24" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: 'Progress Insights',
    desc: 'Visualize your journey and stay motivated.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 32 32" fill="#65a30d">
        <rect x="3" y="20" width="4" height="10" rx="1"/>
        <rect x="10" y="15" width="4" height="15" rx="1"/>
        <rect x="17" y="10" width="4" height="20" rx="1"/>
        <rect x="24" y="5"  width="4" height="25" rx="1"/>
      </svg>
    ),
  },
  {
    name: 'Smart Reminders',
    desc: 'Stay consistent with helpful reminders.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
        <path d="M16 4C10 4 6 8.5 6 14v7l-2.5 2.5V25h25v-1.5L26 21v-7C26 8.5 22 4 16 4Z" stroke="#65a30d" strokeWidth="2"/>
        <path d="M13 25c0 1.7 1.3 3 3 3s3-1.3 3-3" stroke="#65a30d" strokeWidth="2"/>
      </svg>
    ),
  },
]

export default function FeaturesSection() {
  return (
    <section className="section bg-[#fbfdf8] justify-center" id="features">
      <div className="w-full max-w-7xl mx-auto px-8 md:px-20">
        <div className="text-center mb-8 md:mb-14">
          <p className="text-[#74b816] font-bold text-3xl md:text-5xl mb-2">Features</p>
          <p className="text-neutral-500 text-base md:text-lg">Everything you need for a healthier you.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {features.map(({ name, desc, icon }) => (
            <div
              key={name}
              className="bg-white rounded-[1.5rem] md:rounded-[2rem] p-5 md:p-7 border border-neutral-100 shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col"
            >
              <div className="w-11 h-11 md:w-14 md:h-14 rounded-2xl bg-[#f7fee7] flex items-center justify-center mb-4 md:mb-5">
                {icon}
              </div>
              <h3 className="font-bold text-sm md:text-base mb-1.5">{name}</h3>
              <p className="text-neutral-500 text-xs md:text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
