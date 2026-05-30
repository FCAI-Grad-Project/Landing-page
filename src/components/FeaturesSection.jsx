import { UserRound, Salad, ClipboardCheck, BarChart3, Bell } from 'lucide-react'

const features = [
  { name: 'Personalized Plans', desc: 'Meal plans tailored to your goals and lifestyle.',   Icon: UserRound },
  { name: 'Healthy Recipes',    desc: 'Discover easy and delicious recipes.',               Icon: Salad },
  { name: 'Nutrition Tracking', desc: 'Track calories and macros effortlessly.',            Icon: ClipboardCheck },
  { name: 'Progress Insights',  desc: 'Visualize your journey and stay motivated.',         Icon: BarChart3 },
  { name: 'Smart Reminders',    desc: 'Stay consistent with helpful reminders.',            Icon: Bell },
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
          {features.map(({ name, desc, Icon }) => (
            <div
              key={name}
              className="bg-white rounded-[1.5rem] md:rounded-[2rem] p-5 md:p-7 border border-neutral-100 shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col"
            >
              <div className="w-11 h-11 md:w-14 md:h-14 rounded-2xl bg-[#f7fee7] flex items-center justify-center mb-4 md:mb-5">
                <Icon size={24} className="text-[#65a30d]" />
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
