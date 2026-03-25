function drawFigure(size, figureType) {
  let figura = "";
  let estrellasDone = 0;
  if (figureType == "Cuadrado") {
    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) {
        figura = figura + "*";
      }
      figura = figura + "\n";
    }
  } else if (figureType == "Triangulo") {
    for (let i = 0; i < size; i++) {
      estrellasDone = 0;
      for (let j = 0; j < size; j++) {
        if (estrellasDone <= i) {
          figura = figura + "*";
          estrellasDone++;
        }
      }
      figura = figura + "\n";
    }
  }

  console.log(figura);
}

drawFigure(5, "Triangulo");
