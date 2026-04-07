import React from 'react';
import Link from 'next/link';

const Header: React.FC = () => {
  return (
    <header className="bg-cardBg p-4 md:py-6 sticky top-0 z-50 shadow-lg">
      <nav className="container mx-auto flex flex-col md:flex-row items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-primary hover:text-accent transition-colors duration-300 mb-4 md:mb-0">
          StreamerBrand Hub
        </Link>

        <ul className="flex flex-wrap justify-center md:flex-row gap-x-6 gap-y-2 md:gap-x-8 text-lg font-medium">
          <li>
            <Link href="#servicios" className="text-textLight hover:text-primary transition-colors duration-300">
              Servicios
            </Link>
          </li>
          <li>
            <Link href="#streamers" className="text-textLight hover:text-primary transition-colors duration-300">
              Para Streamers
            </Link>
          </li>
          <li>
            <Link href="#marcas" className="text-textLight hover:text-primary transition-colors duration-300">
              Para Marcas
            </Link>
          </li>
          <li>
            <Link href="#contacto" className="text-textLight hover:text-primary transition-colors duration-300">
              Contacto
            </Link>
          </li>
        </ul>

        <div className="mt-4 md:mt-0">
          <Link href="#empezar" className="bg-accent text-secondary font-bold py-2 px-5 rounded-lg shadow-md hover:bg-primary transition-colors duration-300 whitespace-nowrap">
            Empezar Colaboración
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
