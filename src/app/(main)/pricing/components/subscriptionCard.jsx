import { Button } from "@/components/ui/button"
import { subscriptionPlans } from "@/data/pricingPlans"
import { ArrowRight, BangladeshiTaka, Check, Star } from "lucide-react"

const SubscriptionCard = () => {
  return (
    <div className="w-fit grid md:grid-cols-2 justify-center gap-6 mx-auto">
        {subscriptionPlans.map(plan => (
            <div key={plan.id} className={`${plan.name === "Free" ? "bg-card border border-divider shadow-[0px_2px_8px_0px_#2220220F]" : "bg-third-bg shadow-[0px_20px_48px_0px_#22202229]"} max-w-147 w-full rounded-[24px] p-10 row-span-6 grid grid-rows-subgrid gap-y-6`}>
                <div className="flex items-center justify-between">
                    <h3 className={`${plan.name === "Free" ? "text-primary-text" : "text-white-text flex items-center gap-1"} font-fraunces font-semibold text-[28px] leading-9`}>
                        {plan.name}
                        {plan.name === "Premium" && <Star className="fill-secondary-bg stroke-0" />}
                    </h3>

                    <div className={`${plan.name === "Free" ? "bg-pill-bg" : "bg-secondary-bg"} rounded-full w-fit`}>
                        <p className={`${plan.name === "Free" && "flex items-center gap-1.5"} text-primary-text font-bold text-xs leading-4 px-3 py-1.5`}>
                            {plan.name === "Free" && <span className="w-2 h-2 rounded-full bg-secondary-bg block" />}
                            {plan.badge}
                        </p>
                    </div>
                </div>

                <div className="flex items-baseline gap-2.5">
                    <p className={`${plan.name === "Free" ? "text-primary-text" : "text-third-text"} font-fraunces font-semibold text-[56px] leading-16 flex items-center`}>
                        <BangladeshiTaka className="font-semibold!" size={46} /> {plan.price}
                    </p>

                    <p className={`${plan.name === "Free" ? "text-secondary-text" : "text-white-text/70"} leading-6.5`}>
                        {plan.period}
                    </p>
                </div>

                <div>
                    <p className={`${plan.name === "Free" ? "text-secondary-text" : "text-white-text/70"}`}>{plan.description}</p>
                </div>

                <div className={`${plan.name === "Free" ? "bg-secondary-text/70" : "bg-white-text/70"} h-px`} />
                
                <div>
                    <ul className="space-y-6">
                        {plan.points.map((point, idx) => (
                            <li key={idx} className="flex items-center gap-3">
                                <span className={`${plan.name === "Free" ? "bg-pill-bg" : "bg-secondary-bg"} flex items-center w-fit rounded-full text-primary-text p-1.25`}>
                                    <Check size={14} />
                                </span>
                                <p className={`${plan.name === "Free" ? "text-primary-text" : "text-white-text"} font-medium text-[15px] leading-5`}>{point}</p>
                            </li>
                        ))}
                    </ul>
                </div>

                <div> 
                    <Button variant={`${plan.name === "Free" ? "disable" : "secondary"}`} className={`${plan.name === "Premium" && "w-full flex items-center gap-2.5 py-3.25! border! border-transparent hover:border-divider!"}`}>
                        {plan.buttonText}
                        {plan.name === "Premium" && <ArrowRight size={16} />}
                    </Button>
                </div>
            </div>
        ))}
    </div>
  )
}

export default SubscriptionCard