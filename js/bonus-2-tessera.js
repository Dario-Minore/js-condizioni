// Bonus 2 · La tessera fedeltà
// La consegna è nel README, alla voce "Bonus 2 · La tessera fedeltà".

/*
  STEPS
  1 - Raccolgo la variabile prezzo e la costante carta fedeltà (si o no);
  2 - If: se il prezzo è > 0 e il valore di loyaltyCard è 'si' calcolo lo sconto del 20% sul prezzo e lo sottraggo, successivamente restituisco in alert il prezzo formato stringa con massimo due decimali tramite la proprietà .toFixed(2);
  3 - Else: altrimenti, in tutti gli altri casi, restituisco il prezzo in alert senza applicare lo sconto con la stessa proprietà .toFixed(2).
*/

// # Fase di preparazione


// # Fase di raccolta dati
let price = Number(prompt(`Qual è il prezzo del prodotto?`, `€`));
const loyaltyCard = prompt(`Ha la tessera fedeltà?`, `si o no`);

// # Fase di elaborazione
if(price > 0 && loyaltyCard === 'si')
{
price = price - (price * 10 / 100);
// # Fase di output
alert("Prezzo da pagare: " + price.toFixed(2) + "€");
}
else
{
  alert(`Prezzo da pagare: ${price.toFixed(2)}€`);
}


