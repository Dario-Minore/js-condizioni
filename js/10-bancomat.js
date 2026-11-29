// Traccia 10 · Il bancomat
// La consegna è nel README, alla voce "10 · Il bancomat".

/*
  STEPS
  1 - Raccolgo i dati con la variabile balance e la costante taking, rispettivamente: il saldo e il prelievo;
  2 - Ho creato il primo if per fare il primo controllo: se il saldo è > 0 e anche il prelievo di denaro allora esegui questo secondo if annidato, altrimenti restituisci in alert che l'importo inserito non è valido;
  3 - L'if annidato fa questo secondo controllo: se il saldo è >= 0 e il prelievo è necessariamente inferiore o uguale al saldo, restituisci in alert che il prelievo è stato effettuato e il saldo residuo, altrimenti restituisci in alert che il saldo è insufficiente.
  4 -
*/

// # Fase di preparazione


// # Fase di raccolta dati
let balance = Number(prompt(`Qual è il tuo saldo del conto?`, `€`));
const taking = Number(prompt(`Quanto vuoi prelevare dal conto?`, `€`));

// # Fase di elaborazione
if (balance > 0 && taking > 0) {
  if (balance >= 0 && taking <= balance) {
// # Fase di output
    alert(`Prelievo effettuato. Il nuovo saldo ammonta a ${balance = balance - taking}€.`);
  }
  else {
    alert(`Saldo insufficiente.`);
  }
}
else {
  alert(`Importo non valido.`);
}


