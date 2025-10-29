import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-primary">404</h1>
        <h2 className="text-4xl font-semibold mt-4 mb-6">Página no encontrada</h2>
        <p className="text-lg text-gray-600 mb-8">
          Lo sentimos, la página que estás buscando no existe o ha sido movida.
        </p>
        <div className="flex justify-center">
          <Link 
            to="/dashboard" 
            className="px-6 py-3 bg-primary text-white rounded-md hover:bg-gray-800 transition-colors"
          >
            Volver al catálogo
          </Link>
        </div>
        <div className="mt-12">
          <p className="text-gray-500 italic">
            "No todos los que deambulan están perdidos." - J.R.R. Tolkien
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;