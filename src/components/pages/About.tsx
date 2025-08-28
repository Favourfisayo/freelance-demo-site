import Image from "next/image";

export function About() {
    const interiorImages = [
        {
            id: 1,
            url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop",
            alt: "Elegant dining room with warm lighting"
        },
        {
            id: 2,
            url: "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1600&auto=format&fit=crop",
            alt: "Modern restaurant interior with bar counter"
        },
        {
            id: 3,
            url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1600&auto=format&fit=crop",
            alt: "Cozy restaurant seating area"
        }
    ]
    return (
        <section id="About" className="flex flex-col flex-1 gap-10 py-12 sm:py-16">
        <div className="flex flex-col gap-10">
            <div>
            <h2 className="text-4xl sm:text-3xl text-center s font-semibold tracking-tight mb-3">About Our Restaurant</h2>
            <p className="text-base sm:text-lg leading-relaxed opacity-90">
                Welcome to BistroCook, where fresh ingredients meet inspired flavors. Our chefs craft
                seasonal menus that celebrate local produce, while our cozy ambiance makes every meal
                memorable. Whether you are joining us for a quick lunch or a celebratory dinner, we are
                dedicated to serving you delicious food with warm hospitality.
            </p>
            </div>
            </div>

            {/* Row 2: 3-column image gallery */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {interiorImages.map((item) => (
                    <div key={item.id} className="relative h-48 sm:h-60 lg:h-72 rounded-xl overflow-hidden">
                        <Image src={item.url} alt={item.alt} fill className="object-cover" />
                    </div>
                ))}
            </div>

            {/* Row 3: Full-width map */}
            <div className="w-full">
                <div className="relative w-full h-64 sm:h-80 lg:h-96 overflow-hidden rounded-xl">
                    <iframe
                        title="BistroCook Location"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019595985241!2d-122.41941518468197!3d37.77492977975911!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c5d1b1b93%3A0xa2a0e1d0debadf4!2sSan%20Francisco%20City%20Hall!5e0!3m2!1sen!2sus!4v1600000000000!5m2!1sen!2sus"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
            </div>
        </section>
    )
}