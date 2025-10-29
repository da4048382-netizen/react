import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-primary text-white shadow-md">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Link to="/dashboard" className="text-xl font-bold">
              Librería Online
            </Link>
            <span className="ml-2 text-sm italic">El origen de las grandes mentes</span>
          </div>
          
          
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
          
      
          <div className="hidden md:flex space-x-6">
            <Link to="/dashboard" className="hover:text-accent transition-colors">
              Catálogo
            </Link>
            <Link to="/importancia-lectura" className="hover:text-accent transition-colors">
              Importancia de la Lectura
            </Link>
            <button 
              onClick={() => {
                localStorage.removeItem('isAuthenticated');
                window.location.href = '/';
              }}
              className="hover:text-accent transition-colors"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
        
        
        {isMenuOpen && (
          <div className="md:hidden mt-2 py-2 space-y-2">
            <Link 
              to="/dashboard" 
              className="block hover:bg-gray-700 px-2 py-1 rounded"
              onClick={() => setIsMenuOpen(false)}
            >
              Catálogo
            </Link>
            <Link 
              to="/importancia-lectura" 
              className="block hover:bg-gray-700 px-2 py-1 rounded"
              onClick={() => setIsMenuOpen(false)}
            >
              Importancia de la Lectura
            </Link>
            <button 
              onClick={() => {
                localStorage.removeItem('isAuthenticated');
                window.location.href = '/';
              }}
              className="block hover:bg-gray-700 px-2 py-1 rounded w-full text-left"
            >
              Cerrar Sesión
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;