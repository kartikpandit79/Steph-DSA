// ===================== Looping ==========================
// let kart = 'kartik'

// let p = kart.length
// // **console.log(p)
// let r = ""

// for (let i of kart){
//     // r = i +r
//     console.log(i, kart[i]);
// }

// console.log(r);

// for (let i=0; i<kart.length;i++){
//     console.log(i, kart[i]);
// }

// kart.forEach(element => {
//     console.log(element);
// });

// kart.split('').forEach((a,i) => {
//   console.log(a)
//   console.log(i)
//   console.log('***************')
// })
/*
**************************** FOR LOOP *****************************

let kart = "kartik"

console.log(kart.length)
console.log(kart[3])


1. for (let i = 0; i< = kart.length; i++){}
2. for (let i of kart)
3. kart.forEach(p => p) // does not work without split()


TYPE: 1

// for (let i=0; i<kart.length; i++){
//   console.log(i)
//   console.log(kart[i])
// }

TYPE: 2

for (let i of kart){
  // console.log(i)  // here i === kart[i]
  console.log(kart[i])
}

TYPE: 3
kart.forEach(p => console.log(p))
Error, will only work if kart.split('') rans first;

*/

// let kart = [1,4,7,9];

// let p = kart.reduce((a,b) => {
//     console.log("a",a);
//     console.log("b",b);
//     // return b+a
// }, 100);

// console.log(p);
// =================================================

// ====================== String reversal     =========================
// function reverse(str) {
//     //  debugger;
//      return str.split('').reduce((a, b) => b + a, '')
//   }

// reverse('kartikpandit') // run in the file folder cmd -- node inspect index.js

//   module.exports = reverse;

// function reverse(str) {
//    return str.split('').reverse().join('')
// }


// function reverse(str) {
//    let reversed = '';
//    for (let rev of str) {
//       reversed = rev + reversed
//    }
//    return reversed;
// }


// jest reversestring/test.js --watch

// ***********  open 2 terminals, in the first *******************
// node --inspect-brk index.js 
// ***********  then in the second *******************
// node inspect localhost:9229 
// c
// repl


// let kart = 'kartik'

// let p = kart.length
// console.log(p)

// for (let i of kart){
//   console.log(i)
// }

// for (let i=0; i< kart.length; i++){
//   console.log(i)
// }

// kart.split('').forEach((a,i) => {
//   console.log(a)
//   console.log(i)
//   console.log('***************')
// })


/*
**************************** FOR LOOP *****************************
 
let kart = "kartik"
 
console.log(kart.length)
console.log(kart[3])
 
 
1. for (let i = 0; i< = kart.length; i++){}
2. for (let i of kart)
3. kart.forEach(p => p) // does not work without split()
 
 
TYPE: 1
 
// for (let i=0; i<kart.length; i++){
//   console.log(i)
//   console.log(kart[i])
// }
 
TYPE: 2
 
for (let i of kart){
  // console.log(i)  // here i === kart[i]
  console.log(kart[i]) // undefined
}
 
TYPE: 3
kart.forEach(p => console.log(p))
Error, will only work if kart.split('') rans first;
 
*/


// ====================== Palindromes     =========================
// function palindrome(str) {
//    return str === str.split('').reverse().join('')

// }


// let kart = "kaitrak"
//     let kart = "NitiN"
// let p = kart.split('')

// // **sol-1
// console.log(kart === kart.split('').reverse().join('')); 

// // **sol-2
// p.forEach((data, index) => {
//     console.log(data === p[p.length - 1 -index])
// })

// // **sol-3

// let pan = []
// p.forEach((value, index) => {
//     // console.log (value === p[p.length - 1 - index] );
//     pan.push(value === p[p.length - 1 - index] );
// });
// // console.log(pan.includes(false))
// console.log(pan.includes(false) ? "Not Palindrom": "Palindrom")

// // **sol-4 [ complete solution]
// let pan = []
// for (let i=0; i<p.length; i++) {
//     // console.log (value === p[p.length - 1 - index] );
//     pan.push((p[i] === p[p.length - 1 - i] ))
//     if(!(p[i] === p[p.length - 1 - i] )){
//       break;
//     }
// };
// console.log(pan.includes(false) ? "Not Palindrom": "Palindrom")

// ** sol-5
// function palindrome(str) {
//     return str.split('').every((a, i) => {
//       console.log("value", a, i);
//        return a === str[str.length - 1 -i]
//     })
//  }
//  console.log(palindrome(kart))

// ** sol-6 if condition on half of the table data


/*
arr.every could be the solution but the number of itration in this is
repeatitive in nature
arr.every() 
return true if all the values are true
return false if even 1 value is false

// sol 7

 
 
***************************************************************
understanding the solution part 1

let kart = "kaitrak"
let p = kart.split('')

p.forEach((data, index) => {
console.log(data === p[p.length - 1 -index])
})
***************************************************************
let pan = []
p.forEach((value, index) => {
// console.log (value === p[p.length - 1 - index] );
pan.push(value === p[p.length - 1 - index] );
});

// console.log(pan.includes(false))
console.log(pan.includes(false) ? "Not Palindrom": "Palindrom")


*/

// let a = "NitiN";
// // let a = "kartik";
// let check = [];
// a.split("").forEach((val, id)=>{
//   let cal = (val === a[a.length -1 - id]);
//   check.push(cal)
//   if(push.include(false)){

//   }
// })

// ====================== Integer Reversal    =========================
// let kart = -12300;
// let p = ( kart.toString().split('').reverse().join('') );
// let c = parseInt(p)* Math.sign(kart);
// console.log(c);
/*
array function work with a dot like .reverse(),  
// */
// let kart = "b12ac56";
// console.log(parseInt(kart)); // only starting number 

// let kart = "kartik"
// console.log(kart.split('').reverse().join(''));

//************************************************* */

// let kart = "-1589623470"
// let p = kart.toString().split('').reverse().join('')

// console.log(p)

// // let d = +p   problem +p will create a NaN for -ve values, cuz -ve sign it at the end
// // let d = p *1 same problem NaN will be the output
// // d = parseInt(p)
// d = +(kart)
// console.log(typeof(d) )
// console.log(d)

//*************************************************
// ====================== Max Character   =========================


// for loop is aplicable in string because we can apply str.length in it
// where as it is not applicable in numbers
// also 
// let str = "kartik"
// console.log(str[str.length-1], str.slice(1,5))

// however forEach and other inbuilt function wont work because it is not an array
// let kart = "kartik";

// let p = {a: 1};
// console.log(p['b']=== undefined)

// for (let i of kart){
//   p[i] = p[i] == null ? 1 : (p[i] +1)
// }



// for (let i of kart){
//   if (p[i]){
//     p[i] +=1
//   }
//   else {
//     p[i]=1
//   }
// }


// *************************************************************

// let check = "apple 123111aaaaa";

// let empObj = {}
// for (let i of check) {
//    empObj[i] ? empObj[i]++ : empObj[i] = 1
// }

// let finalValue = 0
// let finalChar
// console.log(empObj);
// for (let j in empObj) {
//    if (empObj[j] > finalValue) {
//       finalValue = empObj[j]
//       finalChar = j
//    }
// }
// console.log(finalValue, finalChar)

// *************************************************************
// let kartik = "fkasnfk dksldttt"

// function check (kart) {
// let maxCount = 0;
// let maxChar = ""

// let char = {}
// let maxObj = {}

// for (let i of kart) {
//   char[i] = char[i] + 1 || 1
// }
// console.log(char)

// for (let j in char) {
//   if(maxCount <= char[j]){
//     if(maxCount > 0){
//     maxCount = char[j]
//       maxObj[j] = maxCount
//     }

//     maxCount = char[j]
//     maxChar = j
//   }
// }

//     console.log (maxCount, maxChar, maxObj)

// }


// check (kartik)

// *************************************************************

// let kart = "aksfjwerejakjroje"

// let char = {}

// let p = {
//   a: 1,
//   b:2
// }

// p.k = 4

// // console.log(p)


// for (let i of kart) {
//   console.log(i)
//   if (char[i]){
//     char[i] += 1
//   }
//   else{
//     char[i] = 1
//   }


// }

// console.log(char)




// ====================== Fiz Buz    =========================
// --- Directions
// Write a program that console logs the numbers
// from 1 to n. But for multiples of three print
// “fizz” instead of the number and for the multiples
// of five print “buzz”. For numbers which are multiples
// of both three and five print “fizzbuzz”.
// --- Example
//   fizzBuzz(5);
//   1
//   2
//   fizz
//   4
//   buzz

// function fizzBuzz(n) {

//   for (let i = 1; i <= n; i++) {
//      // console.log(i% 3)
//      // console.log(i)

//    if (i % 3== 0 && i % 5== 0) {
//       console.log('fizzbuzz')
//    } 
//    else if (i % 3 == 0) {
//       console.log('fizz')
//    } else if (i % 5== 0) {
//       console.log('buzz')
//    } 
//    else {
//       console.log(i)
//    }

// }


// }

// module.exports = fizzBuzz;
// fizzBuzz(15)

// let kart = 10;

// console.log(10/3) // division
// console.log(10%3) // remainder

// let fizbuz = (l) =>{

//     for (let n =0; n<l; n++){
//         n%3===0 && n%5===0 ? console.log("fizbuz") : n%3=== 0 ? console.log("fiz") : n%5===0 ? console.log("buz"): console.log(n);
//     }


// }
// fizbuz(kart)

// ***********************************************
// ====================== Array chunking    =========================
// --- Directions
// Given an array and chunk size, divide the array into many subarrays
// where each subarray is of length size
// --- Examples
// chunk([1, 2, 3, 4], 2) --> [[ 1, 2], [3, 4]]
// chunk([1, 2, 3, 4, 5], 2) --> [[ 1, 2], [3, 4], [5]]
// chunk([1, 2, 3, 4, 5, 6, 7, 8], 3) --> [[ 1, 2, 3], [4, 5, 6], [7, 8]]
// chunk([1, 2, 3, 4, 5], 4) --> [[ 1, 2, 3, 4], [5]]
// chunk([1, 2, 3, 4, 5], 10) --> [[ 1, 2, 3, 4, 5]]

// function chunk(array, size) {
//   let chunked = [];
//   let index = 0;

//   while (index < array.length) {
//      chunked.push(array.slice(index, index + size));
//      index += size;
//   }
//   return chunked;
// }

// let kart = [[1,5],[9,7],[6]]
// // console.log(kart.splice(1,4)); // change the original array
// // console.log(kart.slice(1,10));  // does not change original array
// // console.log(kart);

// for(let i of kart){
//   let last = kart[kart.length-1]
//   last.push(15)
// }
// console.log(kart)

// // ***********************************************


// function chunk(array, size) {
//   let chunked = [];
//   for(let i of array) {
//      let last = chunked[chunked.length-1]
//      console.log("last",last);
//      console.log("chunked", chunked);
//      if(!last || last.length === size){
//       console.log("if")
//       chunked.push([i])
//     }
//     else{
//        console.log("else")
//         last.push(i)
//      }
//      console.log("*************");
//   }

//   return chunked;
// }
// console.log(chunk([1, 2, 3, 4, 5, 6, 7, 8], 3))


// ***********************************************

// ====================== Anagram    =========================
// --- Directions
// Check to see if two provided strings are anagrams of eachother.
// One string is an anagram of another if it uses the same characters
// in the same quantity. Only consider characters, not spaces
// or punctuation.  Consider capital letters to be the same as lower case
// --- Examples
// anagrams('rail safety', 'fairy tales') --> True
//   anagrams('RAIL! SAFETY!', 'fairy tales') --> True
//   anagrams('Hi there', 'Bye there') --> False

function anagrams(stringA, stringB) {

  let newA = chari(stringA);
  let newB = chari(stringB);

  if (Object.keys(newA).length != Object.keys(newB).length) {
    return false
  }

  for (let i in newB) {
    if (newB[i] !== newA[i]) {
      return false
    }
  }
  return true
}

function chari(str) {
  char = {}
  let p = str.replace(/[^\w\s]/g, "").toLowerCase()
  console.log("new val", p);
  for (let i of p) {
    char[i] = char[i] + 1 || 1
  }

  return char
}

// let ttt = anagrams('Hi there', 'Bye there') 
// console.log(ttt);
console.log(anagrams('rail safety', 'fairy tales'))
// module.exports = anagrams;


/*
***************************************************************
let kart = "Hi KArtik !!!!"

let pandit = "Kartik hi >??"


function chari(str){
 char = {}
let p = str.replace(/[^\w]/g,"").toLowerCase()
 for (let i of p){
 char[i] = char[i] + 1 || 1
}

return char
}

let p = chari(kart)
// console.log(p)

function anagram (stra,strb){
 let newA
 let newB
   let  check = true
let pA = stra.replace(/[^\w]/g,"").toLowerCase()
let pB = strb.replace(/[^\w]/g,"").toLowerCase()
   console.log(pA, pB)
 if(pA.length != pB.length){
   console.log(false)
console.log("1")
 }
 else {
   newA = chari(stra);
   newB = chari(strb);
   for(let i in newB){
     // console.log(i)
     if(newB[i] === newA[i]){
       check = check && true
     } else{
       check = check && false
     }
   }
 }
 console.log(check)
}

anagram(kart,pandit)
***********************************************************************888
let kart = "Hi KArtik addfs!!!!"

let pandit = "Kartik hiadfds >??"

// let kar = "kartik123"


let strA = kart.replace(/[^\w]/g, '').toLowerCase()
let strB = pandit.replace(/[^\w]/g, '').toLowerCase()
strA
strB

let A = strA.split("").sort().join("")
let B = strB.split("").sort().join("")

A === B
////////////////////////////////////////////////////
let kart = "Hi KArtik !!!!"

let pandit = "Kartik  hi  >??"


function chari(str){
 char = {}
let p = str.replace(/[^\w]/g,"").toLowerCase()
 for (let i of p){
 char[i] = char[i] + 1 || 1
}

return char
}

let p = chari(kart)
// console.log(p)

function anagram (stra,strb){
 let newA
 let newB
   let  check = true
let pA = stra.replace(/[^\w]/g,"").toLowerCase()
let pB = strb.replace(/[^\w]/g,"").toLowerCase()
   console.log(pA, pB)
 if(pA.length != pB.length){
   console.log("length",false)
   return false
 }
 else {
   newA = chari(stra);
   newB = chari(strb);
   for(let i in newB){
     // console.log(i)
   //   if(newB[i] === newA[i]){
   //     check = check && true
   //   } else{
   //     check = check && false
   //   }
if(! i in newA) return false
if(newA[i] !== newB[i]) return false

   }
   return true
 }
//   console.log(check)
}

console.log(anagram(kart,pandit))


*/

// ***********************************************
// ====================== Integer Reversal    =========================
// ***********************************************
// ====================== Integer Reversal    =========================
// ***********************************************
// ====================== Integer Reversal    =========================
// ***********************************************
// ***********************************************

// let a = "kartik"
// for (let i of a){
//   if(i === "i"){ return false}
//   console.log( i );
// }

//======================= Vovel ==========================
// let kart = "lorsum larsen"

// let p = kart.match(/[aeiou]/gi);
// console.log("p", p);

// let count = p ? p.length : 0

// console.log(count);


//======================= Matrix ==========================
function matrix(n) {
  const results = [];

  for (let i = 0; i < n; i++) {
    results.push([]);
  };
  let counter = 1;
  let startColumn = 0;
  let endColumn = n - 1;
  let startRow = 0;
  let endRow = n - 1;
  while (startColumn <= endColumn && startRow <= endRow) {
    //Top row
    for (let i = startColumn; i <= endColumn; i++) {
      results[startRow][i] = counter;
      counter++;
    }
    startRow++;
    //Right Column
    for (let j = startRow; j <= endRow; j++) {
      results[j][endColumn] = counter;
      counter++;
    }
    endColumn--;
    // Bottom Row
    for (let k = endColumn; k >= startColumn; k--) {
      results[endRow][k] = counter;
      counter++;
    }
    endRow--;

    for (let l = endRow; l >= startRow; l--) {
      results[l][startColumn] = counter;
      counter++;
    }
    startColumn++;
    // results[startColumn][startRow] = counter;
  }
  console.log("result", results);
}

matrix(4)
// matrix(3)
// matrix(2)