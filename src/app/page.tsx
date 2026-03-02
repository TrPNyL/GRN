import Image from "next/image";
import Link from "next/link";

const games = [
  {
    name: "Free Fire",
    category: "Battle Royale",
    image: "🔥",
    popular: true,
  },
  {
    name: "PUBG Mobile",
    category: "Battle Royale",
    image: "🎯",
    popular: true,
  },
  {
    name: "Mobile Legends",
    category: "MOBA",
    image: "⚔️",
    popular: true,
  },
  {
    name: "Genshin Impact",
    category: "RPG",
    image: "🌟",
    popular: false,
  },
  {
    name: "Call of Duty Mobile",
    category: "FPS",
    image: "🔫",
    popular: false,
  },
  {
    name: "Valorant",
    category: "FPS",
    image: "🎮",
    popular: true,
  },
  {
    name: "Fortnite",
    category: "Battle Royale",
    image: "⛏️",
    popular: false,
  },
  {
    name: "Roblox",
    category: "Sandbox",
    image: "🧊",
    popular: false,
  },
];

const features = [
  {
    icon: "⚡",
    title: "Instant Delivery",
    description: "Get your game credits delivered within minutes of payment",
  },
  {
    icon: "🔒",
    title: "100% Secure",
    description: "Your transactions are encrypted and completely safe",
  },
  {
    icon: "💰",
    title: "Best Prices",
    description: "Competitive rates with no hidden fees",
  },
  {
    icon: "🎧",
    title: "24/7 Support",
    description: "Our team is always ready to help you",
  },
];

const steps = [
  {
    number: "01",
    title: "Select Game",
    description: "Choose your favorite game from our extensive list",
  },
  {
    number: "02",
    title: "Enter Details",
    description: "Provide your Player ID and select the amount",
  },
  {
    number: "03",
    title: "Make Payment",
    description: "Pay using eSewa, Khalti, or bank transfer",
  },
  {
    number: "04",
    title: "Receive Credits",
    description: "Get your game credits instantly",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f0f0f]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0f0f0f]/80 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg">G</span>
              </div>
              <span className="text-xl font-bold text-white">GRN</span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="/about" className="text-gray-300 hover:text-white transition-colors">About</Link>
              <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link>
              <a href="#games" className="text-gray-300 hover:text-white transition-colors">Games</a>
              <a href="#features" className="text-gray-300 hover:text-white transition-colors">Features</a>
            </div>
            <Link href="/games/free-fire" className="px-6 py-2 bg-gradient-to-r from-indigo-500 to-pink-500 text-white rounded-full font-medium hover:opacity-90 transition-opacity">
              Top Up Now
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span className="text-sm text-gray-300">Trusted by 50,000+ Gamers in Nepal</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
              Gamers Republic{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
                Nepal
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
              Fast, secure, and affordable game top-up services. Recharge your favorite games instantly with the most trusted platform in Nepal.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/games/free-fire" className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-pink-500 text-white rounded-full font-semibold text-lg hover:opacity-90 transition-opacity glow text-center">
                Start Top-Up
              </Link>
              <a href="#games" className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-full font-semibold text-lg hover:bg-white/10 transition-colors text-center">
                View Prices
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Games Section */}
      <section id="games" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Popular Games</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Top up for all your favorite games at the best rates
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {games.map((game, index) => (
              <Link
                key={index}
                href={game.name === "Free Fire" ? "/games/free-fire" : "#"}
                className="group relative bg-[#2a2a2a] rounded-2xl p-6 cursor-pointer card-hover gradient-border block"
              >
                {game.popular && (
                  <span className="absolute top-4 right-4 px-2 py-1 bg-pink-500/20 text-pink-400 text-xs font-medium rounded-full">
                    Popular
                  </span>
                )}
                <div className="text-5xl mb-4">{game.image}</div>
                <h3 className="text-white font-semibold mb-1">{game.name}</h3>
                <p className="text-gray-400 text-sm">{game.category}</p>
                <div className="mt-4 pt-4 border-t border-white/10">
                  <span className="text-indigo-400 text-sm font-medium group-hover:text-indigo-300">
                    Top Up →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Why Choose GRN?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              We provide the best gaming top-up experience in Nepal
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-[#1a1a1a] rounded-2xl p-8 border border-white/5 hover:border-indigo-500/30 transition-colors"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500/20 to-pink-500/20 flex items-center justify-center text-3xl mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Get your game credits in just 4 simple steps
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-[#2a2a2a] rounded-2xl p-8 relative z-10">
                  <span className="text-5xl font-bold text-white/10 absolute top-4 right-4">
                    {step.number}
                  </span>
                  <h3 className="text-xl font-semibold text-white mb-3 relative z-10">{step.title}</h3>
                  <p className="text-gray-400 relative z-10">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-indigo-500 to-pink-500"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">Payment Methods</h2>
            <p className="text-gray-400">Pay securely with your preferred method</p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            {["eSewa", "Khalti", "Bank Transfer", "Cash"].map((method, index) => (
              <div
                key={index}
                className="px-8 py-4 bg-[#1a1a1a] rounded-xl border border-white/10 text-white font-medium hover:border-indigo-500/50 transition-colors"
              >
                {method}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-indigo-600 to-pink-600 rounded-3xl p-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Top Up?
            </h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              Join thousands of satisfied gamers and get your game credits instantly
            </p>
            <button className="px-8 py-4 bg-white text-indigo-600 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors">
              Get Started Now
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-12 px-4 sm:px-6 lg:px-8 bg-[#1a1a1a] border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">G</span>
                </div>
                <span className="text-xl font-bold text-white">GRN</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-sm">
                Nepal&apos;s most trusted gaming top-up platform. Fast, secure, and affordable game credits for all your favorite games.
              </p>
              <div className="flex gap-4">
                {["Facebook", "Instagram", "Discord"].map((social, index) => (
                  <a
                    key={index}
                    href="#"
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    {social[0]}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-3">
                {["Home", "Games", "Pricing", "About Us"].map((link, index) => (
                  <li key={index}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <ul className="space-y-3 text-gray-400">
                <li>support@grn.com.np</li>
                <li>+977 98XXXXXXXX</li>
                <li>Kathmandu, Nepal</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2026 Gamers Republic Nepal. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
