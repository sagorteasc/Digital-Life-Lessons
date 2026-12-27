import { Button } from "@/components/ui/button"
import { paymentSuccessData } from "@/data"
import { ArrowRight, Check } from "lucide-react"

const PaymentSuccess = () => {
  return (
    <div className='px-6 py-24 font-dm-sans bg-primary-bg'>
        <div className='max-w-160 mx-auto p-12 bg-card border border-divider rounded-[28px] shadow-[0px_8px_24pX_-2px_#2220221A]'>
            <div className="space-y-6">
                <div className="flex items-center justify-center w-22 h-22 rounded-full bg-secondary-bg mx-auto">
                  <Check size={40} />
                </div>

                <div className="flex items-center justify-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-secondary-bg block" />
                  <p className="text-primary-text text-xs font-bold leading-4 tracking-[8%]">PAYMENT SUCCESSFUL</p> 
                </div>

                <div>
                  <p className="text-primary-text font-fraunces font-semibold text-[44px] leading-13 mb-6 text-center">Welcome to Premium</p>
                  <p className="max-w-165 mx-auto text-center leading-6.5 text-secondary-text">Your payment was confirmed and your account has been upgraded. Premium lessons and your community badge are now unlocked.</p>
                </div>

                <div className="bg-pill-bg rounded-[16px] p-6 space-y-3.5">
                  {paymentSuccessData.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-4">
                      <p className="text-secondary-text text-sm leading-5.5">{item.label}</p>
                      <p className="font-bold text-primary-text text-right text-sm leading-5.5">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-center gap-3">
                  <Button variant="secondary">
                    Go to Dashboard
                    <ArrowRight className="w-4 h-4"/>
                  </Button>
                  <Button variant="primary">
                    Explore Premium Lessons
                    <ArrowRight className="w-4 h-4"/>
                  </Button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default PaymentSuccess