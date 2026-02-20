import React from 'react'
import {bancos} from './assets/bancos.js';

const terceryo = () => {
  return (
    <div>
        <h1>Lista de Bancos</h1>
        <ul>
            {bancos.map((a) =>(
                <li key={a.id}>
                    {a.id} - {a.name} - {a.country}
                </li>
            ))}
        </ul>
    </div>
  )
}

export default terceryo