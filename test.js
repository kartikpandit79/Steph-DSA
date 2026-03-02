
// let kart = "kartik";
// let kart = "nitin";
// let p = kart.split("")


// let pan = -123456

// let userDetails = {
//    name: "kartik",
//    last: "pandit",
//    age: 41,
//    home: "India"
// }


// let check = "apple 123111aaaaa";

// let empObj = {}

// const array1 = [1, 30, 39, 29, 10, 43];

//************STEP (Recursion)*********** */

// function steps(n, row = 0, str = "") {

//    if (n === row) {
//       return
//    }
//    if (str.length === n) {
//       // row += 1;
//       console.log(str)
//       steps(n, row + 1);
//       return
//    }

//    // if (str.length <= row) {
//    //    str = str + "#"
//    // } else {
//    //    str = str + " "
//    // }

//    // if (str.length +row <=n-1) {
//    //    str = str + "#"
//    // } else {
//    //    str = str + " "
//    // }


//    if (str.length +row >=n-1) {
//       str = str + "#"
//    } else {
//       str = str + " "
//    }

//    steps(n, row, str)
//    // return str
// }

// steps(4)

//************STEP (normal solution)*********** */

// let steps = (n) => {
//    for (let i = 0; i < n; i++) {
//       let str = ""
//       for (let j = 0; j< n; j++) {
//          // if (j <= i) {
//          //    str += "#"
//          // }
//          // else {
//          //    str += " "
//          // }

//          // if (j +i >= n-1) {
//          //    str += "#"
//          // }
//          // else {
//          //    str += " "
//          // }
//       }
//       console.log(str)
//       // return str;
//    }
// }

// console.log(steps(4))


// ******************ANAGRAM**********************

// let checkA = "HI Kartik ?? "
// let checkB = "THI RIk ka >>"
// console.log(checkA.length)
// console.log(checkB.length)

// let stringTransform = (str) => {
//    let objString = {};
//    let transformString = str.replace(/[^\w]/g, "").toLowerCase();
//    for (let i of transformString) {
//       objString[i] = objString[i] + 1 || 1
//    }
//    return objString;
// }
// let newObjFromStringA = stringTransform(checkA);
// let newObjFromStringB = stringTransform(checkB);
// console.log(newObjFromStringA)
// console.log(newObjFromStringB)

// let anagram = () => {
//    if (Object.keys(stringTransform(checkA)).length !== Object.keys(stringTransform(checkB)).length) {
//       console.log("1")
//       return false;
//    }
//    for (let i in newObjFromStringA) {
//       // console.log(newObjFromStringA[i])
//       // console.log(newObjFromStringB[i])
//       if (newObjFromStringA[i] !== newObjFromStringB[i]) {
//          console.log("2")
//          return false;
//       }
//    }
//    return true;
// }

// console.log(anagram())

// ******************PYRAMID**********************

// let pyramid = (n) => {
//    let str = "";
//    for (let row = 0; row <= n; row++) {

//       for (let column = 0; column <= n; column++) {
//          let pointer = Math.ceil(n / 2);
//       }


//    }



// }

// let num = "6"
// console.log(typeof(num));
// let n = 4

// for (let i = 0; i < n; i++) {
//    let stair = "";

//    for (let j = 0; j<= n; j++){
//       if(j <= i){
//          stair += "#";
//       } else{
//          stair += "-";
//       }
//    }
//    console.log(stair)
// }

// function steps(n, row = 0, stair = "") {
//    // base case
//    if (n === row) {
//       return
//    }
//    if ( stair.length === n) {
//       console.log(stair)
//       return steps(n, row + 1)
//    }

//    // if (stair.length <= row) {
//    //    stair += "#";
//    // } else {
//    //    stair += " ";
//    // }

//    stair = stair.length <= row ? stair+"#" : stair +" "


//    steps(n, row, stair)
// }

// steps(4)


// ---------------- String reversal -------------------------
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

// console.log(kart.split(""));


// let kart = "lorsum larsen pokemon"

// let p = kart.toLowerCase()

// console.log(p)
// let counter = 0;
// for (let i of p) {
//   if (/a|e|i|o|u/.test(i)) {
//     counter += 1
//   }
// }

// console.log(counter)
// =================================================
// let kart = "lorsum larsen pokemon"

// let p = kart.toLowerCase()
// let counter = 0;

// // let checker = 'aeiou'
// let checker = ['a','e','i','o','u'] // better solution cuz we can consider other added string as well
// for (let char of p){
//   if (checker.includes(char)){
//     counter +=1;
//   }
// }
// console.log(counter);


// =================================================
// let kart = "lorsum larsen kartik pandit"

// let p = kart.match(/[aeiou]/gi);

// let count = p ? p.length : 0;

// console.log(count);
// =================================================

// let kartik = (aa=10,b=25) =>{
//   let a = 17
//   if(a>10){
//     return b
//   }
//   if(a>8){
//     return "kartik"
//   }
// }

// console.log(kartik());
// =================================================
// let binarySearch = (arr, val, left = 0, right = arr.length - 1) => {

//   // console.log(left, right);

//   let mid = Math.floor((left + right) / 2);
//   console.log(mid);
//   console.log(arr[mid], val);
//   if (val < arr[left] || val > arr[right]) {
//       console.log("over");
//       // mid = -1
//       return -1
//   }

//   if (val == arr[mid]) {
//       console.log(mid, "mid value");
//       return "jkartik"
//   }

//   if (val > arr[mid]) {
//       console.log("val> mid");
//       binarySearch(arr, val, mid + 1)
//   }
//   console.log("val< mid");
//   if (val < arr[mid]) {
//       binarySearch(arr, val, left, mid - 1)
//   }


// }

// let ind = binarySearch([1, 2, 5, 6, 9, 10, 15, 19, 20, 25, 29, 38], 17)
// // console.log(binarySearch([1, 2, 5, 6, 9, 10, 15, 19, 20, 25, 29, 38], 15));
// console.log(ind);
// =================================================

// let kar = "kartik pandit";

// console.log(kar.slice(2, 4));
// // =================================================
// let arr =[5,17,4,6];


// let swap = (arr, id1, id2) => {
//   return [arr[id1], arr[id2]] = [arr[id2], arr[id1]];
// }

// swap(arr, 0,1);
// console.log(arr);


// =================================================
// let kart = [1, 5, 9, 7, 5, 3];
// // let kart = [1, 4, 9, 6, 8,]; // some what sorted
// // let kart = [40, 15, -45, 29, 9]; // random

// for (let i = 1; i < kart.length; i++) {
//   let curntVal = kart[i]
//   for (var j = i - 1; j >= 0 && kart[j] > curntVal; j--) {
//   // for (var j = i - 1; j >= 0 ; j--) {
//     // if(kart[j] < curntVal) break
//     console.log(i, j);
//     console.log("value", kart[j], kart[j + 1], curntVal);
//     // kart[j+1] = kart[j]
//   }
//   // if (i === 3) {
//   //   break
//   // }
//   console.log(j+1,kart[j+1],"loop over", kart);
// }
// console.log(kart);



// =================================================

let kar = {
  a: "kartik",
  greet: function (){
    console.log("this",this);
  }
}
kar.greet();
// =================================================
// =================================================
// =================================================
// =================================================
