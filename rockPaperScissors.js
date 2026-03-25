let partida = [
  { P1: "R", P2: "S" },
  { P1: "S", P2: "R" },
  { P1: "P", P2: "S" },
];

function checkMatch(match) {
  let player1 = 0;
  let player2 = 0;

  for (let i = 0; i < match.length; i++) {
    if (match[i].P1 == "R" && match[i].P2 == "R") {
    } else if (match[i].P1 == "R" && match[i].P2 == "P") {
      player2++;
    } else if (match[i].P1 == "R" && match[i].P2 == "S") {
      player1++;
    } else if (match[i].P1 == "P" && match[i].P2 == "R") {
      player1++;
    } else if (match[i].P1 == "P" && match[i].P2 == "P") {
    } else if (match[i].P1 == "P" && match[i].P2 == "S") {
      player2++;
    } else if (match[i].P1 == "S" && match[i].P2 == "R") {
      player2++;
    } else if (match[i].P1 == "S" && match[i].P2 == "P") {
      player1++;
    } else if (match[i].P1 == "S" && match[i].P2 == "S") {
    }
  }

  if (player1>player2) {
    console.log("Player 1");
  }else if(player1<player2){
    console.log("Player 2");
  }else{
    console.log("Tie");
  }

}

checkMatch(partida);