import { Star } from "lucide-react"

const Design2 = ({lesson, cardClassname= ""}) => {
  return (
    <div className={`font-dm-sans w-full h-46 rounded-t-[20px] overflow-hidden [corner-top-shape:squircle] ${cardClassname}`}>
        <div className='relative bg-secondary-bg w-full h-full'>
            <div>
              <div className="flex absolute top-[24%] left-[6.25%] text-[130px] leading-none text-third-bg">
                <span>&quot;</span>
              </div>
              <span className="w-55 h-55 rounded-full bg-third-bg block absolute -right-20 bottom-6" />
              <span className="w-30 h-30 rounded-full border-2 border-white-text block absolute right-16.5 -bottom-8" />
            </div>

            <div className="bg-pill-bg rounded-full w-fit absolute top-[8.5%] left-[4.25%]">
              <p className="text-primary-text font-medium text-xs leading-4 px-3 py-1.5">{lesson.category}</p>
            </div>

            <div className={`${lesson.accessLevel === "Free"? "bg-card" : "bg-secondary-bg/90"} rounded-full w-fit absolute top-[8.5%] right-[3.75%]`}>
              <p className={`${lesson.accessLevel === "Free"? "text-primary-text" : "text-primary-text flex items-center gap-1.5"} font-medium text-xs leading-4 px-3 py-1.5`}>
                {lesson.accessLevel === "Premium" && 
                  <Star size={12} className="fill-third-bg" />
                }
                {lesson.accessLevel}
                </p>
            </div>
        </div>
    </div>
  )
}

export default Design2