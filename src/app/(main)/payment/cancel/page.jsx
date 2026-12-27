import { Button } from "@/components/ui/button"
import { paymentCancelData, paymentSuccessData } from "@/data"
import { ArrowRight, Check, X } from "lucide-react"
import Link from "next/link"

const PaymentCancel = () => {
  return (
    <div className='px-6 py-24 font-dm-sans bg-primary-bg'>
        <div className='max-w-160 mx-auto p-12 bg-card border border-divider rounded-[28px] shadow-[0px_8px_24pX_-2px_#2220221A]'>
            <div className="space-y-6">
                <div className="flex items-center justify-center w-22 h-22 rounded-full bg-third-bg mx-auto">
                  <X size={40} className="text-third-text" />
                </div>

                <div className="flex items-center justify-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-secondary-bg block" />
                  <p className="text-primary-text text-xs font-bold leading-4 tracking-[8%]">PAYMENT NOT COMPLETED</p> 
                </div>

                <div>
                  <p className="text-primary-text font-fraunces font-semibold text-[44px] leading-13 mb-6 text-center">Your payment didn’t go through</p>
                  <p className="max-w-165 mx-auto text-center leading-6.5 text-secondary-text">Your payment was cancelled or could not be completed. You have not been charged, and your account is still on the Free plan.</p>
                </div>

                <div className="bg-pill-bg rounded-[16px] p-6 space-y-3">
                  <p className="text-secondary-text font-bold text-xs leading-4 tracking-[8%]">WHAT MAY HAVE HAPPENED</p>
                  <ul className="space-y-3">
                    {paymentCancelData.map((reason, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-primary-text">
                        <span className="font-bold text-primary-text">•</span>
                        <span className="text-primary-text text-sm leading-5.5">{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-center gap-3">
                    <Link href={"/pricing"}>
                        <Button variant="secondary">
                        Back to Pricing
                        <ArrowRight className="w-4 h-4"/>
                        </Button>
                    </Link>
                    <Button variant="primary">
                      Go to Dashboard
                      <ArrowRight className="w-4 h-4"/>
                    </Button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default PaymentCancel