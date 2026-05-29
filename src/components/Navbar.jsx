export default function Navbar() {
  const scrollTo = (id) => (e) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-8 md:px-20 h-16 bg-white/90 backdrop-blur-md border-b border-neutral-100">
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-xl bg-[#74b816] text-white flex items-center justify-center font-bold text-sm tracking-tight">
          FB
        </div>
        <span className="text-xl font-bold text-[#65a30d]">FitBite</span>
      </div>

      <ul className="hidden md:flex items-center gap-10 text-sm font-medium text-neutral-600 list-none">
        <li><a href="#features"   onClick={scrollTo('features')}     className="hover:text-black transition">Features</a></li>
        <li><a href="#how-it-works" onClick={scrollTo('how-it-works')} className="hover:text-black transition">How It Works</a></li>
        <li><a href="#benefits"   onClick={scrollTo('benefits')}     className="hover:text-black transition">Benefits</a></li>
        <li><a href="#download"   onClick={scrollTo('download')}     className="hover:text-black transition">Download</a></li>
      </ul>

      <button className="bg-[#74b816] hover:bg-[#65a30d] transition text-white rounded-xl px-5 py-2.5 text-sm font-semibold shadow-sm cursor-pointer">
        Download App
      </button>
    </nav>
  )
}
