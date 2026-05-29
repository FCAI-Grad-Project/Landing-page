export default function CTASection() {
  return (
    <section className="section bg-[#f7fee7]" id="download" style={{ justifyContent: 'space-between', paddingBottom: '28px' }}>

      {/* CTA card */}
      <div className="flex-1 flex items-center justify-center px-8 md:px-20 py-6">
        <div className="bg-white rounded-[3rem] px-12 py-10 max-w-4xl w-full text-center shadow-2xl border border-lime-100">
          <h2 className="text-4xl md:text-5xl font-black leading-tight mb-5 text-[#111]">
            Ready to Transform<br />
            <span className="text-[#74b816]">Your Health?</span>
          </h2>
          <p className="text-neutral-500 text-lg max-w-xl mx-auto leading-relaxed mb-9">
            Join thousands of users building healthier habits with FitBite.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-[#74b816] hover:bg-[#65a30d] transition text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-lime-200 cursor-pointer">
              Download Now
            </button>
            <button className="bg-white border border-neutral-200 hover:border-[#74b816] px-8 py-4 rounded-2xl font-bold transition cursor-pointer">
              Google Play
            </button>
            <button className="bg-white border border-neutral-200 hover:border-[#74b816] px-8 py-4 rounded-2xl font-bold transition cursor-pointer">
              App Store
            </button>
          </div>
        </div>
      </div>

      {/* footer */}
      <footer className="px-8 md:px-20 border-t border-lime-200 pt-6">
        <div className="grid md:grid-cols-4 gap-10 mb-5">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 rounded-xl bg-[#74b816] text-white flex items-center justify-center font-bold text-sm">FB</div>
              <span className="text-lg font-bold text-[#65a30d]">FitBite</span>
            </div>
            <p className="text-neutral-500 text-sm leading-relaxed">Your partner in healthy eating and better living.</p>
          </div>

          {[
            ['Product',  ['Features','How It Works','Benefits','Download']],
            ['Support',  ['Help Center','Privacy Policy','Terms of Use','Contact Us']],
            ['Company',  ['About Us','Blog','Careers']],
          ].map(([group, items]) => (
            <div key={group}>
              <h4 className="font-bold text-base mb-3">{group}</h4>
              <div className="space-y-2 text-neutral-500 text-sm">
                {items.map(item => (
                  <p key={item} className="hover:text-black cursor-pointer transition">{item}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-neutral-400 text-xs">© 2024 FitBite. All rights reserved.</p>
      </footer>
    </section>
  )
}
