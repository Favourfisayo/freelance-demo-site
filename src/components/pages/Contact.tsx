import { Button } from "@/components/Button";

export function Contact() {
    return (
        <section id="Contact" className="py-12 sm:py-16">
            <div className="mb-8 flex flex-col items-center text-center gap-2">
                <h2 className="text-4xl sm:text-3xl font-semibold tracking-tight">Send us an email</h2>
                <div className="h-1 w-20 rounded bg-[#1c9cf0]/60" />
            </div>

            <div className="mx-auto max-w-3xl">
                <form className="grid grid-cols-1 gap-4 sm:gap-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-2">
                            <label htmlFor="name" className="text-sm font-medium">Name</label>
                            <input
                                id="name"
                                type="text"
                                placeholder="Jane Doe"
                                className="w-full rounded-md border border-zinc-200/50 dark:border-white/10 bg-white/5 px-3 py-2 outline-none focus:border-[#1c9cf0]"
                                required
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="email" className="text-sm font-medium">Email</label>
                            <input
                                id="email"
                                type="email"
                                placeholder="jane@example.com"
                                className="w-full rounded-md border border-zinc-200/50 dark:border-white/10 bg-white/5 px-3 py-2 outline-none focus:border-[#1c9cf0]"
                                required
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                        <input
                            id="subject"
                            type="text"
                            placeholder="How can we help?"
                            className="w-full rounded-md border border-zinc-200/50 dark:border-white/10 bg-white/5 px-3 py-2 outline-none focus:border-[#1c9cf0]"
                            required
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="message" className="text-sm font-medium">Message</label>
                        <textarea
                            id="message"
                            placeholder="Write your message..."
                            className="min-h-32 w-full rounded-md border border-zinc-200/50 dark:border-white/10 bg-white/5 px-3 py-2 outline-none focus:border-[#1c9cf0]"
                            required
                        />
                    </div>

                    <div className="flex justify-start">
                        <Button text="Send" classname="px-6 py-2 rounded-md bg-[#1c9cf0] hover:bg-[#1789d3] text-white font-medium shadow-md transition-colors" />
                    </div>
                </form>
            </div>
        </section>
    )
}