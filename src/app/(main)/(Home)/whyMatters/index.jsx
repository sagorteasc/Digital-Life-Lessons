import WhyMattersCard from "./WhyMattersCard"

const WhyMatters = () => {
  return (
    <div id="why-it-matters" className='px-6 py-24 font-dm-sans bg-primary-bg'>
        <div className='max-w-360 mx-auto'>
            <div className="mb-12">
                <div className="flex items-center justify-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-secondary-bg block" />
                  <p className="text-primary-text text-xs font-bold leading-4 tracking-[8%]">WHY IT MATTERS</p> 
                </div>

                <div className="flex flex-col items-center justify-center">
                  <p className="text-primary-text font-fraunces font-semibold text-[44px] leading-13 my-4">Why Learning From Life Matters</p>
                  <p className="max-w-155 text-center leading-6.5 text-secondary-text">Every experience carries a lesson. Preserve what you learn, reflect on your journey, and help others grow through your experiences.</p>
                </div>
            </div>

            <div>
                <WhyMattersCard/>
            </div>
        </div>
    </div>
  )
}

export default WhyMatters