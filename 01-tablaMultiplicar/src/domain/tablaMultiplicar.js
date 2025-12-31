"use strict";

/*

Descripcion del problema:
Crear un algoritmo que imprima la tabla de multiplicar
de un número suministrado por el usuario

Restricciones:
- No se aceptan valores null ni undefined
- No se aceptan valores vacios (ausencia de dato)
- No se aceptan datos tipo array
- No se aceptan datos tipo objeto
- No se aceptan numeros decimales
- No se aceptan valores negativos
- No se aceptan valores booleanos (true, false)

*/

// Función principal del algoritmo
const tablaMultiplicar = (numero) => {
  let tabla = "";

  if (typeof numero === "number" && Number.isInteger(numero) && numero > 0) {
    for (let i = 1; i <= 10; i++) {
      tabla += `${numero} X ${i} = ${numero * i}\n`;
    }

    return tabla;
    
  } else {
    if (numero === null) throw "no se admiten valores nulos";

    if (numero === undefined) throw "no se admiten valores undefined";

    if (Array.isArray(numero)) throw "no se admiten arrays";

    if (typeof numero === "object") throw "no se admiten objetos";

    if (numero === true || numero === false)
      throw "no se admiten valores booleanos";

    if (numero === "") throw "debes ingresar un numero";

    if (typeof numero === "string") throw "no se admiten valores tipo texto";

    if (!Number.isInteger(numero)) throw "no se admiten numeros decimales";

    if (numero <= 0) throw "no se admiten numeros negativos ni cero";
  }
};

// Exporto la función principal
module.exports = { tablaMultiplicar };
