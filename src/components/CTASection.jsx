import logo from '/assets/logo.svg?url'
import googlePlayBadge from '/assets/google-play-badge.svg?url'
import appStoreBadge from '/assets/app-store-badge.svg?url'

export default function CTASection() {
  return (
    <section className="section bg-[#f7fee7]" id="download" style={{ justifyContent: 'space-between', paddingBottom: '28px' }}>

      {/* CTA card */}
      <div className="flex-1 flex items-center justify-center px-8 md:px-20 py-6">
        <div className="bg-white rounded-[2rem] md:rounded-[3rem] px-6 py-8 md:px-12 md:py-10 max-w-4xl w-full text-center shadow-2xl border border-lime-100">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight mb-4 md:mb-5 text-[#111]">
            Ready to Transform<br />
            <span className="text-[#74b816]">Your Health?</span>
          </h2>
          <p className="text-neutral-500 text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-7 md:mb-9">
            Join thousands of users building healthier habits with FitBite.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4">
            <a href="#" className="transition hover:opacity-85">
              <img src={googlePlayBadge} alt="Get it on Google Play" className="h-[50px]" />
            </a>
            <a href="#" className="transition hover:opacity-85">
              <img src={appStoreBadge} alt="Download on the App Store" className="h-[50px]" />
            </a>
          </div>
        </div>
      </div>

      {/* footer */}
      <footer className="px-8 md:px-20 border-t border-lime-200 pt-6">
        <div className="grid md:grid-cols-4 gap-10 mb-5">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <img src={logo} alt="FitBite logo" className="w-9 h-9" />
              <span className="text-lg font-bold text-[#65a30d]">FitBite</span>
            </div>
            <p className="text-neutral-500 text-sm leading-relaxed">Your partner in healthy eating and better living.</p>
          </div>
        </div>

        <p className="text-center text-neutral-400 text-xs">© 2026 FitBite. All rights reserved.</p>
      </footer>
    </section>
  )
}
