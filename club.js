let nombre = "";
let edad = 0;

console.log("Nombre?");
nombre = prompt();
console.log("Edad?");
edad = prompt();

if (nombre == "Admin") {
  console.log("Entras crack");
}else if(nombre == ""){
    alert("Nombre mal tonto");
} else if (edad >= 18) {
  console.log("Entras crack");
} else if (edad < 18) {
  console.log("Te faltan " + (18 - edad) + " años para entrar");
}
