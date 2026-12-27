import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

const Slide3 = () => {
  return (
    <div className="h-full">
      <div className="px-6 py-20 font-dm-sans bg-[#EDEDE2] h-full">
        <div className="max-w-360 mx-auto flex items-center">
          <div className="space-y-6 max-w-135 mx-auto">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary-bg block" />
              <p className="text-primary-text text-xs font-bold leading-4 tracking-[8%]">TURN EXPERIENCES INTO WISDOM</p> 
            </div>

            <div>
              <p className="max-w-135 text-primary-text font-fraunces font-semibold text-[56px] leading-16 tracking-[0%] mb-6">Every experience has something to teach.</p>
              <p className="max-w-125 text-lg leading-7 tracking-[0%] text-secondary-text">Reflect on what happened, name what it taught you, and share your wisdom so it can guide someone else on their path.</p>
            </div>

            <div>
              <Button variant="secondary">
                Create Your First Lesson
                <ArrowRight className="w-4 h-4"/>
              </Button>
            </div>
          </div>

          <div className="max-w-153 mx-auto">
            <div className="relative">
              <div className="relative z-10">
                <Image
                  src={"/HeroImage3.svg"}
                  alt="Hero Image 1"
                  width={400}
                  height={400}
                  className="rounded-[32px]"
                />
              </div>  

              <span className="w-100 h-100 rounded-full border-8 border-secondary-bg block absolute bottom-0 -right-22.5" />
            </div>
            
          </div>
        </div>
      </div>
    </div>
  )
}

export default Slide3