import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

const Slide2 = () => {
  return (
    <div className="h-full">
      <div className="px-6 py-20 font-dm-sans bg-third-bg h-full">
        <div className="max-w-360 mx-auto flex flex-row-reverse items-center">
          <div className="space-y-6 max-w-125 mx-auto">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary-bg block" />
              <p className="text-xs text-white-text font-bold leading-4 tracking-[8%]">LEARN FROM REAL EXPERIENCES</p> 
            </div>

            <div>
              <p className="max-w-135 text-white-text font-fraunces font-semibold text-[56px] leading-16 mb-6">Sometimes the best lessons come from someone else&apos;s journey.</p>
              <p className="max-w-125 text-lg leading-7 text-[#C9C8C2]">Discover public lessons shared by people in our community, and learn from experiences you have not lived yet.</p>
            </div>

            <div>
              <Button variant="secondary" className={"hover:bg-white-text! hover:text-primary-text active:text-primary-text/60"}>
                Explore Public Lessons
                <ArrowRight className="w-4 h-4"/>
              </Button>
            </div>
          </div>

          <div className="max-w-153 mx-auto">
            <div className="relative">
              <div className="relative z-10">
                <Image
                  src={"/HeroImage2.svg"}
                  alt="Hero Image 1"
                  width={572}
                  height={440}
                  className="rounded-[32px]"
                />
              </div>  

              <div className="max-w-56.25 bg-secondary-bg rounded-full absolute -left-10 bottom-5 z-11 px-5.5">
                <p className="flex items-center gap-2.5 text-primary-text font-medium text-sm leading-5"><span className="font-fraunces font-semibold text-[22px] leading-7 py-4.5">2,400+</span>public lessons</p>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  )
}

export default Slide2