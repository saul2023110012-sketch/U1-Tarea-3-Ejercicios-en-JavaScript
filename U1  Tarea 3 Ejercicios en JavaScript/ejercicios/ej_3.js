function bmi (peso, altura) {
    const valor = peso / (altura * altura);
    if (valor < 18.5) return "Bajo de peso";
    if (valor < 25) return "Normal";
    if (valor < 30) return "Sobrepeso";
    return "Obeso";

}

console.log(bmi (65, 1.8));
console.log(bmi(72, 1.6));
console.log(bmi(52, 1.75));
console.log(bmi(135, 1.7));