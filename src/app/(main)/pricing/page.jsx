import ComparisonTable from "./components/Comparison"
import SubscriptionCard from "./components/subscriptionCard"

const Pricing = () => {
  return (
    <div className='px-6 py-24 font-dm-sans bg-primary-bg'>
        <div className='max-w-360 mx-auto'>
            <div className="mb-14">
                <div className="flex items-center justify-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-secondary-bg block" />
                  <p className="text-primary-text text-xs font-bold leading-4 tracking-[8%]">PRICING</p> 
                </div>

                <div>
                  <p className="text-primary-text font-fraunces font-semibold text-[56px] leading-16 my-4 text-center">Unlock every lesson, for life.</p>
                  <p className="max-w-165 mx-auto text-center text-lg leading-7 text-secondary-text">One payment gives you lifetime access to Premium lessons, unlimited writing, and a verified community badge. No subscriptions, no renewals.</p>
                </div>
            </div>

            <div>
              <SubscriptionCard/>
              <ComparisonTable/>
            </div>
        </div>
    </div>
  )
}

export default Pricing