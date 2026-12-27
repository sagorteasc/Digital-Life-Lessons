import { Lock } from "lucide-react"
import ComparisonTable from "./comparisonTable"

const PricingComparison = () => {
  return (
    <div className="mt-20">
      <div className="flex justify-center gap-2 mb-4">
          <Lock size={14} className="text-secondary-text" />
          <p className="text-secondary-text text-[13px] leading-4.5">Secure checkout with Stripe</p>
      </div>

      <div className="flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-secondary-bg block" />
          <p className="text-primary-text text-xs font-bold leading-4 tracking-[8%]">COMPARE PLANS</p> 
      </div>

      <div className="mb-10">
        <p className="text-primary-text font-fraunces font-semibold text-[56px] leading-16 my-4 text-center">Free vs Premium</p>
        <p className="max-w-165 mx-auto text-center text-lg leading-7 text-secondary-text">See exactly what you unlock when you upgrade.</p>
      </div>
      
      <div>
        <ComparisonTable/>
      </div>
    </div>
  )
}

export default PricingComparison