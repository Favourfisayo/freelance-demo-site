
import Image from "next/image";
import { Button } from "../Button";
import { ArrowBigDown } from "lucide-react";
import Link from "next/link";

export function Hero() {
    return (
        <section id="Home" className="py-10 sm:py-14">
            <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
                <div className="flex justify-center md:justify-start">
                    <Image
                        src="/Images/hero/burger.png"
                        alt="Signature gourmet burger"
                        width={520}
                        height={520}
                        priority
                        className="w-full max-w-[420px] md:max-w-[520px] h-auto drop-shadow-xl bg-transparent"
                    />
                </div>

                <div className="text-center w-full md:text-left">
                    <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
                        Taste The Best,
                        <span className="block text-[#1c9cf0]">Savor Every Bite</span>
                    </h1>
                    <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-[55ch] mx-auto md:mx-0">
                        Freshly crafted burgers, sizzling sides, and flavors that keep you coming back.
                    </p>
                    <div className="mt-6 flex items-center justify-center sm:justify-start gap-4">
                        <Button
                            text="Order Now"
                            classname="inline-block rounded-md bg-[#1c9cf0] px-6 py-3 text-white font-semibold shadow-md transition-colors duration-200 hover:bg-[#1788d4] focus:outline-none focus:ring-2 focus:ring-[#1c9cf0] focus:ring-offset-2"
                        />
                    <div className="hover:bg-blue-500 hover:text-white transition-colors duration-300 border border-blue-500  p-4 rounded-full animate-bounce">
                    <Link href="#Menu">
                    <ArrowBigDown/>
                    </Link>
                    </div>
                    </div>
                </div>
            </div>
        </section>
    )
}