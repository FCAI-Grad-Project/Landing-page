const phones = [
  {
    title: 'Meal Plan',
    content: (
      <div className="space-y-2.5">
        <div className="h-4 bg-[#f7fee7] rounded-full w-16" />
        <div className="space-y-2">
          {['Oatmeal with fruits','Grilled Chicken Bowl','Quinoa Salad'].map(item => (
            <div key={item} className="flex items-center gap-2 bg-neutral-50 rounded-2xl p-2.5">
              <div className="w-2 h-2 rounded-full bg-[#84cc16] flex-shrink-0" />
              <p className="text-[10px] font-medium truncate">{item}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: 'Nutrition',
    content: (
      <div className="space-y-3">
        <div className="flex justify-center">
          <svg width="90" height="90" viewBox="0 0 90 90">
            <circle cx="45" cy="45" r="34" fill="none" stroke="#e8f5d4" strokeWidth="14"/>
            <circle cx="45" cy="45" r="34" fill="none" stroke="#84cc16" strokeWidth="14"
              strokeDasharray="130 84" transform="rotate(-90 45 45)"/>
            <text x="45" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1a1a1a">1200</text>
            <text x="45" y="54" textAnchor="middle" fontSize="8" fill="#888">kcal</text>
          </svg>
        </div>
        <div className="grid grid-cols-3 gap-1 text-center">
          {[['80g','Protein'],['160g','Carbs'],['40g','Fats']].map(([v,l]) => (
            <div key={l}>
              <p className="text-xs font-bold">{v}</p>
              <p className="text-[9px] text-neutral-400">{l}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: 'Track Food',
    content: (
      <div className="space-y-2">
        <div className="bg-neutral-100 rounded-xl px-3 py-2 text-[10px] text-neutral-400">🔍 Search food...</div>
        <p className="text-[10px] font-semibold text-neutral-500">Recent</p>
        {[['Banana','100 Cal'],['Oatmeal','150 Cal'],['Almonds','90 Cal'],['Greek Yogurt','100 Cal']].map(([n,c]) => (
          <div key={n} className="flex items-center justify-between py-1.5 border-b border-neutral-100">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#84cc16]" />
              <span className="text-[10px]">{n}</span>
            </div>
            <span className="text-[9px] text-neutral-400">{c}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: 'Progress',
    content: (
      <div className="space-y-2">
        <p className="text-[10px] text-neutral-500 font-medium">This Week · Calories</p>
        <svg width="140" height="52" viewBox="0 0 140 52">
          <defs>
            <linearGradient id="eg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#84cc16" stopOpacity=".25"/>
              <stop offset="100%" stopColor="#84cc16" stopOpacity="0"/>
            </linearGradient>
          </defs>
          <polygon points="0,42 23,34 46,38 69,22 92,27 115,14 140,17 140,52 0,52" fill="url(#eg)"/>
          <polyline points="0,42 23,34 46,38 69,22 92,27 115,14 140,17"
            fill="none" stroke="#84cc16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <div className="bg-[#f7fee7] rounded-2xl p-3 text-center">
          <p className="text-[10px] text-neutral-500">Weight</p>
          <p className="font-bold text-sm">72.5 kg</p>
          <p className="text-[10px] text-[#65a30d] font-medium">▼ -1.5 kg</p>
        </div>
      </div>
    ),
  },
  {
    title: 'Recipes',
    content: (
      <div className="space-y-2.5">
        <div className="h-24 rounded-2xl bg-gradient-to-br from-lime-300 to-green-500 flex items-center justify-center text-3xl">
          🥦
        </div>
        <p className="font-bold text-xs">Veggie Stir Fry</p>
        <p className="text-[10px] text-neutral-400">400 Cal · 30 min</p>
        <div className="flex gap-2">
          {['🍳','🥗','🍝','🍎'].map(e => (
            <div key={e} className="w-8 h-8 bg-[#f7fee7] rounded-xl flex items-center justify-center text-sm">{e}</div>
          ))}
        </div>
      </div>
    ),
  },
]

export default function EverythingSection() {
  return (
    <section className="section bg-white justify-center" id="everything">
      <div className="w-full max-w-7xl mx-auto px-8 md:px-20">
        <div className="text-center mb-12">
          <p className="text-[#74b816] font-bold text-5xl mb-3">Everything in One App</p>
          <p className="text-neutral-500 text-lg">Your health journey, simplified.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-5 items-end">
          {phones.map(({ title, content }, i) => (
            <div
              key={title}
              style={{ height: i === 2 ? 400 : 370 }}
              className="w-[175px] rounded-[2.5rem] border-[8px] border-neutral-200 bg-white shadow-xl overflow-hidden hover:-translate-y-3 transition-transform duration-300"
            >
              <div className="px-4 pt-5 pb-4 h-full flex flex-col">
                <p className="text-[#65a30d] font-bold text-sm mb-4">{title}</p>
                {content}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
