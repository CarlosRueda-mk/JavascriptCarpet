alert("Bienvenido a mi calculadora de operaciones basicas");

let historial = [];

function calculadora() {
  let a = Number(prompt("ingrese el primer numero"));
  let operacion = prompt("ingrese la operacio que desea hacer (+ , - , * , /)");
  let b = Number(prompt("Ingrese el segundo numero"));

  let resultado;

  if (operacion === "+") {
    resultado = a + b;
  } else if (operacion === "-") {
    resultado = a - b;
  } else if (operacion === "*") {
    resultado = a * b;
  } else if (operacion === "/") {
    resultado = a / b;
  } else {
    alert("operacion no validad");
    return;
  }

  historial.push(`${a} ${operacion} ${b} = ${resultado}`);
  console.log(`Resultado: ${resultado}`);
  console.log(`Operacion realizada:`);
  console.log(historial);
}

// ejecuta calculadora
function ejecutarOperaciones() {
  let cantidadDeOperaciones = Number(
    prompt("¿cuantas operaciones quieres realizar?")
  );
  for (let i = 0; i < cantidadDeOperaciones; i++) {
    calculadora();
  }
  console.log(historial);
}

ejecutarOperaciones();
