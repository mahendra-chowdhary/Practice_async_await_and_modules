// // import productsAPI from "./products.js";
// import { getProducts } from "./products.js";

// let container = document.getElementById('container');
// let box = document.getElementById('box');

// async function showData(){
//     let {products} = await getProducts()

//     container.innerHTML = "";
//     let b = products.map((item)=> {
//         return `<div id="card">
//             <img src=${item.thumbnail} alt="">
//             <h1>${item.title}</h1>
//             <p>${item.description}</p>
//         </div>`
//     }).join("")
//     // container.innerHTML += b.join("")
// }

// async function showName(){
//     // let productsData = await productsAPI;
//     let {products} = await getProducts()

//     box.innerHTML = "";
//     let a = names.map((item)=> {
//         return `<h1>${item.title}</h1>`
//     })
//     box.innerHTML += a.join("")
// }

// export {showData, showName};

import { getProducts } from "./products.js";

let container = document.getElementById("container");
let box = document.getElementById("box");

async function showData() {
    let { products } = await getProducts();

    container.innerHTML = products.map(item => `
        <div id="card">
            <img src="${item.thumbnail}" alt="">
            <h1>${item.title}</h1>
            <p>${item.description}</p>
        </div>
    `).join("");
}

async function showName() {
    let { products } = await getProducts();

    box.innerHTML = products.map(item => `
        <h1>${item.title}</h1>
    `).join("");
}

export { showData, showName };

