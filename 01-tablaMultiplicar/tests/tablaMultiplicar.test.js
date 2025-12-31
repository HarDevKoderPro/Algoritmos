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

// Importación de la funcion principal
const { tablaMultiplicar } = require("../src/domain/tablaMultiplicar");

// TEST 1: Comprobar existencia de la función principal
test("La función principal está definida", () => {
  expect(tablaMultiplicar).toBeDefined();
});

// TEST 2: Caso de Error
test("Evitar valores nulos", () => {
  expect(() => tablaMultiplicar(null)).toThrow("no se admiten valores nulos");
});

// TEST 3: Caso de Error
test("Evitar valores undefined", () => {
  expect(() => tablaMultiplicar(undefined)).toThrow(
    "no se admiten valores undefined"
  );
});

// TEST 4: Caso de Error
test("Evitar arrays", () => {
  expect(() => tablaMultiplicar([1, 2, 3])).toThrow("no se admiten arrays");
});

// TEST 5: Caso de Error
test("Evitar objetos", () => {
  expect(() => tablaMultiplicar({ edad: 40 })).toThrow("no se admiten objetos");
});

// TEST 6: Caso de Error
test("Evitar valores booleanos", () => {
  expect(() => tablaMultiplicar(true)).toThrow(
    "no se admiten valores booleanos"
  );
});

// TEST 7: Caso de Error
test("Evitar valores vacios", () => {
  expect(() => tablaMultiplicar("")).toThrow("debes ingresar un numero");
});

// TEST 8: Caso de Error
test("Evitar strings", () => {
  expect(() => tablaMultiplicar("a")).toThrow("no se admiten valores tipo texto");
});

// TEST 9: Caso de Error
test("Evitar numeros decimales", () => {
  expect(() => tablaMultiplicar(3.6)).toThrow(
    "no se admiten numeros decimales"
  );
});

// TEST 10: Caso de Error
test("Evitar numeros negativos", () => {
  expect(() => tablaMultiplicar(-5)).toThrow("no se admiten numeros negativos ni cero");
});

// TEST 11: Caso de Error
test("Evitar el numero 0", () => {
  expect(() => tablaMultiplicar(0)).toThrow(
    "no se admiten numeros negativos ni cero"
  );
});

// TEST 12: Caso Válido
test("Mostrar tabla del 3", () => {
  expect(tablaMultiplicar(3)).toEqual(
`3 X 1 = 3
3 X 2 = 6
3 X 3 = 9
3 X 4 = 12
3 X 5 = 15
3 X 6 = 18
3 X 7 = 21
3 X 8 = 24
3 X 9 = 27
3 X 10 = 30
`
  );
});

// TEST 13: Caso Válido
test("Mostrar tabla del 5", () => {
  expect(tablaMultiplicar(5)).toEqual(
`5 X 1 = 5
5 X 2 = 10
5 X 3 = 15
5 X 4 = 20
5 X 5 = 25
5 X 6 = 30
5 X 7 = 35
5 X 8 = 40
5 X 9 = 45
5 X 10 = 50
`
  );
});

// TEST 14: Caso Válido
test("Mostrar tabla del 8", () => {
  expect(tablaMultiplicar(8)).toEqual(
`8 X 1 = 8
8 X 2 = 16
8 X 3 = 24
8 X 4 = 32
8 X 5 = 40
8 X 6 = 48
8 X 7 = 56
8 X 8 = 64
8 X 9 = 72
8 X 10 = 80
`
  );
});

// TEST 15: Caso Válido
test("Mostrar tabla del 12", () => {
  expect(tablaMultiplicar(12)).toEqual(
`12 X 1 = 12
12 X 2 = 24
12 X 3 = 36
12 X 4 = 48
12 X 5 = 60
12 X 6 = 72
12 X 7 = 84
12 X 8 = 96
12 X 9 = 108
12 X 10 = 120
`
  );
});
