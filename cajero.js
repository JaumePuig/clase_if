let saldo = 1000;
console.log("¿Cuánto dinero deseas retirar?");
let peticion = prompt();

if (peticion > saldo) {
    console.log("Fondos insuficientes. Tu saldo es de 1000€");
}else if(peticion <= 0){
    console.log("Cantidad no valida");
}else{
    saldo = saldo-peticion;
    console.log("Retiro exitoso. Te quedan " + saldo + "€");
}