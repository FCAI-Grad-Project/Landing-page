export default function IPhoneMockup({
  src,
  alt = 'App screen',
  width = 260,
  screenHeight = 480,
  rotate = 0,
  className = '',
}) {
  const pad = Math.round(width * 0.04)
  const outerR = Math.round(width * 0.17)
  const innerR = Math.round(width * 0.145)
  const di = {
    w: Math.round(width * 0.33),
    h: Math.round(width * 0.10),
    top: Math.round(width * 0.045),
  }
  const btns = {
    mute:  { top: Math.round(width * 0.30), h: Math.round(width * 0.08) },
    volUp: { top: Math.round(width * 0.44), h: Math.round(width * 0.13) },
    volDn: { top: Math.round(width * 0.59), h: Math.round(width * 0.13) },
    power: { top: Math.round(width * 0.48), h: Math.round(width * 0.18) },
  }

  return (
    <div
      className={`relative inline-block ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <div
        className="relative bg-[#1c1c1e] shadow-2xl"
        style={{ width: `${width}px`, borderRadius: `${outerR}px`, padding: `${pad}px` }}
      >
        {/* Mute */}
        <div
          className="absolute left-[-2px] bg-[#3a3a3c] rounded-l"
          style={{ top: btns.mute.top, width: 3, height: btns.mute.h }}
        />
        {/* Volume up */}
        <div
          className="absolute left-[-2px] bg-[#3a3a3c] rounded-l"
          style={{ top: btns.volUp.top, width: 3, height: btns.volUp.h }}
        />
        {/* Volume down */}
        <div
          className="absolute left-[-2px] bg-[#3a3a3c] rounded-l"
          style={{ top: btns.volDn.top, width: 3, height: btns.volDn.h }}
        />
        {/* Power */}
        <div
          className="absolute right-[-2px] bg-[#3a3a3c] rounded-r"
          style={{ top: btns.power.top, width: 3, height: btns.power.h }}
        />

        {/* Screen */}
        <div
          className="relative bg-black overflow-hidden"
          style={{ height: screenHeight, borderRadius: innerR }}
        >
          {/* Dynamic island */}
          <div
            className="absolute left-1/2 -translate-x-1/2 bg-black z-10"
            style={{
              top: di.top,
              width: di.w,
              height: di.h,
              borderRadius: di.h / 2,
            }}
          />

          {src ? (
            <img
              src={src}
              alt={alt}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-b from-[#f7fee7] to-white flex flex-col items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#e8f5d4] flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="3" stroke="#84cc16" strokeWidth="1.5" />
                  <circle cx="8.5" cy="8.5" r="1.5" fill="#84cc16" />
                  <path d="M3 15l5-5 4 4 3-3 6 6" stroke="#84cc16" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              <p className="text-[11px] text-neutral-400 text-center px-4">
                Add screen image
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
