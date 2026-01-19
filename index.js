// function task1(){
//     console.log("task1");
// }

// function task2(callback){
//     setTimeout(() => {
//     console.log("task2");
//     callback()
// },3000);
// }

// task1();
// task2(
//     function task3(){
//     console.log("task3");
// });

import {showData, showName} from "./logic.js";

let btn = document.getElementById('btn');
btn.addEventListener('click', ()=>{
    showData();
    showName();
})
