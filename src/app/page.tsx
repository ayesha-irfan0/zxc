import React from "react";
import Image from "next/image";

const Home: React.FC = () => (
  <main>
    {/* Hero Section */}
    <section className="relative h-[70vh] flex items-center justify-center text-center">
      <Image
        src="/pizza-hero.jpg"
        alt="Pizza Hero"
        fill
        className="object-cover brightness-75"
        priority
      />
      <div className="relative z-10 text-white">
        <h1 className="text-6xl font-extrabold drop-shadow-lg">Welcome to PizzaHub</h1>
        <p className="text-lg mt-4">Hot, cheesy, and delivered in minutes!</p>
        <button className="mt-6 px-8 py-4 bg-red-600 text-white rounded-full text-lg font-semibold shadow-lg hover:bg-red-500 transition">
          Order Now
        </button>
      </div>
    </section>

    {/* Featured Pizzas */}
    <section className="max-w-7xl mx-auto px-6 py-20 text-center">
      <h2 className="text-4xl font-bold text-red-600 mb-12">Our Specials</h2>
      <div className="grid md:grid-cols-3 gap-10">
        <div>
          <Image src="/margherita.jpg" alt="Margherita" width={400} height={250} className="rounded-xl shadow-lg" />
          <h3 className="mt-4 text-xl font-semibold">Margherita</h3>
          <p className="text-gray-600">Classic, fresh mozzarella and basil.</p>
        </div>
        <div>
          <Image src="/pepperoni.jpg" alt="Pepperoni" width={400} height={250} className="rounded-xl shadow-lg" />
          <h3 className="mt-4 text-xl font-semibold">Pepperoni</h3>
          <p className="text-gray-600">America’s favorite, loaded with pepperoni.</p>
        </div>
        <div>
          <Image src="/veggie.jpg" alt="Veggie Pizza" width={400} height={250} className="rounded-xl shadow-lg" />
          <h3 className="mt-4 text-xl font-semibold">Veggie Delight</h3>
          <p className="text-gray-600">Fresh veggies with melty cheese goodness.</p>
        </div>
      </div>
    </section>
  </main>
);

export default Home;
