import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { whyMattersCardData } from "@/data"

const WhyMattersCard = () => {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-6 w-fit mx-auto">
        {whyMattersCardData.map((data) => {
            const Icon = data.icon;

            return(
                <div key={data.id} className="font-dm-sans max-w-70.5 bg-card border border-divider p-7 rounded-[20px] space-y-4 shadow-[0px_2px_8px_0px_#2220220F]">
                    <Avatar className={"w-14! h-14! rounded-[16px]! bg-secondary-bg!"}>
                        <AvatarFallback>
                            <Icon className="text-primary-text" />
                        </AvatarFallback>
                    </Avatar>

                    <h2 className="text-primary-text font-fraunces text-[22px] leading-7">
                        {data.title}
                    </h2>
                    <p className="text-secondary-text text-sm leading-5.5">
                        {data.description}
                    </p>
                </div>
            )
        })}
    </div>
  )
}

export default WhyMattersCard