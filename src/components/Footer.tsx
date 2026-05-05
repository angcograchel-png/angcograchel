'use client';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-secondary">
              Angela Cograchel
            </h3>
            <p className="text-gray-300">
              Web developer, explorer, and adventure seeker.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="text-gray-300 space-y-2">
              <li>
                <a href="#portfolio" className="hover:text-accent transition">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#travel" className="hover:text-accent transition">
                  Travel
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-accent transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a
                href="https://github.com/angcograchel-png"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition"
              >
                GitHub
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition"
              >
                Twitter
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <hr className="border-gray-700 mb-8" />

        <div className="text-center text-gray-400">
          <p>
            © {currentYear} Angela Cograchel. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
