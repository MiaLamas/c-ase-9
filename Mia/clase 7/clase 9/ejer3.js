function calculoNota(nota){
    if(nota >= 90 && nota <= 100){
        return "A";
    }
    else if (nota >=80 && nota <90){
        return "B";
    }
}

let nota = parseInt(prompt ("ingrese nota"));
let letra = calculonora(nota);
alert("La calificacion es " + letra);