import React from "react";
import Image from "next/image";

const Services: React.FC = () => (
  <main className="max-w-7xl mx-auto px-6 py-20">
    <h1 className="text-5xl font-bold text-red-600 mb-12 text-center">Our Services</h1>
    <div className="grid md:grid-cols-3 gap-10 text-center">
      <div>
        <Image src="/delivery.jpg" alt="Delivery" width={400} height={250} className="rounded-xl shadow-lg" />
        <h2 className="mt-4 text-xl font-semibold">Fast Delivery</h2>
        <p className="text-gray-600">Hot pizzas delivered in under 30 minutes.</p>
      </div>
      <div>
        <Image src="/catering.jpg" alt="Catering" width={400} height={250} className="rounded-xl shadow-lg" />
        <h2 className="mt-4 text-xl font-semibold">Event Catering</h2>
        <p className="text-gray-600">Pizza catering for parties, weddings, and offices.</p>
      </div>
      <div>
        <Image src="/custom.jpg" alt="Custom Orders" width={400} height={250} className="rounded-xl shadow-lg" />
        <h2 className="mt-4 text-xl font-semibold">Custom Orders</h2>
        <p className="text-gray-600">Personalize pizzas just the way you love them.</p>
      </div>
    </div>
  </main>
);

export default Services;
