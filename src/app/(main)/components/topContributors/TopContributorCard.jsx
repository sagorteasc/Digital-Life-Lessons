import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { topContributors } from "@/data"
import { Star } from "lucide-react"

const TopContributorCard = () => {
    const topFiveContributors = topContributors.slice(0, 5);
  return (
    <div className="font-dm-sans pt-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 grid-rows-2 gap-6 w-fit mx-auto">
            {topFiveContributors.map((contributor, idx) => (
                <div key={contributor.id} className={`${idx === 0 ? "row-span-2" : ""}`}>
                    {idx === 0 ? 
                        <div className="bg-third-bg max-w-100 p-8 rounded-[24px] shadow-[0px_8px_24px_-2px_#2220221A] space-y-4 h-full">
                            <div className="bg-secondary-bg/90 rounded-full w-fit">
                                <p className="text-primary-text flex items-center gap-1.5 font-bold text-xs leading-4 px-3 py-1.5">
                                    <Star size={12} className="fill-third-bg" />
                                    Most active this week
                                </p>
                            </div>

                            <div className="flex items-center gap-5">
                                <div className="p-1.25 border-3 border-secondary-bg rounded-full w-fit">
                                    <Avatar className={"bg-primary-bg w-20 h-20"}>
                                        <AvatarFallback className={"text-primary-text font-bold! text-[35px]! leading-11!"}>
                                            {contributor.name.charAt(0).toUpperCase()}
                                        </AvatarFallback>
                                    </Avatar>
                                </div>
                                <div>
                                    <h3 className="font-fraunces font-semibold text-white-text leading-9 text-[28px]">{contributor.name}</h3>
                                    <p className="text-white-text/80 text-sm leading-5.5">Writes about {contributor.category}</p>
                                </div>
                            </div>

                            <div className="flex items-end gap-2.5 ml-1">
                                <h3 className="font-fraunces text-third-text font-semibold text-[64px] leading-17">{contributor.weeklyLessonsCreated}</h3>
                                <p className="max-w-24.25 text-white-text text-sm leading-5.5 mb-1.5">lessons shared this week</p>
                            </div>
                        </div> 
                    : 
                        <div className="bg-card max-w-94 h-full flex items-center p-8 rounded-[20px] border border-divider shadow-[0px_2px_8px_0px_#2220220F]">
                            <div className="flex items-center gap-5">
                                <div className="flex items-center gap-4">
                                    <p className="font-fraunces text-secondary-text font-semibold text-[22px] leading-7">0{idx + 1}</p>

                                    <Avatar className={`w-16 h-16 bg-pill-bg border-none!`}>
                                        <AvatarFallback className={"text-primary-text font-bold! text-[26px]! leading-8!"}>
                                            {contributor.name.charAt(0).toUpperCase()}
                                        </AvatarFallback>
                                    </Avatar>
                                </div>

                                <div className="flex flex-col items-start justify-start">
                                    <h3 className="font-fraunces font-semibold text-primary-text leading-6.5 text-[20px]">{contributor.name}</h3>
                                    <p className="text-secondary-text text-[13px] leading-5.5">Writes about {contributor.category}</p>
                                    <div className="bg-pill-bg w-fit rounded-full px-2.5 py-1 -ml-0.5 mt-1.5">
                                        <h3 className="text-primary-text font-bold text-xs leading-4">{contributor.weeklyLessonsCreated} lessons shared this week</h3>
                                    </div>
                                </div>
                            </div>
                        </div> 
                    }
                </div>
            ))}
        </div>
    </div>
  )
}

export default TopContributorCard