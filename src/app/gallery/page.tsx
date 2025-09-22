import React from "react";
import Image from "next/image";

const Gallery: React.FC = () => (
  <main className="max-w-7xl mx-auto px-6 py-20">
    <h1 className="text-5xl font-bold text-red-600 mb-12 text-center">Pizza Gallery</h1>
    <div className="grid md:grid-cols-3 gap-8">
      {["/slice.jpg", "/family.jpg", "/party.jpg", "/pizza1.jpg", "/pizza2.jpg", "/pizza3.jpg"].map((src, i) => (
        <Image key={i} src={src} alt="Pizza Pic" width={400} height={250} className="rounded-xl shadow-lg hover:scale-105 transition" />
      ))}
    </div>
  </main>
);

export default Gallery;
