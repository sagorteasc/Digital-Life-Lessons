import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

const Slide1 = () => {
  return (
    <div className="h-full">
      <div className="px-6 py-20 font-dm-sans bg-primary-bg h-full">
        <div className="max-w-360 mx-auto flex items-center">
          <div className="space-y-6 max-w-135 mx-auto">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary-bg block" />
              <p className="text-primary-text text-xs font-bold leading-4 tracking-[8%]">PRESERVE YOUR LIFE LESSONS</p> 
            </div>

            <div>
              <p className="max-w-135 text-primary-text font-fraunces font-semibold text-[56px] leading-16 tracking-[0%] mb-6">Your experiences hold valuable lessons.</p>
              <p className="max-w-125 text-lg leading-7 tracking-[0%] text-secondary-text">Save them before time fades the details. Record your personal insights and meaningful experiences in one place, then share them when you are ready.</p>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="secondary">
                Start Sharing
                <ArrowRight className="w-4 h-4"/>
              </Button>
              <Button variant="primary">
                Explore Lessons
                <ArrowRight className="w-4 h-4"/>
              </Button>
            </div>
          </div>

          <div className="max-w-153 mx-auto">
            <div className="relative">
              <div className="relative z-10">
                <Image
                  src={"/HeroImage1.svg"}
                  alt="Hero Image 1"
                  width={572}
                  height={440}
                  className="rounded-[32px]"
                />
              </div>  

              <span className="w-37.5 h-37.5 rounded-full bg-secondary-bg block absolute -bottom-5 -right-10" />

              <div className="max-w-72.5 bg-card rounded-[20px] p-5 border border-divider absolute -left-9 bottom-6 z-11"
                style={{
                  boxShadow: "0px 8px 24px -2px #2220221A"
                }}
              >
                <p className="font-fraunces text-primary-text font-semibold leading-6 mb-2.5">“Silence is also a decision, and it has consequences too.”</p>
                <p className="font-medium text-xs leading-4 text-secondary-text">Amina R. · Career lesson</p>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  )
}

export default Slide1