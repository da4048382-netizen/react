import React from 'react';
import './Dashboard.css';

function Dashboard() {
  
  const libros = [
    { id: 1,  titulo: "Álgebra de Baldor", imagen: "/algebra de baldor.jpeg" },
    { id: 2,  titulo: "Aristóteles", imagen: "/aristoteles.jpeg" },
    { id: 3,  titulo: "Cálculo Diferencial e Integral", imagen: "/calculo diferencial e integral.jpeg" },
    { id: 4,  titulo: "Cómo Ser un Estoico", imagen: "/como ser un estoico.jpeg" },
    { id: 5,  titulo: "Deja de Ser Tú", imagen: "/deja de ser tu.jpeg" },
    { id: 6,  titulo: "Desobediencia Civil", imagen: "/desobediencia civil.jpeg" },
    { id: 7,  titulo: "El Arte de Sobrevivir", imagen: "/el arte de sobrevivir.jpeg" },
    { id: 8,  titulo: "El Banquete", imagen: "/el banquete.jpeg" },
    { id: 9,  titulo: "El Extranjero", imagen: "/el extranjero.jpeg" },
    { id: 10, titulo: "El Hombre en Busca de Sentido", imagen: "/el hombre en busca de sentido.jpeg" },
    { id: 11, titulo: "El Mito de Sísifo", imagen: "/el mito de sisifo.jpeg" },
    { id: 12, titulo: "El Príncipe", imagen: "/el principe.jpeg" },
    { id: 13, titulo: "El Simposiarca", imagen: "/el simposiarca.jpeg" },
    { id: 14, titulo: "Filosofía para la Felicidad", imagen: "/filosofia para la felicidad.jpeg" },
    { id: 15, titulo: "La Vida en los Bosques", imagen: "/la vida en los bosques.jpeg" },
    { id: 16, titulo: "Las 48 Leyes del Poder", imagen: "/las 48 leyes del poder.jpeg" },
    { id: 17, titulo: "Lo que Necesitas en la Universidad", imagen: "/lo que necesitas en la universidad.jpeg" },
    { id: 18, titulo: "Metamorfosis", imagen: "/metamorfosis.jpeg" },
    { id: 19, titulo: "Qué es la Filosofía", imagen: "/que es la filosofia.jpeg" }
  ];

  const generarPrecio = () => {
    return (Math.random() * 80000 + 10000).toFixed(0);
  };

  return (
    <div className="dashboard">
      <h2>Catálogo de Libros</h2>
      <div className="libros-grid">
        {libros.map((libro) => (
          <div key={libro.id} className="libro-card">
            <img
              src={libro.imagen}
              alt={libro.titulo}
              className="libro-imagen"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://via.placeholder.com/150?text=Sin+Imagen";
              }}
            />
            <h3>{libro.titulo}</h3>
            <p className="precio">${generarPrecio()}</p>
            <button
              className="comprar-btn"
              onClick={() => alert("Libro añadido al carrito")}
            >
              Comprar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;