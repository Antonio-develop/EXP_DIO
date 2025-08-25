// Variáveis do herói
let nomeHeroi = "Ruki";
let xp = 7500; // quantidade de experiência

let nível = "";

if (xp <= 1000) {
  nivel = "Ferro";
} else if (xp <= 2000) {
  nivel = "Bronze" ;
} else if (xp <= 5000) {
  nivel = "Prata";
} else if (xp <= 8000) {
  nivel = "Ouro";
} else if (xp <= 9000) {
  nivel = "Platina";
} else if (xp <= 10000) {
  nivel = "Diamante";
} else if (xp <= 11000) {
  nivel = "Ascendente";
} else if (xp <= 12000) {
  nivel = "Imortal";
} else {
  nivel = "Radiante";
}
  
  // Exibir resultado
  console.log(`O Herói de nome ${nomeHeroi} está no nível de ${nivel}`);
