import Link from "next/link";
import { lessons } from "@/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";

const views = Math.floor(Math.random() * 9000) + 1000;
const formattedViews = views >= 1000000 ? `${(views / 1000000).toFixed(1)}M` : views >= 1000 ? `${(views / 1000).toFixed(1)}K` : views;

export default async function LessonPage({ params }) {
  const { id } = await params;
  const lesson = lessons.find((item) => String(item.id) === id);

  if (!lesson) {
    return (
      <main className="min-h-screen font-dm-sans bg-primary-bg p-6 text-primary-text">
        <p>Lesson not found.</p>
        <Link href="/public-lessons">
            <Button variant="ghost" className="text-primary-text font-bold text-sm leading-5 flex items-center gap-2 mb-5">
              <ArrowLeft size={16} /> Back to Public Lessons
            </Button>
        </Link>
      </main>
    );
  }

  return (
    <div className="min-h-screen font-dm-sans bg-primary-bg px-6 py-8 text-primary-text">
      <div className="mx-auto max-w-360 space-y-6">
        
        <header className="space-y-5">
          <Link href="/public-lessons">
            <Button variant="ghost" className="text-primary-text font-bold text-sm leading-5 flex items-center gap-2 mb-5">
              <ArrowLeft size={16} /> Back to Public Lessons
            </Button>
          </Link>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">
              {lesson.category}
            </Badge>
            <Badge variant="outline" className={"flex items-center gap-1.5"}>
              <span className="w-2 h-2 rounded-full bg-secondary-bg block" />
              <span className="text-primary-text">{lesson.emotionalTone}</span>
            </Badge>
            <Badge variant="outline">{lesson.accessLevel}</Badge>
          </div>

          <h1 className="max-w-350 text-primary-text font-fraunces text-3xl font-semibold leading-16 sm:text-[56px]">
            {lesson.title}
          </h1>
        </header>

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

        {lesson.image && (
          <Image
            src={lesson.image}
            alt={lesson.title}
            width={1200}
            height={440}
            className="max-h-100 w-full rounded-[28px] object-cover"
          />
        )}

        <div className="flex gap-15 sm:pt-6.5">
          <div className="max-w-250 w-full">
            <p className="whitespace-pre-line leading-7">{lesson.description}</p>
          </div>

          <div className="flex flex-col gap-6">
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
          </div>
        </div>


        <section className="max-w-250 w-full space-y-5">
          <h2 className="flex items-center gap-2 font-fraunces text-xl font-semibold">
            Comments
            <span className="rounded bg-pill-bg px-1.5 py-0.5 font-sans text-xs text-secondary-text">
              {lesson.comments.length}
            </span>
          </h2>

          <Card className="rounded-[20px] border border-divider bg-card py-0 text-primary-text shadow-[0px_2px_8px_0px_#2220220F]">
            <CardContent className="flex gap-3 p-4">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-third-bg text-third-text">A</AvatarFallback>
              </Avatar>

              <div className="flex-1">
                <textarea
                  placeholder="Share your thoughts on this lesson..."
                  className="h-24 w-full resize-none rounded-[14px] bg-pill-bg p-3 text-sm outline-none"
                />
                <div className="mt-2 flex justify-end">
                  <Button variant="secondary">
                    Post Comment
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {lesson.comments.map((comment) => (
            <div key={comment.id} className="flex gap-3 border-b border-divider py-4">
              <Avatar className="h-8 w-8">
                <AvatarImage src={comment.photoURL} alt={comment.name} />
                <AvatarFallback className="bg-third-bg text-third-text">
                  {comment.name[0]}
                </AvatarFallback>
              </Avatar>
          
              <div>
                <p className="text-sm font-semibold">{comment.name}</p>
                <p className="mt-1 text-sm text-secondary-text">{comment.text}</p>
                <p className="mt-1 text-xs text-secondary-text">
                  {new Date(comment.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </section>

      </div>
    </div>
  );
}
