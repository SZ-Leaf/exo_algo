// Exo 1

function aplatir(tab) {
   let result = [];

   for (let i = 0; i < tab.length; i++) {
      if (tab[i] instanceof Array) {
         result = result.concat(aplatir(tab[i]));
      } else {
         result.push(tab[i]);
      }
   }
   return result;
};

let tab = [1, 2, [3, 4], [5, [6, 7, [8, [9, [10]]]]], 11];
console.log(aplatir(tab));

// Exo 2

const states = {ROUGE: 'VERT', VERT: 'ORANGE', ORANGE: 'ROUGE'};

function prochainEtat(etat) {
   return states[etat];
}

const messages = {
   ROUGE: "[ROUGE] - Passage interdit",
   VERT: "[VERT] - Vous pouvez passer",
   ORANGE: "[ORANGE] - Préparez-vous à vous arrêter"
};

function peutPasser(etat) {
   return messages[etat];
}

// 6 transitions
let currentState = "ROUGE";
for (let i = 0; i < 6; i++) {
   console.log(peutPasser(currentState));
   currentState = prochainEtat(currentState);
}


// Exo 3

const ab = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];

function rechercheIterative(tab, element) {
   let start = 0;
   let end = tab.length - 1;
   let steps = 0;

   while (start <= end) {
      steps++;

      let middle = Math.floor((start + end) / 2);

      if (tab[middle] === element) {
         console.log("Etapes :", steps);
         return middle;
      }

      if (tab[middle] < element) {
         start = middle + 1;
      } else {
         end = middle - 1;
      }
   }

   console.log("Etapes :", steps);
   return -1;
}

function rechercheRecursive(tab, target, start = 0, end = tab.length - 1, steps = 1) {
   if (start > end) {
      console.log("Etapes :", steps - 1);
      return -1;
   }

   let middle = Math.floor((start + end) / 2);

   if (tab[middle] === target) {
      console.log("Etapes :", steps);
      return middle;
   }

   if (tab[middle] < target) {
      return rechercheRecursive(tab, target, middle + 1, end, steps + 1);
   } else {
      return rechercheRecursive(tab, target, start, middle - 1, steps + 1);
   }
}


// Exo 4

