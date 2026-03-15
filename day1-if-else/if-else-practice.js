// Logic Building Questions (If / Else Practice

// 1. Identify Positive, Negative, or Zero
function checkNumber(number) {
  if (number > 0) return "Positive Number";
  else if (number < 0) return " Negative Number";
  else return "Number is Zero";
}
console.log(checkNumber(20), checkNumber(-20), checkNumber(0));

// 2. Determine Even or Odd
function checkEvenOrOdd(number) {
  if (number % 2 === 0) return "Even Numnberr";
  else return "Odd Number";
}
console.log(checkEvenOrOdd(13), checkEvenOrOdd(100));

// 3. Check Divisibility by 5
function isdivisibileByfive(number) {
  if (number % 5 === 0) return "Divisible by 5";
  else return "Not Divisile by 5";
}
console.log(isdivisibileByfive(15), isdivisibileByfive(17));

// 4. Check Divisibility by 3 and 5
function isdivisibileByThreeAndfive(number) {
  if (number % 3 === 0 && number % 5 === 0) return "Divisible by 3 and 5";
  else return "Not Divisible by 3 and 5";
}
console.log(isdivisibileByThreeAndfive(15), isdivisibileByThreeAndfive(20));

// 5. Find the Larger of Two Numbers

function findLargerNumber(num1, num2) {
  if (num1 > num2) return `${num1} is larger`;
  else if (num2 > num1) return `${num2} is larger`;
  else return " Both are Ewqaul";
}
console.log(findLargerNumber(1, 2), findLargerNumber(2, 2));

// 6. Find the Largest of Three Numbers
function findLargerNumberOfThree(num1, num2, num3) {
  if (num1 === num2 && num2 === num3) return "All three are equal";
  else if (num1 >= num2 && num1 >= num3) return `${num1}  is the largest`;
  else if (num2 >= num1 && num2 >= num3) return `${num2}  is the largest`;
  else return `${num3}  is the largest`;
}
console.log(
  findLargerNumberOfThree(10, 20, 30),
  findLargerNumberOfThree(30, 30, 30),
);

// 7. Temperature Category

function checkTemperature(temperature) {
  if (temperature <= 15) return " Cold";
  else if (temperature <= 25) return " Warm";
  else return "Hot";
}
console.log(checkTemperature(100));

// 8. Student Grade System

function getStudentGrade(marks) {
  if (marks >= 90) return "Grade A";
  else if (marks >= 50) return "Grade B";
  else if (marks >= 35) return "Grade C";
  else return "Fail";
}
console.log(getStudentGrade(35));

// 9. Check Both Numbers Even, Odd, or Mixed
function checkBothNumbersCombination(num1, num2) {
  if (num1 % 2 === 0 && num2 % 2 === 0) return "Both Even";
  else if (num1 % 2 !== 0 && num2 % 2 !== 0) return "Both Odd";
  else return "mixed";
}
console.log(checkBothNumbersCombination(12, 12));

// 10. Determine Time of the Day
function getTimeOfDay(hour) {
  if (hour >= 5 && hour < 12) return "Morining";
  else if (hour >= 12 && hour < 17) return "Afternoon";
  else if (hour >= 17 && hour < 21) return "Evening";
  else return "Night";
}
console.log(getTimeOfDay(9));
console.log(getTimeOfDay(19));

