function addProduct(){

    let name = document.getElementById("productName").value;
    let code = document.getElementById("productCode").value;
    let price = document.getElementById("productPrice").value;
    let stock = document.getElementById("productStock").value;


    if(name === "" || price === "" || stock === ""){
        alert("შეავსე ყველა ველი");
        return;
    }


    let products = JSON.parse(localStorage.getItem("products")) || [];


    products.push({
        name: name,
        code: code,
        price: price,
        stock: stock
    });


    localStorage.setItem(
        "products",
        JSON.stringify(products)
    );


    document.getElementById("productName").value="";
    document.getElementById("productCode").value="";
    document.getElementById("productPrice").value="";
    document.getElementById("productStock").value="";


    showProducts();

}



function showProducts(){

    let table = document.getElementById("productList");

    if(!table) return;


    let products = JSON.parse(localStorage.getItem("products")) || [];


    table.innerHTML="";


    products.forEach(function(product, index){

        table.innerHTML += `

        <tr>

        <td>${product.name}</td>

        <td>${product.code}</td>

        <td>${product.price} ₾</td>

        <td>${product.stock}</td>

        <td>
        <button onclick="deleteProduct(${index})">
        წაშლა
        </button>
        </td>

        </tr>

        `;

    });

}



function deleteProduct(index){

    let products = JSON.parse(localStorage.getItem("products")) || [];


    products.splice(index,1);


    localStorage.setItem(
        "products",
        JSON.stringify(products)
    );


    showProducts();

}



window.onload = function(){

    showProducts();

};