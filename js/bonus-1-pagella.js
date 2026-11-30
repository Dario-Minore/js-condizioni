// Bonus 1 · La pagella
// La consegna è nel README, alla voce "Bonus 1 · La pagella".

/*
  STEPS
  1 -Primo controllo col primo if: se la costante vote è un numero quindi true, e anche >= 1 ed anche <= 10, esegui l'if annidato con i tre else if, altrimenti, se le tre condizioni iniziali non si verificano restituisci in alert che il valore vote non è valido!;
  2 - If annidato: controlla se il voto è < 6 allora restituisci in alert "Insufficiente!";
  3 - Primo else if: altrimenti, controlla se il voto è >= 6 e <= 7 allora restituisci in alert "Sufficiente.";
  4 - Secondo else if: altrimenti, se il voto è >= 8 e <= 9 restituisci in alert "Buono.";
  5 - Else finale: altrimenti restituisci in alert "Ottimo!".
*/

// # Fase di preparazione


// # Fase di raccolta dati
const vote = Number(prompt(`Voto dello studente:`, `da 1 a 10`));

// # Fase di elaborazione
if (vote && vote >= 1 && vote <= 10) {
  if (vote < 6) {
    // # Fase di output
    alert(`Insufficiente!`);
  }
  // # Fase di elaborazione
  else if (vote >= 6 && vote <= 7) {
    // # Fase di output
    alert(`Sufficiente.`);
  }
  // # Fase di elaborazione
  else if (vote >= 8 && vote <= 9) {
    // # Fase di output
    alert(`Buono.`);
  }
  else {
    alert(`Ottimo!`);
  }
}
else {
  alert(`Il voto non è valido!`);
}


