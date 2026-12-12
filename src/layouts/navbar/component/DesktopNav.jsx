"use client";
import { Button } from "@/components/ui/button"
import navList from "@/constant"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { easeInOut, motion } from "motion/react";

const DesktopNav = () => {

  const pathname = usePathname();
    
  return (
    <div className="px-6 py-4 font-dm-sans bg-[#F7F0F0] border-b border-[#E3E3D8]">
        <div className="max-w-360 mx-auto flex items-center justify-between">
            <Link href={"/"}>
                <Image src={'/DesktopLogo.svg'} alt="Nav Logo" width={260} height={40}  />
            </Link>
            <div>
                <ul className="list-none flex items-center justify-between gap-8">
                    {navList.map((link) => (
                        <motion.li
                            key={link.name}
                            initial="nonActive"
                            animate={pathname === link.href ? "active" : "nonActive"}
                            whileHover="hover"
                        >
                            <Link href={link.href} className="relative block">
                                {link.name}
                                <motion.span
                                    variants={{
                                        nonActive: { scaleX: 0, opacity: 0 },
                                        hover: { scaleX: 1, opacity: 1, width: "100%" },
                                        active: { scaleX: 1, opacity: 1, width: "85%" },
                                    }}
                                    transition={{ duration: 0.2 }}
                                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-0.75 rounded-full bg-[#C3D809]"
                                />
                            </Link>
                        </motion.li>
                    ))}
                </ul>
            </div>
            <div className="flex items-center gap-2">
                <motion.div whileHover={{scale: 1.02}} whileTap={{scale:0.95}} transition={{duration: 0.2, ease: "easeInOut"}}>
                    <Button variant="primary" className={"border-none!"}>Login</Button>
                </motion.div>
                <motion.div whileHover={{scale: 1.02}} whileTap={{scale:0.95}} transition={{duration: 0.2, ease: "easeInOut"}}>
                    <Button variant="secondary">Sign Up</Button>
                </motion.div>
            </div>
        </div>
    </div>
  )
}

export default DesktopNav