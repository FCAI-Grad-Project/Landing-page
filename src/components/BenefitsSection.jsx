import { HeartPulse, Zap, BriefcaseMedical, HandHeart } from 'lucide-react'

const benefits = [
  { name: 'Better Health',      desc: 'Eat right and improve your overall well-being.',  Icon: HeartPulse },
  { name: 'More Energy',        desc: 'Nutritious meals to fuel your day.',              Icon: Zap },
  { name: 'Weight Management',  desc: 'Stay on track with smart meal planning.',         Icon: BriefcaseMedical },
  { name: 'Healthy Habits',     desc: 'Build sustainable habits that last a lifetime.',  Icon: HandHeart },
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
          {benefits.map(({ name, desc, Icon }) => (
            <div
              key={name}
              className="bg-white border border-neutral-100 rounded-[1.5rem] md:rounded-[2rem] p-5 md:p-9 text-center shadow-sm hover:shadow-xl transition-shadow duration-300"
            >
              <div className="w-14 h-14 md:w-20 md:h-20 mx-auto rounded-full bg-[#f7fee7] flex items-center justify-center mb-4 md:mb-7">
                <Icon size={28} className="text-[#65a30d] md:w-9 md:h-9" />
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
