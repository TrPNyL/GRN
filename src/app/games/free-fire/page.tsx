"use client";

import Link from "next/link";
import { useState } from "react";

const packages = [
  { diamonds: 100, price: 130, bonus: 0 },
  { diamonds: 310, price: 390, bonus: 0 },
  { diamonds: 520, price: 650, bonus: 0 },
  { diamonds: 1060, price: 1300, bonus: 0 },
  { diamonds: 2180, price: 2600, bonus: 0, popular: true },
  { diamonds: 5600, price: 6500, bonus: 0 },
  { diamonds: 11500, price: 13000, bonus: 0 },
];

const paymentMethods = [
  { id: "esewa", name: "eSewa", icon: "📱" },
  { id: "khalti", name: "Khalti", icon: "💳" },
  { id: "bank", name: "Bank Transfer", icon: "🏦" },
];

export default function FreeFirePage() {
  const [selectedPackage, setSelectedPackage] = useState<number | null>(null);
  const [playerId, setPlayerId] = useState("");
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-[#0f0f0f]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0f0f0f]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-xl font-bold text-white">
                G
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
                GRN Top-Up
              </span>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                Home
              </Link>
              <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
                About
              </Link>
              <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                Contact
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block p-4 rounded-2xl bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-orange-500/30 mb-6">
            <span className="text-6xl">🔥</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
              Free Fire
            </span>
          </h1>
          <p className="text-xl text-gray-400 mb-2">
            Top up Free Fire Diamonds instantly
          </p>
          <p className="text-gray-500">
            Enter your Player ID and select a package to get started
          </p>
        </div>
      </section>

      {/* Top-up Form */}
      <section className="py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            {/* Player ID Input */}
            <div className="mb-8">
              <label className="block text-gray-400 mb-3 text-sm font-medium">
                Free Fire Player ID
              </label>
              <input
                type="text"
                value={playerId}
                onChange={(e) => setPlayerId(e.target.value)}
                placeholder="Enter your Player ID (e.g., 123456789)"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors text-lg"
              />
              <p className="text-gray-500 text-sm mt-2">
                You can find your Player ID in your Free Fire profile
              </p>
            </div>

            {/* Packages Grid */}
            <div className="mb-8">
              <label className="block text-gray-400 mb-4 text-sm font-medium">
                Select Package
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {packages.map((pkg, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedPackage(index)}
                    className={`relative p-4 rounded-xl border transition-all duration-300 text-left ${
                      selectedPackage === index
                        ? "bg-gradient-to-br from-orange-500/20 to-red-500/20 border-orange-500"
                        : "bg-white/5 border-white/10 hover:border-white/20"
                    }`}
                  >
                    {pkg.popular && (
                      <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                        Popular
                      </span>
                    )}
                    <div className="text-xl font-bold text-white mb-1">
                      {pkg.diamonds.toLocaleString()} 💎
                    </div>
                    <div className="text-gray-400 text-sm">NPR {pkg.price}</div>
                    {pkg.bonus > 0 && (
                      <div className="text-orange-400 text-xs mt-1">
                        +{pkg.bonus} Bonus
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Payment Methods */}
            <div className="mb-8">
              <label className="block text-gray-400 mb-4 text-sm font-medium">
                Payment Method
              </label>
              <div className="grid grid-cols-3 gap-4">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setSelectedPayment(method.id)}
                    className={`p-4 rounded-xl border transition-all duration-300 ${
                      selectedPayment === method.id
                        ? "bg-gradient-to-br from-indigo-500/20 to-pink-500/20 border-indigo-500"
                        : "bg-white/5 border-white/10 hover:border-white/20"
                    }`}
                  >
                    <div className="text-2xl mb-2">{method.icon}</div>
                    <div className="text-white text-sm font-medium">{method.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            {selectedPackage !== null && (
              <div className="bg-white/5 rounded-xl p-6 mb-8 border border-white/10">
                <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-gray-400">
                    <span>Package</span>
                    <span className="text-white">
                      {packages[selectedPackage].diamonds.toLocaleString()} Diamonds
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Player ID</span>
                    <span className="text-white">{playerId || "Not entered"}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Payment Method</span>
                    <span className="text-white">
                      {selectedPayment
                        ? paymentMethods.find((m) => m.id === selectedPayment)?.name
                        : "Not selected"}
                    </span>
                  </div>
                  <div className="border-t border-white/10 pt-2 mt-2">
                    <div className="flex justify-between">
                      <span className="text-white font-semibold">Total</span>
                      <span className="text-xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                        NPR {packages[selectedPackage].price}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              disabled={selectedPackage === null || !playerId || !selectedPayment}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold py-4 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {selectedPackage === null
                ? "Select a Package"
                : !playerId
                ? "Enter Player ID"
                : !selectedPayment
                ? "Select Payment Method"
                : "Proceed to Payment"}
            </button>
          </div>
        </div>
      </section>

      {/* Instructions */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-center bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
            How to Top Up
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Enter ID", desc: "Input your Free Fire Player ID" },
              { step: "2", title: "Select Package", desc: "Choose your diamond package" },
              { step: "3", title: "Pay", desc: "Complete payment via eSewa/Khalti" },
              { step: "4", title: "Receive", desc: "Diamonds added within 5-10 mins" },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-xl font-bold text-white">
                G
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
                GRN Top-Up
              </span>
            </div>
            <p className="text-gray-500 text-sm">
              &copy; 2024 Gamers Republic Nepal. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                Home
              </Link>
              <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
                About
              </Link>
              <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
