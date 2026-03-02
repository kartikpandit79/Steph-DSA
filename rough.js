// let kart = "  "
// console.log(kart.length);
// kart[0].toUpperCase();
// console.log(kart.length)

// for loop
// forEach
// for (let i of)
// for (let i; i=>0; i++)

// let t = [1,8,9,6,7]

// console.log(t.slice(3, 9));
// // console.log(t.splice(3, 2, 5,6));
// console.log(t);

// let kart = "Hi KArtik addfs!!!!"

// let pandit = "Kartik hiadfds >??"

// let kar = "kartik123"


// let strA = kart.replace(/[^\w]/g, '').toLowerCase()
// let strB = pandit.replace(/[^\w]/g, '').toLowerCase()

// let A = strA.split("").sort().join("")
// let B = strB.split("").sort().join("")
// console.log(strA, strB);
// console.log(A == B);


// let kart = [{ a: 1, b: 2 }, { a: 2, b: 2 }, { c: 2, b: 3 }] // {b:2}

// let commonObj = {};
// let initialObj = {a:1};
// for (let i of kart) {
//     Object.keys(i);
//     Object.keys(initialObj);
//     for (let obj in i) {
//         console.log("==", obj);
//         for (let initObj in initialObj) {
//             console.log("**", initObj);
//             if (initialObj[initObj] === i[obj]) {
//                 commonObj = i[obj]
//             }
//         }
//     }
// }

// console.log(commonObj);



// import React, { Component } from "react";


// class Builder from Component {

//     state = {
//         list: [],
//         inputValue= ""
//     }

//     clickHandler = () => {
//         let newList = [...this.state.list];
//         newList.push(this.state.inputValue)
//         this.state({ list: newList })
//     }

//     inputeHandler = (e) => {
//         this.state({ inputValue: e.target.value, inputValue: ""})
//     }

//     render() {
//         return (
//             <div>
//                 <input type="text" value={this.state.list} onChange={inputeHandler} />
//                 <button onClick={clickHandler}>Click</button>
//                 {this.state.list}
//             </div>
//         )
//     }

// }

// ======================================================
// chunk([1, 2, 3, 4], 2) --> [[ 1, 2], [3, 4]]

// let kart = [1, 2, 3, 4, 5, 6, 7, 8, 9, 8, 10, 12, 15, 60];
// let size = 3;
// let chunked = []
// for (let i of kart) {
//     let last = chunked[chunked.length - 1]
//     if (!last || last.length == size) {
//         chunked.push([i])
//     } else {
//         last.push(i)
//     }
// }
// // console.log(kart);

// console.log(chunked);

// let kart = [1, 2, 3, 4, 5, 6, 7, 8, 9, 8, 10, 12, 15, 60];
// let size = 3;

// let chunked = [];
// let index = 0;
// while (index < kart.length) {
//     chunked.push(kart.slice(index, index + size));
//     index += size;
// }
// console.log(kart);
// console.log(chunked);
// console.log(index);

let pattern = (n) => {
    for (let i = 0; i < n; i++) {
        let str = ""
        for (let j = 0; j < n; j++) {
            if (j <= i) {
                str = str +"*"
            } else {
               str = str + " "
            }
        }
        console.log(str);
    }
} 

pattern(4)
