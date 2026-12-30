import { Card, CardContent } from "@/components/ui/card"

const StatusCard = ({lesson}) => {
  return (
    <Card className="rounded-[20px] border border-divider bg-card py-0 text-primary-text shadow-[0px_2px_8px_0px_#2220220F]">
        <CardContent className="grid grid-cols-2 gap-4 p-4 sm:grid-cols-4">
          <div className="border-r border-divider pr-3">
            <p className="text-xs font-bold leading-4 uppercase tracking-[8%] text-secondary-text">Created</p>
            <p className="text-primary-text mt-1 font-bold leading-5.5">
              {new Date(lesson.createdAt).toLocaleDateString()}
            </p>
          </div>

          <div className="border-r border-divider pr-3">
            <p className="text-xs font-bold leading-4 uppercase tracking-[8%] text-secondary-text">Last updated</p>
            <p className="text-primary-text mt-1 font-bold leading-5.5">
              {new Date(lesson.updatedAt).toLocaleDateString()}
            </p>
          </div>

          <div className="border-r border-divider pr-3">
            <p className="text-xs font-bold leading-4 uppercase tracking-[8%] text-secondary-text">Visibility</p>
            <p className="mt-1 flex items-center gap-2 text-primary-text font-bold leading-5.5">
              <span className="w-2 h-2 rounded-full bg-secondary-bg block" />
              {lesson.visibility}
            </p>
          </div>
          
          <div>
            <p className="text-xs font-bold leading-4 uppercase tracking-[8%] text-secondary-text">Reading time</p>
            <p className="text-primary-text mt-1 font-bold leading-5.5">{lesson.readingTime}</p>
          </div>
        </CardContent>
    </Card>
  )
}

export default StatusCard