"use client"
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const Header = ({lesson}) => {
  return (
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
  )
}

export default Header