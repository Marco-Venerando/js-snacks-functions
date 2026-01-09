/* Scrivi una funzione che accetti un'array di stringhe e una lettera e restituisca un array contenente solo le parole che iniziano con quella lettera */

const names = ["Anna", "Luca", "Marco", "Adele", "Laura", "Alessandra"];

// Dichiara la funzione qui.

function filtraPerLettera(arrayParole, lettera) {
  let risultato = [];

  for (let i = 0; i < arrayParole.length; i++) {
    if (arrayParole[i][0].toLowerCase() === lettera.toLowerCase()) {
      risultato.push(arrayParole[i]);
    }
  }

  return risultato;
}

// Invoca la funzione qui e stampa il risultato in console

const paroleConA = filtraPerLettera(names, "A");

console.log(paroleConA);

//Risultato atteso se si passa la lettera A: ["Anna", "Adele", "Alessandra"]
