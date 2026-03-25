let monedas = {
  5: 0,
  10: 1,
  50: 10,
  100: 1,
  200: 1,
};
let producto = 2;

let productos =
  [{ nombre: "Ganchitos", precio: 150, codigo: 1 },
  { nombre: "Cacaolat", precio: 250, codigo: 2 },
  { nombre: "Lays campesinas", precio: 300, codigo: 3 },
  { nombre: "Kinder bueno", precio: 200, codigo: 4 }];

function calcDinero(dineros, elegido) {
  let dineroTotal = 0;
  dineroTotal += dineros[5] * 5;
  dineroTotal += dineros[10] * 10;
  dineroTotal += dineros[50] * 50;
  dineroTotal += dineros[100] * 100;
  dineroTotal += dineros[200] * 200;

  productos.forEach((element) => {
    if (element.codigo == elegido) {
      if (element.precio > dineroTotal) {
        console.log("Dinero insuficiente para " + element.nombre);
      } else {
        dineroTotal -= element.precio;
        let change = [0,0,0,0,0];
        while(dineroTotal-200 > 200){
            dineroTotal-=200;
            change[4]+=1;
        }
        while(dineroTotal-100 > 100){
            dineroTotal-=100;
            change[3]+=1;
        }
        while(dineroTotal-50 > 50){
            dineroTotal-=50;
            change[2]+=1;
        }
        while(dineroTotal-10 > 10){
            dineroTotal-=10;
            change[1]+=1;
        }
        while(dineroTotal-5 > 5){
            dineroTotal-=5;
            change[0]+=1;
        }
        console.log("Elegido: " + element.nombre);
        console.log("Cambio: " + change);
      }
    }
  });
}

calcDinero(monedas, producto);