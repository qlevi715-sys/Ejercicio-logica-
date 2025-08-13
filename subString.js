const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ejecutar() {
    // Ejercicio 1
  rl.question("1. Ingresa tu nombre completo: ", (nombre) => {
    const nombreLimpio = nombre.trim();
    const sinEspacios = nombreLimpio.replace(/\s/g, '');
    console.log(`Tu nombre sin espacios al inicio o final: "${nombreLimpio}"`);
    console.log(`Número de caracteres sin contar espacios: ${sinEspacios.length}`);

    // Ejercicio 2
    rl.question("\n2. Ingresa tu correo electrónico: ", (correo) => {
      const correoMin = correo.toLowerCase();
      const esGmail = correoMin.endsWith('@gmail.com');
      console.log(`Correo normalizado: ${correoMin}`);
      console.log(`¿Es un correo de dominio @gmail.com? ${esGmail ? 'Sí' : 'No'}`);

    // Ejercicio 3
      rl.question("\n3. Ingresa el código generado automáticamente: ", (codigo) => {
        const ultimos4 = codigo.slice(-4);
        console.log(`Últimos 4 caracteres del código: ${ultimos4}`);

    // Ejercicio 4
        rl.question("\n4. Ingresa tu mensaje para buscar la palabra 'error': ", (mensaje) => {
          const posicion = mensaje.toLowerCase().indexOf('error');
          if (posicion !== -1) {
            console.log(`La palabra 'error' aparece en la posición: ${posicion}`);
          } else {
            console.log("La palabra 'error' no se encuentra en el mensaje.");
          }

          rl.close();
        });
      });
    });
  });
}

ejecutar();


