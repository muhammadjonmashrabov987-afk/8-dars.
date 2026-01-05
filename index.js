
// 1 

// function createValidator(pass) {
//   return function(input) {
//     return input === pass;
//   };
// }
// const isPasswordValid = createValidator("maxfiy123");
// console.log(isPasswordValid("notogri parol")); 
// console.log(isPasswordValid("maxfiy123"));    




// 2

// function createLimitedCall(fn, limit) {
//   let count = 0;
//   return function(...args) {
//     if (count < limit) {
//       count++;
//       return fn(...args);
//     } else {
//       return "Limit tugadi";
//     }
//   };
// }
// const sayHello = () => "Salom, dunyo!";
// const limitedHello = createLimitedCall(sayHello, 2);
// console.log(limitedHello());
// console.log(limitedHello());
// console.log(limitedHello()); 





// 4

// function createSentence() {
//   let sentence = "";
//   return function(word) {
//     if (sentence === "") {
//       sentence = word;
//     } else {
//       sentence += " " + word;
//     }
//     return sentence;
//   };
// }
// const addWord = createSentence();
// console.log(addWord("Salom")); 
// console.log(addWord("dunyo")); 
// console.log(addWord("closure"));



// 6

// function createAverageCalculator() {
//   let sum = 0;
//   let count = 0;
//   return function(number) {
//     sum += number;
//     count++;
//     return sum / count;
//   };
// }
// const average = createAverageCalculator();
// console.log(average(10)); 
// console.log(average(20)); 
// console.log(average(30));



// 7
// function colorGenerator(colorsArray) {
//   let index = 0;
//   return function() {
//     if (index >= colorsArray.length) {
//       index = 0; 
//     }
//     const color = colorsArray[index];
//     index++;
//     return color;
//   };
// }
// const getNextColor = colorGenerator(["qizil", "yashil", "ko'k"]);
// console.log(getNextColor()); 
// console.log(getNextColor()); 
// console.log(getNextColor()); 
// console.log(getNextColor()); 