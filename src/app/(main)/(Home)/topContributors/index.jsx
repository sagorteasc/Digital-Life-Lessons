import TopContributorCard from "./TopContributorCard"

const TopContributors = () => {
  return (
    <div className='px-6 py-24 font-dm-sans bg-primary-bg'>
        <div className='max-w-360 mx-auto'>
            <div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-secondary-bg block" />
                  <p className="text-primary-text text-xs font-bold leading-4 tracking-[8%]">COMMUNITY</p> 
                </div>

                <div>
                  <p className="text-primary-text font-fraunces font-semibold text-[44px] leading-13 my-3">Top Contributors of the Week</p>
                  <p className="max-w-140 leading-6.5 text-secondary-text">Meet the members who shared the most lessons this week. Their stories are helping others learn from lived experience.</p>
                </div>
            </div>

            <div>
                <TopContributorCard/>
            </div>
        </div>
    </div>
  )
}

export default TopContributors