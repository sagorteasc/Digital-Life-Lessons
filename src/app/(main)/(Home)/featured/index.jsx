import LessonCard from "@/components/Card"
import { lessons } from "@/data"

const Featured = () => {
  const featuredCards = lessons.filter(lesson => lesson.isFeatured === true);
  const featuredLessons = featuredCards.slice(0,6);

  return (
    <div className='px-6 py-24 font-dm-sans bg-primary-bg'>
        <div className='max-w-360 mx-auto'>
            <div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-secondary-bg block" />
                  <p className="text-primary-text text-xs font-bold leading-4 tracking-[8%]">ADMIN PICKS</p> 
                </div>

                <div>
                  <p className="text-primary-text font-fraunces font-semibold text-[44px] leading-13 my-3">Featured Life Lessons</p>
                  <p className="max-w-140 leading-6.5 text-secondary-text">Hand-picked lessons from our community, chosen for the clarity, honesty, and wisdom they carry.</p>
                </div>
            </div>

            <div>
                <LessonCard lessons={featuredLessons}/>
            </div>
        </div>
    </div>
  )
}

export default Featured