import Link from "next/link";
import { BistroCookLogo } from "@/components/BistroCookLogo";
import { Facebook, Twitter, Instagram, Youtube, ArrowUp } from "lucide-react";

export function Footer() {
    return (
        <footer id="Others" className="mt-16 border-t  border-zinc-200/30 dark:border-white/10 py-12 sm:py-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8  sm:gap-10 items-center ">
                {/* Column 1: Logo + slogan */}
                <div className="flex flex-col gap-3">
                    <BistroCookLogo/> 
                    <p className="text-sm opacity-80 max-w-sm">
                        Crafted with passion. Serving fresh flavors daily. Your table is always ready at BistroCook.
                    </p>
                </div>

                {/* Column 2: Links */}
                <div className="flex flex-col gap-3 sm:items-start">
                    <h3 className="text-base font-semibold">Legal</h3>
                    <ul className="space-y-2">
                        <li>
                            <Link href="#" className="text-sm hover:text-[#1c9cf0] transition-colors">Privacy Policy</Link>
                        </li>
                        <li>
                            <Link href="#" className="text-sm hover:text-[#1c9cf0] transition-colors">Terms & Conditions</Link>
                        </li>
                        <li>
                            <Link href="#" className="text-sm hover:text-[#1c9cf0] transition-colors">Cookie Policy</Link>
                        </li>
                        <li>
                            <Link href="#Contact" className="text-sm hover:text-[#1c9cf0] transition-colors">Contact</Link>
                        </li>
                    </ul>
                </div>

                {/* Column 3: Socials */}
                <div className="flex flex-col gap-3 sm:items-start">
                    <h3 className="text-base font-semibold">Follow us</h3>
                    <div className="flex items-center gap-3">
                        <Link aria-label="Facebook" href="#" className="p-2 rounded-md border border-zinc-200/40 dark:border-white/10 hover:border-[#1c9cf0] hover:text-[#1c9cf0] transition-colors">
                            <Facebook className="h-5 w-5"/>
                        </Link>
                        <Link aria-label="Twitter" href="#" className="p-2 rounded-md border border-zinc-200/40 dark:border-white/10 hover:border-[#1c9cf0] hover:text-[#1c9cf0] transition-colors">
                            <Twitter className="h-5 w-5"/>
                        </Link>
                        <Link aria-label="Instagram" href="#" className="p-2 rounded-md border border-zinc-200/40 dark:border-white/10 hover:border-[#1c9cf0] hover:text-[#1c9cf0] transition-colors">
                            <Instagram className="h-5 w-5"/>
                        </Link>
                        <Link aria-label="YouTube" href="#" className="p-2 rounded-md border border-zinc-200/40 dark:border-white/10 hover:border-[#1c9cf0] hover:text-[#1c9cf0] transition-colors">
                            <Youtube className="h-5 w-5"/>
                        </Link>
                    </div>
                </div>
            </div>

            <div className="mt-10 pt-6 border-t border-zinc-200/30 dark:border-white/10 text-xs opacity-70 flex flex-col sm:flex-row items-center justify-between gap-2">
                <span>© {new Date().getFullYear()} BistroCook. All rights reserved.</span>
                <div className="flex items-center gap-4">
                <Link 
                        href="#Home" 
                        className="p-2 rounded-md border border-zinc-200/40 dark:border-white/10 hover:border-[#1c9cf0] hover:text-[#1c9cf0] transition-colors"
                        aria-label="Scroll to top"
                >
                        <ArrowUp className="h-4 w-4" />
                    </Link>
                    <span>Designed with <span className="text-[#1c9cf0]">care</span>.</span>
                </div>
            </div>
        </footer>
    )
}