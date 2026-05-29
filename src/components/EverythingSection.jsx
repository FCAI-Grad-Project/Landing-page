import IPhoneMockup from './IPhoneMockup'

// Export each Figma screen as PNG into assets/screens/ and replace `undefined` with:
// import mealPlanScreen from '/assets/screens/meal-plan.png?url'
const mealPlanScreen  = undefined
const nutritionScreen = undefined
const trackFoodScreen = undefined
const progressScreen  = undefined
const recipesScreen   = undefined

const screens = [
  { label: 'Meal Plan',  src: mealPlanScreen  },
  { label: 'Nutrition',  src: nutritionScreen },
  { label: 'Track Food', src: trackFoodScreen },
  { label: 'Progress',   src: progressScreen  },
  { label: 'Recipes',    src: recipesScreen   },
]

export default function EverythingSection() {
  return (
    <section className="section bg-white justify-center" id="everything">
      <div className="w-full max-w-7xl mx-auto px-8 md:px-20">
        <div className="text-center mb-8 md:mb-12">
          <p className="text-[#74b816] font-bold text-3xl md:text-5xl mb-2">Everything in One App</p>
          <p className="text-neutral-500 text-base md:text-lg">Your health journey, simplified.</p>
        </div>

        {/* Mobile: horizontal snap scroll · Desktop: centered wrap */}
        <div className="flex gap-5 overflow-x-auto pb-3 snap-x snap-mandatory md:flex-wrap md:justify-center md:overflow-x-visible md:pb-0 items-end -mx-8 px-8 md:mx-0 md:px-0">
          {screens.map(({ label, src }) => (
            <div key={label} className="flex flex-col items-center gap-3 flex-shrink-0 snap-center">
              <IPhoneMockup
                src={src}
                alt={`${label} screen`}
                width={160}
                screenHeight={320}
              />
              <p className="text-xs md:text-sm font-semibold text-neutral-500">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
