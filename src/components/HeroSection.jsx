function PhoneMockup() {
  return (
    <div className="relative flex justify-center">
      {/* glow blob */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-[#d9f99d]/40 blur-3xl" />

      {/* phone */}
      <div className="relative w-[290px] rounded-[3rem] border-[10px] border-neutral-200 bg-white shadow-2xl overflow-hidden rotate-6">
        <div className="px-5 pt-7 pb-5 space-y-5">
          {/* header */}
          <div className="flex justify-between items-center">
            <div>
              <p className="font-bold text-[#65a30d] text-lg">FitBite</p>
              <p className="text-xs text-neutral-500 mt-0.5">Welcome back 👋</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-neutral-100" />
          </div>

          {/* stats */}
          <div className="grid grid-cols-4 gap-1.5">
            {[['1200','Calories'],['80g','Protein'],['45g','Carbs'],['30g','Fats']].map(([v, l]) => (
              <div key={l} className="bg-[#f7fee7] rounded-xl p-2 text-center">
                <p className="font-bold text-xs">{v}</p>
                <p className="text-[9px] text-neutral-400 mt-0.5">{l}</p>
              </div>
            ))}
          </div>

          {/* recommended */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <p className="font-semibold text-xs">Recommended</p>
              <p className="text-xs text-neutral-400">See all</p>
            </div>
            {[['Quinoa Salad','400 Cal • 25 min','from-lime-300 to-green-500'],
              ['Avocado Toast','320 Cal • 15 min','from-yellow-300 to-orange-400']].map(([name, meta, grad]) => (
              <div key={name} className="bg-neutral-50 rounded-2xl p-2.5 flex gap-3 items-center">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${grad} flex-shrink-0`} />
                <div>
                  <p className="font-semibold text-xs">{name}</p>
                  <p className="text-[10px] text-neutral-400 mt-0.5">{meta}</p>
                </div>
              </div>
            ))}
          </div>

          {/* quick actions */}
          <div className="grid grid-cols-4 gap-2">
            {['Meal','Recipes','Track','Progress'].map(item => (
              <div key={item} className="bg-[#f7fee7] rounded-xl py-2.5 text-center text-[10px] font-semibold text-[#65a30d]">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function HeroSection() {
  return (
    <section className="section bg-white items-center justify-center" id="hero">
      <div className="grid lg:grid-cols-2 gap-14 items-center px-8 md:px-20 w-full max-w-7xl mx-auto">
        {/* text */}
        <div className="space-y-7 max-w-xl">
          <h1 className="text-6xl md:text-7xl font-black leading-[1.05] tracking-tight">
            Eat Healthy,<br />
            <span className="text-[#74b816]">Live Better.</span>
          </h1>

          <p className="text-lg text-neutral-600 leading-relaxed max-w-md">
            Discover healthy meals, track nutrition, and build better habits — every single day.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="bg-[#74b816] text-white px-7 py-4 rounded-2xl font-semibold shadow-lg shadow-lime-100 hover:bg-[#65a30d] hover:scale-[1.02] transition cursor-pointer">
              Download Now
            </button>
            <button className="border border-neutral-300 bg-white px-7 py-4 rounded-2xl font-semibold hover:bg-neutral-50 transition cursor-pointer">
              Explore Features
            </button>
          </div>

          <div className="flex flex-wrap gap-4 pt-1">
            <div className="border border-neutral-200 rounded-2xl px-5 py-3 bg-white shadow-sm cursor-pointer hover:border-[#74b816] transition">
              <p className="text-[10px] text-neutral-400 uppercase tracking-wide">Get it on</p>
              <p className="font-bold text-sm">Google Play</p>
            </div>
            <div className="border border-neutral-200 rounded-2xl px-5 py-3 bg-white shadow-sm cursor-pointer hover:border-[#74b816] transition">
              <p className="text-[10px] text-neutral-400 uppercase tracking-wide">Download on the</p>
              <p className="font-bold text-sm">App Store</p>
            </div>
          </div>
        </div>

        <PhoneMockup />
      </div>
    </section>
  )
}
