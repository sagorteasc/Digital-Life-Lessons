import CardHeader from "./CardHeader"
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Button } from "../ui/button";
import { ArrowRight, Lock } from "lucide-react";
import Link from "next/link";

const LessonCard = ({lessons, cardClassname= ""}) => {
  return (
    <div>
        <div className="font-dm-sans grid sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-6 pt-12 w-fit mx-auto">
            {lessons.map((lesson) => {
                const design = CardHeader[lesson.category];
                const Header = design?.component;

                return (
                    <div key={lesson.id} className="max-w-96 h-full flex flex-col bg-card border border-divider rounded-[20px] shadow-[0px_2px_8px_0px_#2220220F]">
                        <div className="flex flex-col flex-1">
                            {Header && <Header lesson={lesson} cardClassname={cardClassname} />}
                            <div className="p-6 flex flex-col flex-1">
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-1.5 border border-divider rounded-full px-3 py-1.5">
                                        <span className="w-2 h-2 rounded-full bg-secondary-bg block" />
                                        <p className="text-primary-text font-medium text-xs leading-4">{lesson.category}</p>
                                    </div>

                                    <div>
                                        <p className="font-medium text-xs leading-4 text-secondary-text">{lesson.readingTime}</p>
                                    </div>
                                </div>

                                {lesson.accessLevel === 'Free' ? 
                                    <div className="mb-7 flex-1">
                                        <p className="font-fraunces font-semibold text-[20px] leading-7 mb-2">{lesson.title}</p>
                                        <p className="text-[13px] text-secondary-text leading-5.5">{lesson.description}</p>
                                    </div>
                                : 
                                    <div className="mb-7 flex-1 flex flex-col items-center justify-center gap-2">
                                        <Avatar className={"bg-third-bg w-11! h-11!"}>
                                            <AvatarFallback>
                                                <Lock size={20} className="text-third-text" />
                                            </AvatarFallback>
                                        </Avatar>
                                        <p className="text-sm font-bold text-primary-text leading-5.5">Premium Lesson – Upgrade to view</p>
                                    </div>
                                }

                                <p className="border-t border-divider" />

                                <div className="mt-auto pt-3">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2.5">
                                            <Avatar className={design?.avatarDesign}>
                                                <AvatarFallback>
                                                    <p>{lesson.creator.name.charAt(0).toUpperCase()}</p>
                                                </AvatarFallback>
                                            </Avatar>

                                            <div>
                                                <h4 className="font-bold text-primary-text text-[13px] leading-4.5">{lesson.creator.name}</h4>
                                                <p className="text-secondary-text text-xs leading-4">
                                                    {new Date(lesson.createdAt).toLocaleDateString("en-US", {
                                                      month: "short"  ,
                                                      day: "numeric",
                                                      year: "numeric"
                                                    })}
                                                </p>
                                            </div>
                                        </div>

                                        <div>
                                            {lesson.accessLevel === "Free" ? 
                                                <Link href={`/lessons/${lesson.id}`}>
                                                    <Button variant="primary" className={"px-4.5! py-2.25! text-sm!"}>
                                                        See Details <ArrowRight size={14} />
                                                    </Button>
                                                </Link>
                                            :
                                                <Link href={"/pricing"}>
                                                    <Button variant="secondary" className={"px-4.5! py-2.25! text-sm!"}>
                                                        Upgrade
                                                    </Button>
                                                </Link>
                                            }
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    </div>
  )
}

export default LessonCard