const steps = [
  { num: '1', name: 'Sign Up',        desc: 'Create your account in seconds.' },
  { num: '2', name: 'Set Your Goals', desc: 'Tell us your goals and preferences.' },
  { num: '3', name: 'Get Your Plan',  desc: 'Receive a personalized plan instantly.' },
]

export default function HowItWorksSection() {
  return (
    <section className="section bg-white justify-center" id="how-it-works">
      <div className="w-full max-w-5xl mx-auto px-8 md:px-20">
        <div className="text-center mb-20">
          <p className="text-[#74b816] font-bold text-5xl mb-3">How It Works</p>
          <p className="text-neutral-500 text-lg">Start your healthy journey in 3 simple steps.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 items-start">
          {steps.map(({ num, name, desc }) => (
            <div key={num} className="text-center">
              <div className="w-28 h-28 mx-auto rounded-full bg-[#84cc16] text-white flex items-center justify-center text-5xl font-black shadow-2xl shadow-lime-100 mb-8 hover:scale-105 transition-transform duration-300">
                {num}
              </div>
              <h3 className="text-2xl font-bold mb-3">{name}</h3>
              <p className="text-neutral-500 max-w-xs mx-auto leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
