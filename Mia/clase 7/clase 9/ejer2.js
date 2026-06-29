function calcularMonto(monto){
    if(monto < 100){
        return monto - monto;
    }
    else if(monto >=100 && monto <= 500){
        return monto - monto * 0.1;
    }
    else if (monto > 500 && monto >= 1000){
        return monto- monto * 0.2;
    }
    else{
        return monto - monto * 0.3;
    }
}

let monto = parseInt(prompt("ingrese un monto"));
let total = calcularMonto(monto); //Calcula si hay descuentp 
alert("el total es"+ total);