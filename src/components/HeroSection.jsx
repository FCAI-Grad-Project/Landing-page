import googlePlayBadge from '/assets/google-play-badge.svg?url'
import appStoreBadge from '/assets/app-store-badge.svg?url'
import IPhoneMockup from './IPhoneMockup'
import { Leaf } from 'lucide-react'

const homeScreen = '/assets/screens/Onboarding_screen1.svg'

const leaves = [
  { top: '6%', right: '8%', left: 'auto', bottom: 'auto', size: 42, delay: '0s', rotate: '30deg', color: 'text-lime-400' },
  { top: '28%', right: '2%', left: 'auto', bottom: 'auto', size: 26, delay: '2s', rotate: '-20deg', color: 'text-lime-300' },
  { top: 'auto', right: '12%', left: 'auto', bottom: '18%', size: 32, delay: '1s', rotate: '50deg', color: 'text-lime-500' },
  { top: '18%', right: 'auto', left: '4%', bottom: 'auto', size: 36, delay: '1.5s', rotate: '-35deg', color: 'text-lime-400' },
  { top: 'auto', right: 'auto', left: '2%', bottom: '28%', size: 22, delay: '3s', rotate: '15deg', color: 'text-lime-300' },
]

export default function HeroSection() {
  const scrollTo = (id) => (e) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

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
            <a className="border border-neutral-300 bg-white px-6 py-3.5 rounded-2xl font-semibold hover:bg-neutral-50 transition cursor-pointer" href='#features' onClick={scrollTo('features')}>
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

        {/* phone + leaves */}
        <div className="hidden lg:flex relative justify-center items-center">
          <div className="absolute w-[500px] h-[500px] rounded-full bg-[#d9f99d]/40 blur-3xl" />

          {/* Floating leaves */}
          {leaves.map(({ top, right, left, bottom, size, delay, rotate, color }, i) => (
            <div
              key={i}
              className="absolute"
              style={{ top, right, left, bottom, transform: `rotate(${rotate})` }}
            >
              <Leaf
                size={size}
                className={`${color} animate-float`}
                style={{ animationDelay: delay }}
              />
            </div>
          ))}

          {/* Phone: outer div floats, inner div rotates + hover */}
          <div className="animate-float relative z-10" style={{ animationDelay: '0.5s' }}>
            <div className="rotate-6 hover:rotate-0 transition-all duration-500 hover:scale-105 cursor-default">
              <IPhoneMockup src={homeScreen} alt="FitBite home screen" width={290} screenHeight={500} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
