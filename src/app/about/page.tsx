import React from "react";
import Image from "next/image";

const About: React.FC = () => (
  <main className="max-w-6xl mx-auto px-6 py-20">
    <h1 className="text-5xl font-bold text-red-600 mb-8 text-center">About PizzaHub</h1>
    <p className="text-lg text-gray-700 leading-relaxed mb-12 text-center">
      At PizzaHub, we believe pizza is more than food — it’s happiness baked in
      a crust. From hand-picked ingredients to our stone-fired ovens, everything
      is crafted to deliver the best experience to your table.
    </p>

    <div className="grid md:grid-cols-3 gap-10 text-center">
      <div>
        <Image src="/chef.jpg" alt="Our Chefs" width={400} height={250} className="rounded-xl shadow-lg" />
        <h2 className="mt-4 text-xl font-semibold">Our Chefs</h2>
        <p className="text-gray-600">Experienced pizzaiolos with passion for flavor.</p>
      </div>
      <div>
        <Image src="/oven.jpg" alt="Stone Oven" width={400} height={250} className="rounded-xl shadow-lg" />
        <h2 className="mt-4 text-xl font-semibold">Stone Ovens</h2>
        <p className="text-gray-600">Traditional ovens for authentic taste.</p>
      </div>
      <div>
        <Image src="/fresh.jpg" alt="Fresh Ingredients" width={400} height={250} className="rounded-xl shadow-lg" />
        <h2 className="mt-4 text-xl font-semibold">Fresh Ingredients</h2>
        <p className="text-gray-600">Locally sourced and always fresh.</p>
      </div>
    </div>
  </main>
);

export default About;
