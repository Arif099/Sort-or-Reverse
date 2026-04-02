// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const yearsArray = [1990, 1985, 2001, 1978, 2010];

yearsArray.sort((a, b) => a - b);

console.log('Sorted years ascending:', yearsArray);

yearsArray.sort((a, b) => b - a);

console.log('Sorted years descending:', yearsArray);
