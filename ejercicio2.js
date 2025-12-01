const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let suma = 0;

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        suma += i;
    }
}

console.log(`La suma de los números pares del 1 al 20 es: ${suma}`);

rl.close();
