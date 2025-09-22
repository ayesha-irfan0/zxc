import React from "react";

const Contact: React.FC = () => (
  <main className="max-w-4xl mx-auto px-6 py-20">
    <h1 className="text-5xl font-bold text-red-600 mb-10 text-center">Contact Us</h1>

    <p className="text-lg text-gray-700 text-center mb-12">
      Have a question or want to place a custom order? Fill out the form or reach us directly.
    </p>

    <div className="grid md:grid-cols-2 gap-12">
      {/* Contact Info */}
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Phone</h2>
          <p className="text-gray-600">+1 (234) 567-890</p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Email</h2>
          <p className="text-gray-600">support@pizzahub.com</p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Location</h2>
          <p className="text-gray-600">123 Pizza Street, New York, NY</p>
        </div>
      </div>

      {/* Contact Form */}
      <form className="bg-white p-8 rounded-xl shadow-md space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Name</label>
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border rounded-lg p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border rounded-lg p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Message</label>
          <textarea
            placeholder="Your Message"
            rows={4}
            className="w-full border rounded-lg p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-red-500"
          ></textarea>
        </div>
        <button
          type="submit"
          className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition"
        >
          Send Message
        </button>
      </form>
    </div>
  </main>
);

export default Contact;
