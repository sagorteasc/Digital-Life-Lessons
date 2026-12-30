import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

const AuthorCard = ({lesson}) => {
  return (
    <Card className="w-full max-w-95 rounded-[24px] border border-divider bg-card p-7 text-primary-text shadow-[0px_2px_8px_0px_#2220220F]">
        <CardHeader className="p-0">
          <p className="text-xs font-bold uppercase tracking-[8%] leading-4 text-secondary-text">
            About the author
          </p>
        </CardHeader>

        <CardContent className="p-0">
          <div className="flex items-center gap-4">
            <Avatar className="h-18 w-18">
              <AvatarFallback className="bg-third-bg font-bold leading-9 text-[29px] text-third-text">
                {lesson.creator.name.slice(0, 1)}
              </AvatarFallback>
            </Avatar>

            <div> 
              <p className="font-fraunces text-primary-text text-[22px] leading-7 font-semibold">
                {lesson.creator.name}
              </p>
              <p className="mt-0.5 text-sm text-secondary-text leading-5.5">
                Writes about {lesson.category}
              </p>
            </div>

          </div>

          <div className="my-5 border-t border-divider" />

          <div className="flex items-baseline gap-2.5">
            <p className="font-fraunces text-primary-text font-semibold text-[44px] leading-12">
              {lesson.creator.totalLessonsCreated}
            </p>
            <p className="text-sm text-secondary-text leading-7.5">lessons created</p>
          </div>
          
          <div className="my-5 border-t border-divider" />
          <Link href={`/authors/${lesson.creatorId}`}>
            <Button variant="primary">
                View all lessons by this author
                <ArrowRight size={16} />
            </Button>
          </Link>
        </CardContent>
    </Card>
  )
}

export default AuthorCard