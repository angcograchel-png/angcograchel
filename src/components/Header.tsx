'use client';

import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-primary text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-3xl font-bold text-secondary">
          Angela
        </div>
        
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white text-2xl"
        >
          ☰
        </button>

        <nav
          className={`${isOpen ? 'block' : 'hidden'} md:block absolute md:static top-16 left-0 right-0 bg-primary md:bg-transparent`}
        >
          <ul className="flex flex-col md:flex-row gap-8 p-4 md:p-0">
            <li>
              <a
                href="#home"
                className="hover:text-accent transition font-semibold"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#portfolio"
                className="hover:text-accent transition font-semibold"
              >
                Portfolio
              </a>
            </li>
            <li>
              <a
                href="#travel"
                className="hover:text-accent transition font-semibold"
              >
                Travel
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-accent transition font-semibold"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
