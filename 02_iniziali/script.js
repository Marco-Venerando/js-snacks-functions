/* Scrivi una funzione che accetti un array di nomi e restituisca nuovo un array con le iniziali di ogni parola dell'array fornito */

const names = ["Anna", "Luca", "Marco", "Adele", "Giovanni", "Alessandra"];

// Dichiara la funzione qui.

function getIniziali(arrayNomi) {
  let iniziali = [];

  for (let i = 0; i < arrayNomi.length; i++) {
    iniziali.push(arrayNomi[i][0]);
  }

  return iniziali;
}

// Invoca la funzione qui e stampa il risultato in console

const risultato = getIniziali(names);

console.log(risultato);

//Risultato atteso: ["A", "L", "M", "A", "G", "A"]
