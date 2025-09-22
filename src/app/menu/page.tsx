import React from "react";
import Image from "next/image";

const Menu: React.FC = () => (
  <main className="max-w-7xl mx-auto px-6 py-20">
    <h1 className="text-5xl font-bold text-red-600 mb-12 text-center">Our Menu</h1>
    <div className="grid md:grid-cols-3 gap-10">
      {[
        { name: "BBQ Chicken", img: "/bbq.jpg", desc: "Smoky chicken with BBQ sauce." },
        { name: "Four Cheese", img: "/cheese.jpg", desc: "Mozzarella, cheddar, parmesan & gorgonzola." },
        { name: "Hawaiian", img: "/hawaiian.jpg", desc: "Pineapple and ham with cheesy goodness." },
        { name: "Meat Lovers", img: "/meat.jpg", desc: "Packed with pepperoni, sausage & bacon." },
        { name: "Veggie Supreme", img: "/veggie2.jpg", desc: "A rainbow of garden-fresh veggies." },
        { name: "Spicy Peri Peri", img: "/peri.jpg", desc: "Hot & spicy chicken with peri-peri sauce." },
      ].map((item, i) => (
        <div key={i} className="bg-white p-6 rounded-xl shadow-lg text-center hover:scale-105 transition">
          <Image src={item.img} alt={item.name} width={400} height={250} className="rounded-lg mx-auto" />
          <h2 className="mt-4 text-xl font-bold text-gray-800">{item.name}</h2>
          <p className="text-gray-600">{item.desc}</p>
        </div>
      ))}
    </div>
  </main>
);

export default Menu;
