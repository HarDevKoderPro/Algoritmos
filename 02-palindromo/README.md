# PALINDROMO

- **Autor:** Harold David Valdés (SharkCoder)  
- **Fecha:** 30 de Diciembre de 2025

## Enunciado del Problema
Crear un algoritmo que determine si una palabra ingresada es o no es un palindromo (se lee igual al derecho y alrevés).  
### Ejemplos:
  - ana
  - otto

## Restricciones de entrada
- Evitar Valores `null` o `undefined`.
- Evitar Arreglos (`Array`) u objetos.
- Evitar números.
- Evitar Cadenas de texto enmascaradas como numéros ('5').
- Valores vacíos (cadena vacía, espacios, etc.).
- No se puede ingreasr mas que una palabra, o una de gran longitud sin espacios

## Casos de error

Ejemplos de comportamiento ante entradas inválidas:

- nombreFuncion(null) → "no se admiten valores null"
- nombreFuncion(undefined) → "no se admiten valores undefined"
- nombreFuncion(['h', 'o', 'l', 'a']) → "no se admiten arrays"
- nombreFuncion({'nombre': 'ana'}) → "no se admiten objetos"
- nombreFuncion('') → "debes ingresar una palabra"
- nombreFuncion('Hola Mundo') → "solo se admite una palabra a la vez"


## Casos válidos

Ejemplos de comportamiento esperado ante entradas correctas:

- nombreFuncion('hola) → "la palabra ingresada no es un palindromo"
- nombreFuncion('OSO) → "la palabra ingresada es un palindromo"
- nombreFuncion('PEDRO') → "la palabra ingresada no es un palindromo"
- nombreFuncion('Otto') → "la palabra ingresada es un palindromo"
- nombreFuncion('casa') → "la palabra ingresada no es un palindromo"
- nombreFuncion('Radar') → "la palabra ingresada es un palindromo"

## Pruebas manuales

Para pruebas rápidas en entorno de consola:

- Solicitar datos al usuario mediante `prompt()`.
- Permitir ejecutar el algoritmo repetidamente hasta que el usuario decida salir.
- Probar:
  - Entradas válidas típicas.
  - Casos borde.
  - Entradas inválidas para verificar mensajes de error.

## Empaquetado

- Generar un archivo ejecutable (.exe) distribuible.
- Presentar el archivo.exe como M.V.P para revisión