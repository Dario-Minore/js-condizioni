// Traccia 09 · Come mi vesto?
// La consegna è nel README, alla voce "09 · Come mi vesto?".

/*
  STEPS
  1 - Faccio il primissimo controllo doveroso con il primo if per verificare se temperature è true, else: se non è un numero compare in console che bisogna inserire la temperatura ed un alert che avverte che la temperatura può avere un valore anche negativo.
  2 - Annido un secondo if nel primo: se la temperatura è inferiore a 15, domanda all'utente se sta piovendo;
  3 - Annido un terzo if nel secondo: se sta piovendo allora restituisce in console che bisogna indossare l'impermeabile, altrimenti la giacca;
  4 - Il secondo else: se la temperatura non è < 15, allora restituisce in console di andare leggero.
*/

// # Fase di preparazione


// # Fase di raccolta dati
const temperature = Number(prompt(`Che temperatura esterna c'è?`, `°C`));


// # Fase di elaborazione
if (temperature) {
  if (temperature < 15) {
    // # Fase di raccolta dati    
    const rain = prompt(`Sta piovendo?`, `si o no`);
    if (rain === 'si') {
      // # Fase di output
      console.log(`Metti l'impermeabile.`);
    }
    else {
      console.log(`Metti la giacca.`);
    }
  }
  else {
    console.log(`Vai leggero.`)
  }
}
else {
  console.log(`Scrivi la temperatura.`);
  alert(`Le temperature sotto zero valgono!`);
}

