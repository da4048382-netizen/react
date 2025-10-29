import React from 'react';

const ImportanciaLectura = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">La Importancia de la Lectura</h1>
      
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <div className="prose lg:prose-xl">
          <p className="mb-4">
            La lectura es una de las actividades más enriquecedoras que podemos realizar. A través de los libros, podemos viajar a mundos desconocidos, conocer diferentes perspectivas y expandir nuestro conocimiento de formas inimaginables.
          </p>
          
          <h2 className="text-2xl font-semibold mt-6 mb-4">Beneficios de la lectura</h2>
          
          <ul className="list-disc pl-6 mb-6">
            <li className="mb-2">
              <span className="font-semibold">Estimula la mente:</span> La lectura mantiene tu mente activa y comprometida, ayudando a prevenir enfermedades cognitivas.
            </li>
            <li className="mb-2">
              <span className="font-semibold">Reduce el estrés:</span> Sumergirse en un buen libro puede reducir los niveles de estrés y proporcionar una escapada saludable de las preocupaciones diarias.
            </li>
            <li className="mb-2">
              <span className="font-semibold">Aumenta el conocimiento:</span> Cada libro que lees te aporta nueva información y expande tu comprensión del mundo.
            </li>
            <li className="mb-2">
              <span className="font-semibold">Mejora el vocabulario:</span> Estar expuesto regularmente a la palabra escrita mejora tu vocabulario y habilidades de comunicación.
            </li>
            <li className="mb-2">
              <span className="font-semibold">Desarrolla la empatía:</span> La literatura nos permite experimentar vidas y perspectivas diferentes, fomentando la comprensión y la empatía.
            </li>
          </ul>
          
          <h2 className="text-2xl font-semibold mt-6 mb-4">La lectura en la era digital</h2>
          
          <p className="mb-4">
            En la era de la información digital, la lectura sigue siendo fundamental. Aunque los formatos han evolucionado, el acto de leer continúa siendo una herramienta esencial para el desarrollo personal y profesional.
          </p>
          
          <p className="mb-4">
            Los libros electrónicos, audiolibros y plataformas digitales han hecho que la lectura sea más accesible que nunca, permitiendo que las personas disfruten de la literatura en cualquier momento y lugar.
          </p>
          
          <h2 className="text-2xl font-semibold mt-6 mb-4">Fomentando el hábito de la lectura</h2>
          
          <p className="mb-4">
            Cultivar el hábito de la lectura desde temprana edad es uno de los regalos más valiosos que podemos ofrecer a las generaciones futuras. Algunas formas de fomentar este hábito incluyen:
          </p>
          
          <ul className="list-disc pl-6 mb-6">
            <li className="mb-2">Leer en voz alta a los niños desde una edad temprana</li>
            <li className="mb-2">Visitar bibliotecas y librerías regularmente</li>
            <li className="mb-2">Crear espacios cómodos dedicados a la lectura</li>
            <li className="mb-2">Establecer tiempo diario para leer</li>
            <li className="mb-2">Compartir y discutir libros con amigos y familiares</li>
          </ul>
          
          <p className="mt-6 italic text-center">
            "Un lector vive mil vidas antes de morir. Aquel que nunca lee vive solo una." - George R.R. Martin
          </p>
        </div>
      </div>
    </div>
  );
};

export default ImportanciaLectura;