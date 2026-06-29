//Escribe un programa que pida al usuario que ingrese calificaciones una por una mediante prompt(). 
// Cada calificación debe convertirse a número y agregarse a un array. El bucle termina cuando el usuario ingresa un valor vacío (presiona "Cancelar" o deja el campo vacío). Al final, calcula y muestra:
//El promedio de las calificaciones
//La calificación más alta
//La calificación más baja

let calificaciones = [];
let ingreso;

while(true){
    ingreso = promt("ingrese una calificacion (cancelar o vacio para terminar:");

    if (ingreso === nul || ingreso ===""){
        break;
    }
    calificaciones.push(number(ingreso));
}
if(calificaciones.length > 0){
    let suma =0;
    let mayor = calificaciones[0];
   let  menor = calificaciones[0];

   for(let i=0; i< calificaciones.length; i++); 
    
   suma+= calificaciones[i];

   if (calificaciones[i]> mayor){
    mayor = calificaciones[i];
   }   
   if (calificaciones[i]< menor){
    menor = calificaciones[i];
   }

    let promedio = suma/
calificaciones.length;
console.log("promedio:", promedio);
console.log("calificacion mas alta:", mayor);
console.log("calificacion mas baja", menor);
}else {
    console.log("no se ingresaron calificaciones");
}
  
 
