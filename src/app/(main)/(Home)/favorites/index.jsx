import LessonCard from "@/components/Card"
import { lessons } from "@/data"

const Favorites = () => {
  const publicLessons = lessons.filter((lesson) => lesson.visibility === 'Public' && lesson.accessLevel === "Free");
  const favorite = [...publicLessons].sort((a, b) => b.favoritesCount - a.favoritesCount).slice(0,3);
  return (
    <div className='px-6 py-24 font-dm-sans bg-third-bg'>
        <div className='max-w-360 mx-auto'>
            <div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-secondary-bg block" />
                  <p className="text-xs font-bold text-white-text leading-4 tracking-[8%]">READER FAVORITES</p> 
                </div>

                <div>
                  <p className="text-white-text font-fraunces font-semibold text-[44px] leading-13 my-3">Most Saved Lessons</p>
                  <p className="max-w-140 leading-6.5 text-white-text/80">The lessons readers return to again and again, ranked by how many people saved them.</p>
                </div>
            </div>

            <div>
                <LessonCard lessons={favorite} cardClassname="[corner-top-shape:round]!"/>
            </div>
        </div>
    </div>
  )
}

export default Favorites