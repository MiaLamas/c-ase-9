const nombres =[];
let nombre;
while(true){
    nombre = prompt("ingrese nombre");
    if(nombre != "salir"){
        nombres.push(nombre);
    }
    else{
        break;
    }
}nombres.sort();
alert("Los nombres son: " + nombres.join(",  "));