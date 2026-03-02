// jest fib/test.js --watch

// palindrome
// .every
// pan.includes(false)

// // int reversal
//  n.toString()

// ********** How to access variable in JS ******************

// 1. "STRING"
const kart = "kartik"
kart.length
console.log(kart[2])
console.log(kart[kart.length -1])

// 2. "OBJECT"
const kart = {
   k: "kartik",
   p: "pandit"
}

console.log(kart["k"]);
"no length property present"
 // -----------------------------------------------------
let kart = {
   name: "kartik",
   last: "pandit",
   age: 41,
   BDC: "bangalore"
}

let pan = Object.assign({favColor: "Rea"}, kart)
console.log(pan)
// console.log(Object.keys(kart))
// console.log(Object.values(kart))
// console.log(Object.entries(kart))  

// 3. "ARRAY"
const kart = [1, 5, 7, 9]
kart.length
console.log(kart[3])
console.log(kart[kart.length - 1]);


// for loop is aplicable in string because we can apply str.length in it
// where as it is not applicable in numbers
// also 
// str[str.length-1]
// str.slice(1,5) // but not splice

// ******************** very important ***********************

let kart = [1, 2, [5, 8]]

let p = kart[kart.length - 1];
p = [1, 5]
// p.push(7)
console.log(p)
console.log(kart)

// ---------------------------------------------------------

let kart = [1, 2, {name: "kartik"} ,[5, 8]]

let p = kart[kart.length - 1];
// p = [1, 5]
console.log(p)
p.push(7)
console.log(p)
console.log(kart)

// ---------------------------------------------------------

let kart = [1, 2, {name: "kartik"} ,[5, 8]]

let p = kart[kart.length - 2];
console.log(p)
p.last = "pandit"
console.log(p)
console.log(kart)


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


// .every() (stops looping the first time the iterator returns false or something falsey)
// return either true or false 
const array1 = [1, 30, 39, 29, 10, 43];

let pan = array1.every(a => {
    return a< 40
})

console.log(pan)

//---------------------------------------------
const array1 = [1, 30, 39, 29, 10, 43];

let pan = array1.every((a, b, arr)=> {
    console.log(a)
    console.log(b)
    console.log(arr)
   return  a<50
})

console.log(pan)

// .some() (stops looping the first time the iterator returns true or something truthy)

const array1 = [1, 30, 39, 29, 10, 43];

let pan = array1.some((a, b, arr)=> {
    console.log(a)
    console.log(b)
    console.log(arr)
   return  a>40
})

console.log(pan)

// .filter() (creates a new array including elements where the filter function returns 
//    true and omitting the ones where it returns false)
const array1 = [1, 30, 39, 29, 10, 43];

let pan = array1.filter((a, b, arr)=> {
    console.log(a)
    console.log(b)
    console.log(arr)
   return  a>20
})

console.log(pan)


// .map() (creates a new array from the values returned by the iterator function)
// .reduce() (builds up a value by repeated calling the iterator, passing in previous values; see the spec for the details; useful for summing the contents of an array and many other things)
// .reduceRight() (like reduce, but works in descending rather than ascending order)
// .replace() could be applied on string as well. just check

// To add value in an Array
// 1. Push
// 2. Raw
// 3. Concat
// 4. reduce (twisted)


// ****** fizz buzz

// let kart = (n) => {
//    for (let i = 1; i<= n; i++){
//       if (i %3 === 0){
//          console.log('fizz')
//       }
//       else if(i%5 ===0) {
//          console.log('Buzz')
//       }else {
//          console.log(i)
//       }      
//    }
// }

// kart (10)

// ********************** Split **********************
let kart = "kartik pandit";

console.log(kart.split("a"))
// ********************** Fibonacci **********************
// ********************** Fibonacci **********************
function fib (n) {
   if(n<2){
      return n
   }
      return fib(n-1)+ fib(n-2)
   
}
0

console.log(fib(5))




