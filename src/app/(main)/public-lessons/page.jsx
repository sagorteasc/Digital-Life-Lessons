"use client"

import { useState } from "react"
import LessonCard from "@/components/Card"
import { lessons } from "@/data"
import { Button } from "@/components/ui/button"

const PublicLessons = () => {
  const [visibleLessons, setVisibleLessons] = useState(9);

  const publicCards = lessons.filter(lesson => lesson.visibility === "Public");
  const publicLessons = publicCards.slice(0, visibleLessons);
  const showMore = visibleLessons < publicCards.length;

  return (
    <div className='px-6 py-24 font-dm-sans bg-primary-bg'>
        <div className='max-w-360 mx-auto'>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary-bg block" />
              <p className="text-primary-text text-xs font-bold leading-4 tracking-[8%]">PUBLIC LESSONS</p> 
            </div>

            <div>
              <p className="text-primary-text font-fraunces font-semibold text-[56px] leading-16 my-4">Explore Life Lessons</p>
              <div className="flex items-center justify-between">
                <p className="max-w-160 text-lg leading-7 text-secondary-text">Browse wisdom shared by our community. Search by topic, filter by category or emotional tone, and find the lesson you need today.</p>
                <div className="flex items-center gap-2 w-fit bg-card rounded-full border border-divider px-4.5 py-2.5">
                  <span className="w-2 h-2 rounded-full bg-secondary-bg block" />
                  <p className="text-primary-text text-xs font-bold leading-4 tracking-[8%]">{publicCards.length} public lessons</p> 
                </div>
              </div>
            </div>

            <div className="mb-14">
                <LessonCard lessons={publicLessons}/>
            </div>

            {showMore && (
              <div className="flex justify-center">
                <Button variant="secondary" onClick={() => setVisibleLessons(prev => prev + 6)} >
                  See more
                </Button>
              </div>
            )}
        </div>
    </div>
  )
}

export default PublicLessons