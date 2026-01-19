// let productsAPI = fetch("https://dummyjson.com/products");
export async function getProducts() {
    let res = await fetch("https://dummyjson.com/products");
    return res.json();
}

// export default productsAPI;