const measureRain = (inches) => {
  if(inches === 0){
    return "drought";
  } else if (inches<2) {
    return "dry";
  } else if(inches<4) {
    return "average";
  } else if(inches<6) {
    return"rainy";
  } else {
    return"flood";
  }
};

const happyBirthdayPet = (breed,age) => {
  if(breed ==='snake'){
    return 'Hiss hiss!';
  } else if (breed ==='cat'){
      if (age < 5){
        return 'Mew mew!';
      }
    return'Meow meow!'
  } else if (breed === 'dog'){  
      if (age < 5){
        return 'Arf arf!';
      }else if (age < 10){
        return 'Woof woof!';
      }else{
        return 'Boof!';
      }
  } else{
    return 'Happy birthday!';
  }
};

const funTypes = (jsType) => {
  let type = typeof jsType;
  if(Number.isNaN(jsType)){
    return `Well, now you're just showing off.`;
  }else if (type ==='string'){
    return `That's just some text.`;
  }else if (type === 'number'){
    return `That's a good number.`;
  }else if (type === 'boolean'){
    return `To bool, or not to bool?`;
  }else if (type ==='undefined'){
    return `Nothing, but I didn't set that.`;
  }else if(jsType === null){
      return `Nothing, and I did set that.`;
  }else if(Array.isArray(jsType)){
    return `I order you to be indexed.`;
  }else {
      return `Anybody got the key?`;
    }
};

const rounder = (float,roundingSetting) => {
  if(roundingSetting === 'up'){
    return Math.ceil(float);
  }else if (roundingSetting === 'down'){
    return Math.floor(float);
  }else if(roundingSetting === 'honest'){
    return Math.round(float);
  }
};

const formatName = (first,last) => {
  let firstName= first.toLowerCase();
  let lastName =last.toLowerCase();
  let fullName ='';
  fullName += firstName[0].toUpperCase();
  for (let i =1;i<firstName.length;i++){
    fullName+=firstName[i];
  }
  fullName+=` ${lastName[0].toUpperCase()}`
  for (let i =1;i<lastName.length;i++){
    fullName+=lastName[i];
  }
  return fullName;
};

const extractDomain = (email) => {
  let indexOfAt = email.indexOf('@')+1;
  let domain = '';
  for(let i = indexOfAt;i<email.length;i++){
    domain+=email[i];
  }
  return domain;
};

const startsWithVowel = (str) => {
  let vowels ='aeiou';
  let firstLetter =str[0].toLowerCase();
  return vowels.includes(firstLetter);
};

const rotate = (str,num) => {
  const lengthOfStr = str.length;
  return str.slice(lengthOfStr-num)+str.slice(0,lengthOfStr-num);

};

module.exports = {
  measureRain,
  happyBirthdayPet,
  funTypes,
  rounder,
  formatName,
  extractDomain,
  startsWithVowel,
  rotate,
};
