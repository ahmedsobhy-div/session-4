

// task 1

// function iseven(num) {
//     for (let i = 0; i <= 20; i++) {
//         if (i % 2 === 0) {
//             console.log(true);
//         }
//         else {
//             console.log(false);
//     }
// }
// }

// // -----------------------------------------------------=============------------------------------------------------

// function maxthree(num1, num2, num3) {
//     if (num1 > num2 && num1 > num3) {
//         console.log(num1);
//     } else if (num2 > num1 && num2 > num3) {
//         console.log(num2);
//     } else {
//         console.log(num3);
//     }
// }

// // ------------------------------------------------------=============------------------------------------------------

// function getGrade(degree) {
//     if (degree < 0 || degree > 100) {
//         console.log("Invalid degree");
//     } else if (degree >= 90) {
//         console.log("A");
//     } else if (degree >= 80) {
//         console.log("B");
//     } else if (degree >= 70) {
//         console.log("C");
//     } else if (degree >= 60) {
//         console.log("D");
//     } else {
//         console.log("F");
//     }
//     }
//     // ------------------------------------------------------=============------------------------------------------------

//     function calculator(num1, num2, operator) {
//         if (operator === "/" || operator === "%") {
//             if (num2 === 0) {
//                 console.log("Cannot divide by zero");
//                 return;
//             }
//         }

//         let result;
//         switch (operator) {
//             case "+":
//                 result = num1 + num2;
//                 break;
//             case "-":
//                 result = num1 - num2;
//                 break;
//             case "*":
//                 result = num1 * num2;
//                 break;
//             case "/":
//                 result = num1 / num2;
//                 break;
//             case "%":
//                 result = num1 % num2;
//                 break;
//             default:
//                 console.log("Invalid operator");
//                 return;
//         }
//         console.log(`The result is: ${result}`);


//     }

//     // ------------------------------------------------------=============------------------------------------------------

//     function sumofrange(start , end) {
//         let sum = 0;
//         for (let i = start; i <= end; i++) {
//             sum += i;
//         }
//         console.log(`The sum of numbers from ${start} to ${end} is: ${sum}`);
//     }
//     // ------------------------------------------------------=============------------------------------------------------



    // function factorial(num){
    //     let result =0;
    //     for(let i=1; i<=num; i++){
    //        result += (num * i);
    //     }
    //      console.log(`The factorial of ${num} is: ${result}`);
    // }

    // factorial(5);

// -------------------------------------------------------------------------------------------------------------------------------

// function power(base , exponded=2){
//     let result = 0;
//     result = (base ** exponded);

//     console.log(`The result of ${base} raised to the power of ${exponded} is: ${result}`);
// }

// power(3 ,4);

// ------------------------------------------------------=============------------------------------------------------

// function power(base, exponent = 2){
//     let result =1;
//     for(let i=1; i<=exponent; i++){
//         result *= base;
//     }
//     console.log(`The result of ${base} raised to the power of ${exponent} is: ${result}`);
// }

// power(3 ,4);

// =------------------------------------------------------=============------------------------------------------------


// function countDigits(num) {
//   if (num === 0) return 1;
  
//   let count = 0;
//   while (num > 0) {
//     num = (num - (num % 10)) / 10;
//     count++;
//   }
//     console.log(`The number of digits is: ${count}`);
// }

// countDigits(12345); 

// ------------------------------------------------------=============------------------------------------------------


// function isprime(num) {
//     if (num <= 1) {
//         console.log(`${num} is not a prime number`);
//         return;
//     }

//     for (i=2; i <num; i++) {
//         if (num % i === 0 && num/num=== 1) {
//             console.log(`${num} is not a prime number`);
//             return;
//         }
//     }
//     console.log(`${num} is a prime number`);
// }

// isprime(2);