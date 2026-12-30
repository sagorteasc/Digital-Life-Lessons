"use client";
import { useSyncExternalStore } from "react";
import FB from "@/components/Icons/FB"
import Instagram from "@/components/Icons/Instagram"
import Linkedin from "@/components/Icons/Linkedin"
import X from "@/components/Icons/X"
import { footerLink } from "@/constant"
import Image from "next/image"
import Link from "next/link"
import { motion } from "motion/react";
import { Mail, MapPin } from "lucide-react";

const emptySubscribe = () => () => {};
const getYear = () => new Date().getFullYear();
const getServerYear = () => "";

const Footer = () => {
    const socialLinks= [FB, Instagram, Linkedin, X];
    const year = useSyncExternalStore(emptySubscribe, getYear, getServerYear);
  return (
    <div className='px-6 pt-24 py-8 font-dm-sans bg-third-bg'>
        <div className='max-w-360 mx-auto'>
            <div className="flex justify-between pb-14">
                <div className="max-w-100 flex flex-col gap-5">
                  <Link href={"/"}>
                    <Image 
                      src={'/FooterLogo.svg'}
                      alt="Footer logo"
                      width={260}
                      height={40}
                    />
                  </Link>
                  <p className="text-white-text/70 text-[15px] leading-6">A home for the lessons life teaches us. Record what you learn, revisit it when you need it, and learn from the people around you.</p>

                  <div className="flex items-center gap-3">
                    {socialLinks.map((Icon, idx) => (
                        <span key={idx} className="w-11 h-11 rounded-full border border-white-text flex items-center justify-center cursor-pointer hover:bg-secondary-bg/80 transition-colors duration-200">
                            <Icon />
                        </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-third-text font-bold text-xs leading-4 mb-3.5">QUICK LINKS</p>
                  <div>
                    <ul className="list-none flex flex-col gap-3.5">
                    {footerLink.map((link) => (
                        <motion.li
                            key={link.name}
                            whileHover="hover"
                        >
                            <Link href={link.href} className="relative block text-white-text">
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
                </div>

                <div>
                    <p className="text-third-text font-bold text-xs leading-4">CONTACT</p>

                    <div className="flex items-center gap-2.5 my-3.5">
                      <Mail className="text-secondary-bg" size={18} />
                      <p className="text-white-text text-[15px] leading-5.5">hello@digitallifelessons.com</p>
                    </div>

                    <div className="flex items-center gap-2.5 my-3.5">
                      <MapPin className="text-secondary-bg" size={18} />
                      <p className="text-white-text text-[15px] leading-5.5">Dhaka, Bangladesh</p>
                    </div>
                </div>
            </div>
            
            <div className="border-t border-white-text pb-14" />

            <div className="flex items-center justify-between">
              <p className="text-white-text/70 text-[13px] leading-4.5">&copy; {year} Digital Life Lessons. All rights reserved.</p>
              <p className="text-white-text/70 text-[13px] leading-4.5">Terms & Conditions</p>
            </div>
        </div>
    </div>
  )
}

export default Footer