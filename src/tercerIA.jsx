import React from 'react';
import { bancos } from './assets/bancos';

// Este componente itera sobre el arreglo `bancos` y devuelve una lista
// de texto con los campos id, name y country. Se puede importar en main.jsx.

const TercerPR = () => {
  return (
    <div>
      <h2>Listado de Bancos</h2>
      <ul>
        {bancos.map((banco) => (
          <li key={banco.id}>
            {`ID: ${banco.id}, Nombre: ${banco.name}, País: ${banco.country}`}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TercerPR;
