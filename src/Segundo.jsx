import React from 'react'

const Segundo = () => {
    const saludo = "Hola mundo";
    function saludar() {
        return "Saludo desde la función";
    }
    return (
        <div>
        <div>{saludo}</div>
        <div>
            {saludar()}
        </div>
        </div>
    )
}

export default Segundo