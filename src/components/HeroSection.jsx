import googlePlayBadge from '/assets/google-play-badge.svg?url'
import appStoreBadge from '/assets/app-store-badge.svg?url'
import IPhoneMockup from './IPhoneMockup'

// Export your Figma home screen as PNG and place it at assets/screens/home.png
// then replace `undefined` with: import homeScreen from '/assets/screens/home.png?url'
const homeScreen = '/assets/screens/Onboarding_screen1.svg?url'

export default function HeroSection() {
  return (
    <section className="section bg-white items-center justify-center" id="hero">
      <div className="grid lg:grid-cols-2 gap-14 items-center px-8 md:px-20 w-full max-w-7xl mx-auto">
        {/* text */}
        <div className="space-y-6 max-w-xl text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight">
            Eat Healthy,<br />
            <span className="text-[#74b816]">Live Better.</span>
          </h1>

          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-md mx-auto lg:mx-0">
            Discover healthy meals, track nutrition, and build better habits — every single day.
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-3">
            <button className="bg-[#74b816] text-white px-6 py-3.5 rounded-2xl font-semibold shadow-lg shadow-lime-100 hover:bg-[#65a30d] hover:scale-[1.02] transition cursor-pointer">
              Download Now
            </button>
            <a className="border border-neutral-300 bg-white px-6 py-3.5 rounded-2xl font-semibold hover:bg-neutral-50 transition cursor-pointer" href='#features'>
              Explore Features
            </a>
          </div>

          <div className="flex flex-wrap justify-center lg:justify-start items-center gap-4 pt-1">
            <a href="#" className="transition hover:opacity-85">
              <img src={googlePlayBadge} alt="Get it on Google Play" className="h-[44px]" />
            </a>
            <a href="#" className="transition hover:opacity-85">
              <img src={appStoreBadge} alt="Download on the App Store" className="h-[44px]" />
            </a>
          </div>
        </div>

        <div className="hidden lg:flex relative justify-center">
          <div className="absolute w-[500px] h-[500px] rounded-full bg-[#d9f99d]/40 blur-3xl" />
          <IPhoneMockup src={homeScreen} alt="FitBite home screen" width={290} screenHeight={500} rotate={6} />
        </div>
      </div>
    </section>
  )
}
