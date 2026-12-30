// "use client";
import { Suspense } from "react";
import DesktopNav from './components/DesktopNav'

const Navbar = () => {
  return (
    <div>
      <Suspense fallback={<div className="h-18.25 border-b border-divider bg-primary-bg" />}>
        <DesktopNav/>
      </Suspense>
    </div>
  )
}

export default Navbar;