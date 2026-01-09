/* Scrivi una funzione che accetti una stringa contenente un nome e restituisca un saluto seguito dal nome fornito (es. "Ciao [nome]") */

const userName = "Mario";

// Dichiara la funzione qui.

function saluta(nome) {
  return "Ciao " + nome;
}

const messaggio = saluta(userName);

// Invoca la funzione qui e stampa il risultato in console

const risultato = saluta(userName);

console.log(messaggio);

//Risultato atteso se si passa 'Mario': // ciao Mario
