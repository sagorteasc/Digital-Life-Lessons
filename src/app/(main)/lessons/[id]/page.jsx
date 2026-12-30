import { Suspense } from "react";
import Link from "next/link";
import { lessons } from "@/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Header from "./header";
import StatusCard from "./statusCard";
import AuthorCard from "./authorCard";
import EngagementCard from "./engagementCard";

async function LessonContent({ params }) {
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
        
        <Header lesson={lesson} />

        <StatusCard lesson={lesson} />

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
            <AuthorCard lesson={lesson} />

            <EngagementCard lesson={lesson} />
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

export default function LessonPage({ params }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-primary-bg px-6 py-8" />}>
      <LessonContent params={params} />
    </Suspense>
  );
}
