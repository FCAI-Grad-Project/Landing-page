import { UserRound, ClipboardList, Leaf } from 'lucide-react'

const steps = [
  { name: 'Sign Up',        desc: 'Create your account in seconds.',              Icon: UserRound },
  { name: 'Set Your Goals', desc: 'Tell us your goals and preferences.',           Icon: ClipboardList },
  { name: 'Get Your Plan',  desc: 'Receive a personalized plan instantly.',        Icon: Leaf },
]

export default function HowItWorksSection() {
  return (
    <section className="section bg-white justify-center" id="how-it-works">
      <div className="w-full max-w-5xl mx-auto px-8 md:px-20">
        <div className="text-center mb-10 md:mb-20">
          <p className="text-[#74b816] font-bold text-3xl md:text-5xl mb-2">How It Works</p>
          <p className="text-neutral-500 text-base md:text-lg">Start your healthy journey in 3 simple steps.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12 items-start">
          {steps.map(({ name, desc, Icon }) => (
            <div key={name} className="text-center">
              <div className="w-20 h-20 md:w-28 md:h-28 mx-auto rounded-full bg-[#84cc16] text-white flex items-center justify-center shadow-2xl shadow-lime-100 mb-5 md:mb-8 hover:scale-105 transition-transform duration-300">
                <Icon size={36} className="md:w-12 md:h-12" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-2">{name}</h3>
              <p className="text-neutral-500 max-w-xs mx-auto leading-relaxed text-sm md:text-base">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
