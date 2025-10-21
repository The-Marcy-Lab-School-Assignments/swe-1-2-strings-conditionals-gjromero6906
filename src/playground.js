const {
  measureRain,
  happyBirthdayPet,
  funTypes,
  rounder,
  formatName,
  extractDomain,
  startsWithVowel,
  rotate,
} = require('./from-scratch');

// Test your functions here!
console.log(measureRain(0))
console.log(measureRain(1))
console.log(measureRain(2))
console.log(measureRain(4))
console.log(measureRain(6))
// `'snake'`, any age - `'Hiss hiss!'`
console.log(happyBirthdayPet('snake',3))
// - `'cat'`, less than 5 - `'Mew mew!'`
console.log(happyBirthdayPet('cat',1));
// - `'cat'`, 5 or more - `'Meow meow!'`
console.log(happyBirthdayPet('cat',5));
// - `'dog'`, less than 5 - `'Arf arf!'`
console.log(happyBirthdayPet('dog',1));
// - `'dog'`, 5 to less than 10 - `'Woof woof!'`
console.log(happyBirthdayPet('dog',6));
// - `'dog'`, 10 or more - `'Boof!'`
console.log(happyBirthdayPet('dog',10));
// - If none of these conditions are met, just return a message of `'Happy birthday!'`
console.log(happyBirthdayPet('rat',1));