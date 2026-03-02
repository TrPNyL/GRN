import Link from "next/link";

export default function AboutPage() {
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
              <Link href="/about" className="text-white transition-colors">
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
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">Gamers Republic Nepal</span>
          </h1>
          <p className="text-xl text-gray-400">
            Nepal&apos;s most trusted game top-up center since 2020
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/10">
            <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
              Our Story
            </h2>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Gamers Republic Nepal (GRN) was founded with a simple mission: to make game top-ups accessible, 
              affordable, and instant for Nepali gamers. What started as a small service has grown into 
              Nepal&apos;s most trusted game credit provider.
            </p>
            <p className="text-gray-400 mb-6 leading-relaxed">
              We understand the passion of gamers because we are gamers ourselves. Our team works 24/7 
              to ensure you never miss out on your favorite in-game events, skins, or battle passes.
            </p>
            <p className="text-gray-400 leading-relaxed">
              With partnerships with major payment providers like eSewa and Khalti, we offer the most 
              convenient payment options for Nepali players.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { number: "50K+", label: "Happy Gamers" },
              { number: "100K+", label: "Top-ups Done" },
              { number: "99.9%", label: "Success Rate" },
              { number: "24/7", label: "Support" },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-xl p-6 text-center border border-white/10"
              >
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-indigo-500/10 to-pink-500/10 rounded-2xl p-8 border border-indigo-500/20">
              <h3 className="text-xl font-bold mb-4 text-white">Our Mission</h3>
              <p className="text-gray-400 leading-relaxed">
                To provide fast, secure, and affordable game top-up services to every gamer in Nepal, 
                ensuring no one misses out on their gaming experience due to payment barriers.
              </p>
            </div>
            <div className="bg-gradient-to-br from-pink-500/10 to-indigo-500/10 rounded-2xl p-8 border border-pink-500/20">
              <h3 className="text-xl font-bold mb-4 text-white">Our Vision</h3>
              <p className="text-gray-400 leading-relaxed">
                To become the leading gaming service provider in Nepal, supporting the growing esports 
                and gaming community with innovative solutions and unmatched customer service.
              </p>
            </div>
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
