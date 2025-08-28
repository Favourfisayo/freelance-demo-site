"use client"
import Link from "next/link"
import { useState } from "react"
import ThemeChanger from "./ThemeChanger"
import { BistroCookLogo } from "./BistroCookLogo"
import { Menu as MenuIcon, X } from "lucide-react"

export default function Navbar() {
    const nav = ["Home", "Menu", "About", "Contact", "Others"]
    const [open, setOpen] = useState(false)

    return (
        <nav className="p-5 mt-2 fixed top-0 left-0 right-0 mx-auto w-5/6 z-50 lg:rounded-full bg-white/10 dark:bg-black/10 backdrop-blur-md border-b border-white/20 dark:border-white/10">
            <div className="flex items-center justify-between">
                <BistroCookLogo/>
                {/* Desktop nav */}
                <ul className="hidden md:flex items-center gap-8 font-medium">
                    {nav.map((item, i) => (
                        <li
                            key={i}
                            className="relative group after:content-[''] after:opacity-0 hover:after:opacity-100 after:transition-opacity after:ease-in after:duration-300 after:w-full after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-[#1c9cf0]"
                        >
                            <Link href={`#${item}`}>{item}</Link>
                        </li>
                    ))}
                    <ThemeChanger/>
                </ul>
                {/* Mobile toggle */}
                <button
                    aria-label="Toggle menu"
                    className="md:hidden inline-flex items-center justify-center rounded-md p-2 border border-zinc-200/50 dark:border-white/10"
                    onClick={() => setOpen((v) => !v)}
                >
                    {open ? <X className="h-5 w-5"/> : <MenuIcon className="h-5 w-5"/>}
                </button>
            </div>

            {/* Mobile menu */}
            {open && (
                <div className="md:hidden    mt-3  border border-zinc-200/50 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur px-4 py-4">
                    <ul className="flex flex-col gap-4 font-medium">
                        {nav.map((item, i) => (
                            <li key={i}>
                                <Link href={`#${item}`} onClick={() => setOpen(false)} className="block">
                                    {item}
                                </Link>
                            </li>
                        ))}
                        <li className="pt-2 border-t border-zinc-200/50 dark:border-white/10">
                            <ThemeChanger/>
                        </li>
                    </ul>
                </div>
            )}
        </nav>
    )
}