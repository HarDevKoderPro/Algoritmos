"use strict";

// Importación de la funcion principal
const { tablaMultiplicar } = require("../../src/domain/tablaMultiplicar");

// Dependencia para solicitar datos al usuario
const prompt = require("prompt-sync")();

let deseaContinuar;
do {
  try {
    const numero = prompt(
      "Ingresa un número para generar su tabla de multiplicar:  "
    );

    const numeroFinal =
      typeof numero === "string" && !isNaN(numero) && numero.trim() !== ""
        ? Number(numero.replace(/\s+/g, ""))
        : numero;

    console.log("\n" + tablaMultiplicar(numeroFinal));
  } catch (e) {
    console.error(`\nError: ${e}`);
  }

  do {
    deseaContinuar = prompt("Deseas continuar (s/n)?: ").toLowerCase();
    if (deseaContinuar !== "s" && deseaContinuar !== "n")
      console.log("Opción no valida, digita 's' o 'n' ");
  } while (deseaContinuar !== "s" && deseaContinuar !== "n");
} while (deseaContinuar === "s");
console.log("Hasta pronto");
