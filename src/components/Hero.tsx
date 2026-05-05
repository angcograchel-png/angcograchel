'use client';

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-gradient-to-r from-primary via-secondary to-accent flex items-center justify-center text-white px-4"
    >
      <div className="text-center max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Angela Cograchel
        </h1>
        <p className="text-2xl md:text-3xl mb-8 font-light">
          Web Developer | Explorer | Adventure Seeker
        </p>
        <p className="text-lg md:text-xl mb-12 max-w-2xl mx-auto opacity-90">
          Welcome to my digital home where I share my portfolio projects and travel adventures around the world.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="#portfolio"
            className="bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-accent hover:text-white transition"
          >
            View Portfolio
          </a>
          <a
            href="#travel"
            className="border-2 border-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-primary transition"
          >
            My Adventures
          </a>
        </div>
      </div>
    </section>
  );
}
