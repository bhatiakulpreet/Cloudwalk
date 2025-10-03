import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white">
      <header className="sticky top-0 z-50 backdrop-blur-lg bg-black/40 border-b border-gray-700 p-4 flex justify-between items-center">
        <h1 className="text-2xl font-serif text-yellow-400">CloudWalk</h1>
        <nav className="space-x-4">
          <a href="#stays" className="hover:text-yellow-400">Stays</a>
          <a href="#story" className="hover:text-yellow-400">Our Story</a>
          <a href="#contact" className="hover:text-yellow-400">Contact</a>
        </nav>
      </header>
      <section className="relative h-[80vh] flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1501785888041-af3ef285b470')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center">
          <h2 className="text-5xl md:text-7xl font-serif text-yellow-400 mb-4">Walk Among the Clouds</h2>
          <p className="text-lg md:text-2xl">Curated stays in treehouses, tiny homes, and luxury escapes.</p>
        </div>
      </section>
      <section id="stays" className="p-8 grid md:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="backdrop-blur-lg bg-white/10 rounded-2xl shadow-lg p-6 hover:scale-105 transition-transform duration-300">
            <img src="https://images.unsplash.com/photo-1505691938895-1758d7feb511" alt="Stay" className="rounded-xl mb-4" />
            <h3 className="text-xl font-semibold mb-2">Luxury Stay {i+1}</h3>
            <p className="text-sm text-gray-300">Experience the beauty of nature with comfort.</p>
          </div>
        ))}
      </section>
      <section id="story" className="p-12 text-center bg-black/60">
        <h2 className="text-4xl font-serif text-yellow-400 mb-6">Our Story</h2>
        <p className="max-w-3xl mx-auto text-gray-300">CloudWalk is more than an aggregator. We are storytellers of unique stays—crafted for those who seek serenity, exclusivity, and adventure. From hidden treehouses to glass glamping domes, every listing is handpicked to transport you beyond the ordinary.</p>
      </section>
      <footer id="contact" className="p-6 bg-black/80 text-center border-t border-gray-700">
        <h4 className="text-yellow-400 font-serif text-xl mb-2">CloudWalk</h4>
        <p className="text-gray-400 mb-4">Luxury stays among the clouds</p>
        <div className="space-x-4">
          <a href="#" className="hover:text-yellow-400">Instagram</a>
          <a href="#" className="hover:text-yellow-400">Facebook</a>
          <a href="#" className="hover:text-yellow-400">Twitter</a>
        </div>
      </footer>
    </div>
  );
}

export default App;