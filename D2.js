/* ESERCIZIO 1
 Scrivi un algoritmo per trovare il più grande tra due numeri interi.
*/

/*let primoNumero = parseInt(window.prompt());
let secondoNumero = parseInt(window.prompt());
numeroMaggiore =
  primoNumero > secondoNumero
    ? console.log("Numero superiore:", primoNumero)
    : console.log("Numero superiore:", secondoNumero);*/

/* ESERCIZIO 2
  Scrivi un algoritmo che mostri "not equal" in console se un numero intero fornito è diverso da 5.
*/

/*let numeroProposto = window.prompt();
let comparazione = numeroProposto != 5 ? "not equal" : "Equal";
console.log(comparazione);*/

/* ESERCIZIO 3
  Scrivi un algoritmo che mostri "divisibile per 5" in console se un numero fornito è perfettamente divisibile per 5 (suggerimento: usa l'operatore modulo)
*/

/*let verificaDivisione = parseInt(numeroProposto) % 5 ? "divisibile per 5" : "non divisibile per 5";
console.log(verificaDivisione);*/

/* ESERCIZIO 4
  Scrivi un algoritmo per verificare che, dati due numeri interi, il valore di uno di essi sia 8 oppure se la loro addizione/sottrazione sia uguale a 8.
*/

/*let primoNumeroIntero = parseInt(window.prompt());
let secondoNumeroIntero = parseInt(window.prompt());

if (primoNumeroIntero === 8 || secondoNumeroIntero === 8) {
  console.log("il valore di uno di essi e 8");
} else if (primoNumeroIntero + secondoNumeroIntero === 8 || primoNumeroIntero - secondoNumeroIntero === 8) {
  console.log("la loro addizione/sottrazione sia uguale a 8");
} else {
  console.log("nessuna casistica");
}*/

/* ESERCIZIO 5
  Stai lavorando su un sito di e-commerce. Stai salvando il saldo totale del carrello dell'utente in una variabile "totalShoppingCart".
  C'è una promozione in corso: se il totale del carrello supera 50, l'utente ha diritto alla spedizione gratuita (altrimenti la spedizione ha un costo fisso pari a 10).
  Crea un algoritmo che determini l'ammontare totale che deve essere addebitato all'utente per il checkout.
*/

/*let totalShoppingCart = parseInt(window.prompt());
let totalAmount;
totalShoppingCart > 50
  ? console.log("la spedizione senza costi in quanto ammontare pari a", (totalAmount = 50))
  : console.log("la spedizione ha costi in quanto ammontare pari a", (totalAmount = totalShoppingCart + 10));*/

/* ESERCIZIO 6
  Stai lavorando su un sito di e-commerce. Oggi è il Black Friday e viene applicato il 20% su ogni prodotto.
  Modifica la risposta precedente includendo questa nuova promozione nell'algoritmo, determinando come prima se le spedizioni sono gratuite oppure no e e calcolando il totale.
*/

/*let totalShoppingCart = (parseInt(window.prompt())*0.8);
console.log(totalShoppingCart);
let totalAmount;
totalShoppingCart > 50
  ? console.log("la spedizione senza costi in quanto ammontare pari a", (totalAmount = 50))
  : console.log("la spedizione ha costi in quanto ammontare pari a", (totalAmount = totalShoppingCart + 10));*/

/* ESERCIZIO 7
  Crea tre variabili, e assegna un valore numerico a ciascuna di esse.
  Utilizzando un blocco condizionale, crea un algoritmo per ordinarle secondo il loro valore, dal più alto al più basso.
  Alla fine mostra il risultato in console.
*/

/*x = parseInt(window.prompt());
y = parseInt(window.prompt());
z = parseInt(window.prompt());

let store = [];

store.push(x);
if (y > x) {
  store.push(y);
} else {
  store.unshift(y);
}
if (z > x && z< y) {
  store.splice(1, 0, z);
}
if (z < x && z < y) {
  store.unshift(z);
}
if (z > x && z > y) {
  store.push(z);
}
console.log(store);*/

/* ESERCIZIO 8
  Crea un algoritmo per verificare che un valore fornito sia un numero oppure no (suggerimento: cerca su un motore di ricerca "typeof").
*/

/*let valoreFornito = parseInt(window.prompt("es 8"));
console.log(valoreFornito);
if (valoreFornito === valoreFornito) {
  console.log("È un numero");
} else {
  console.log("No un numero");
}*/
/* ESERCIZIO 9
  Crea un algoritmo per controllare se un numero fornito sia pari o dispari (suggerimento: cerca l'operatore modulo su un motore di ricerca)
  
*/

/*let numeroDivisibile = window.prompt();
if (numeroDivisibile % 2 === 0) {
  console.log('numero pari');
} else {
  console.log('numero dispari');
}
*/

/* ESERCIZIO 10
  Modifica la logica del seguente algoritmo in modo che mostri in console il messaggio corretto in ogni circostanza.*/

/*let val = 4;
if (val < 10) {
  console.log("Meno di 10");
  if (val < 5) {
    console.log("Meno di 5");
  }
} else {
  console.log("Uguale a 10 o maggiore");
}/*

/* SCRIVI QUI LA TUA RISPOSTA */

/* ESERCIZIO 11
  Fornito il seguente oggetto, scrivi del codice per aggiungere una proprietà "city", il cui valore sarà "Toronto".
*/

/*const me = {
  name: "John",
  lastName: "Doe",
  skills: ["javascript", "html", "css"],
};

me.city = "Toronto";
console.table(me);*/

/* ESERCIZIO 12
  Lavorando sempre sull'oggetto precedentemente fornito, scrivi del codice per rimuovere la proprietà "lastName".
  
*/
/*me = {
  name: "John",
  lastName: "Doe",
  skills: ["javascript", "html", "css"],
};
delete me.lastName;
console.table(me);  */

/* ESERCIZIO 13
  Lavorando sempre sull'oggetto precedentemente fornito, scrivi del codice per rimuovere l'ultimo elemento della proprietà "skills".
*/

/*
me = {
  name: "John",
  lastName: "Doe",
  skills: ["javascript", "html", "css"],
};

delete me.skills[2];
console.table(me);
*/

/* ESERCIZIO 14
  Scrivi del codice per creare un array inizialmente vuoto. Riempilo successivamente con i numeri da 1 a 10.

*/

/*numeri = [];
numeri.push(1);
numeri.push(2);
numeri.push(3);
numeri.push(4);
numeri.push(5);
numeri.push(6);
numeri.push(7);
numeri.push(8);
numeri.push(9);
numeri.push(10); */

/* ESERCIZIO 15
  Scrivi del codice per sostituire l'ultimo elemento dell'array, ovvero il valore 10, con il valore 100.
*/

/* numeri = [];
numeri.push(1);
numeri.push(2);
numeri.push(3);
numeri.push(4);
numeri.push(5);
numeri.push(6);
numeri.push(7);
numeri.push(8);
numeri.push(9);
numeri.push(10);
numeri.splice(9,1,100);
console.log(numeri);  */
