import Image from "next/image";
import { Button } from "@/components/Button";

type MenuItem = {
  id: string;
  name: string;
  price: string;
  imageUrl: string;
};

const items: MenuItem[] = [
  {
    id: "1",
    name: "Classic Burger",
    price: "$12",
    imageUrl:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "2",
    name: "Margherita Pizza",
    price: "$15",
    imageUrl:
      "/Images/menu/pizza.jpg",
  },
  {
    id: "3",
    name: "Grilled Salmon",
    price: "$22",
    imageUrl:
      "/Images/menu/salmon.jpg",
  },
  {
    id: "4",
    name: "Pasta Alfredo",
    price: "$14",
    imageUrl:
      "https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "5",
    name: "Chicken Salad",
    price: "$11",
    imageUrl:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "6",
    name: "Chocolate Cake",
    price: "$8",
    imageUrl:
      "/Images/menu/cake.webp",
  },
];

export function Menu() {
  return (
    <section id="Menu" className="py-12 sm:py-16">
      <div className="mb-8  flex items-center justify-center">
        <h2 className="text-4xl sm:text-3xl font-semibold tracking-tight">Our Menu</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {items.map((item) => (
          <div key={item.id} className="group relative overflow-hidden rounded-xl border border-zinc-200/20 bg-white/5 shadow-sm backdrop-blur-sm dark:border-white/10">
            <div className="relative h-56 sm:h-64 w-full">
              <Image
                src={item.imageUrl}
                alt={item.name}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                priority={false}
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <Button text="Order" classname="px-5 py-2 rounded-md bg-[#1c9cf0] hover:bg-[#1789d3] text-white font-medium shadow-md transition-colors" />
              </div>
            </div>

            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-sm sm:text-base font-medium">{item.name}</span>
              <span className="text-sm sm:text-base font-semibold text-[#1c9cf0]">{item.price}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Button
          text="Show all"
          classname="px-6 py-2 rounded-md border border-[#1c9cf0] text-[#1c9cf0] hover:bg-[#1c9cf0] hover:text-white transition-colors"
        />
      </div>
    </section>
  );
}