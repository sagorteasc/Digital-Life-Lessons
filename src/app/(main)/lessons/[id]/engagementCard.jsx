import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const views = Math.floor(Math.random() * 9000) + 1000;
const formattedViews = views >= 1000000 ? `${(views / 1000000).toFixed(1)}M` : views >= 1000 ? `${(views / 1000).toFixed(1)}K` : views;

const EngagementCard = ({lesson}) => {
  return (
    <Card className="border-divider bg-card text-primary-text rounded-[24px] shadow-[0px_2px_8px_0px_#2220220F] p-7">
        <CardHeader className={"px-0"}>
          <CardTitle className="font-bold text-secondary-text text-xs leading-4 tracking-[8%] uppercase">Engagement</CardTitle>
        </CardHeader>

        <CardContent className="grid grid-cols-3 p-0">
          <div>
            <p className="font-fraunces font-semibold text-[28px] leading-9">{lesson.likesCount}</p>
            <p className="text-secondary-text text-[13px] leading-4.5">Likes</p>
          </div>

          <div className="border-l border-divider pl-5">
            <p className="font-fraunces font-semibold text-[28px] leading-9">{lesson.favoritesCount}</p>
            <p className="text-secondary-text text-[13px] leading-4.5">Favorites</p>
          </div>

          <div className="border-l border-divider pl-5">
            <p className="font-fraunces font-semibold text-[28px] leading-9">{formattedViews }</p>
            <p className="text-secondary-text text-[13px] leading-4.5">Views</p>
          </div>
        </CardContent>
    </Card>
  )
}

export default EngagementCard