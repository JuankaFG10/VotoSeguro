document.addEventListener("DOMContentLoaded", function () {
  const inputs = document.querySelectorAll("input[type='number']");
  const boton = document.getElementById("validarBtn");
  const resultado = document.getElementById("resultado");

  boton.addEventListener("click", function () {
    const valores = Array.from(inputs).map(input => input.value.trim());

    if (valores.includes("")) {
      resultado.textContent = "⚠️ Todos los campos deben estar llenos.";
      return;
    }

    const numeros = valores.map(Number);
    const conjunto = new Set(numeros);
    if (conjunto.size < numeros.length) {
      resultado.textContent = "🚫 Los números no deben repetirse.";
      return;
    }

    const mayor = Math.max(...numeros);
    resultado.textContent = `✅ El número mayor ingresado es: ${mayor}`;
  });
});
