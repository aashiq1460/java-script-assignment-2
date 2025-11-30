//1//
// let numbers = [];

// for (let i = 0; i < 5; i++) {
//   let n = Number(prompt("Enter a number:"));
//   numbers.push(n);
// }
//
// for (let i = numbers.length - 1; i >= 0; i--) {
//   console.log(numbers[i]);
// }
//
// 2//
// let count = Number(prompt("How many participants?"));
// let names = [];
//
// for (let i = 0; i < count; i++) {
//   let name = prompt("Enter name:");
//   names.push(name);
// }
//
// names.sort();
//
// let list = "<ol>";
// for (let i = 0; i < names.length; i++) {
//   list += "<li>" + names[i] + "</li>";
// }
// list += "</ol>";
//
// document.body.innerHTML = list;
// 3//
// let dogs = [];
//
// for (let i = 0; i < 6; i++) {
//   let dog = prompt("Enter dog name:");
//   dogs.push(dog);
// }
//
// dogs.sort();
// dogs.reverse();
//
// let list = "<ul>";
// for (let i = 0; i < dogs.length; i++) {
//   list += "<li>" + dogs[i] + "</li>";
// }
// list += "</ul>";
//
// document.body.innerHTML = list;
//
4//
// let nums = [];
// let n = Number(prompt("Enter a number (0 stops):"));
//
// while (n !== 0) {
//   nums.push(n);
//   n = Number(prompt("Enter a number (0 stops):"));
// }
//
// nums.sort(function(a, b) {
//   return b - a;
// });
//
// console.log(nums);
// 5//
// let nums = [];
//
// while (true) {
//   let n = Number(prompt("Enter a number:"));
//
//   if (nums.includes(n)) {
//     console.log("Number already entered.");
//     break;
//   }
//
//   nums.push(n);
// }
//
// nums.sort(function(a, b) {
//   return a - b;
// });
//
// console.log(nums);
// 6//
// function rollDice() {
//   return Math.floor(Math.random() * 6) + 1;
// }
//
// let result = 0;
// let html = "<ul>";
//
// while (result !== 6) {
//   result = rollDice();
//   html += "<li>" + result + "</li>";
// }
//
// html += "</ul>";
//
// document.body.innerHTML = html;
// 7//
// function rollDice(sides) {
//   return Math.floor(Math.random() * sides) + 1;
// }
//
// let sides = Number(prompt("How many sides?"));
// let result = 0;
// let html = "<ul>";
//
// while (result !== sides) {
//   result = rollDice(sides);
//   html += "<li>" + result + "</li>";
// }
//
// html += "</ul>";
//
// document.body.innerHTML = html;
8//
// function concat(arr) {
//   let word = "";
//   for (let i = 0; i < arr.length; i++) {
//     word += arr[i];
//   }
//   return word;
// }
//
// let names = ["Johnny", "DeeDee", "Joey", "Marky"];
// let result = concat(names);
//
// document.body.innerHTML = result;
9//
// function even(arr) {
//   let newArr = [];
//
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 === 0) {
//       newArr.push(arr[i]);
//     }
//   }
//   return newArr;
// }
//
// let nums = [2, 7, 4];
// let evens = even(nums);
//
// console.log("Original:", nums);
// console.log("Even numbers:", evens);
// 10//
let candidateCount = Number(prompt("How many candidates?"));
let candidates = [];

for (let i = 0; i < candidateCount; i++) {
  let name = prompt("Enter candidate name:");
  candidates.push({ name: name, votes: 0 });
}

let voterCount = Number(prompt("How many voters?"));

for (let i = 0; i < voterCount; i++) {
  let vote = prompt("Who do you vote for? (leave empty for no vote)");

  if (vote === "") continue;

  for (let j = 0; j < candidates.length; j++) {
    if (candidates[j].name === vote) {
      candidates[j].votes++;
    }
  }
}

candidates.sort(function(a, b) {
  return b.votes - a.votes;
});

console.log("The winner is " + candidates[0].name +
            " with " + candidates[0].votes + " votes.");

console.log("results:");
for (let i = 0; i < candidates.length; i++) {
  console.log(candidates[i].name + ": " + candidates[i].votes + " votes");
}