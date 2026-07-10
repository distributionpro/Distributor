// LOGIN

function login(){

let company =
document.getElementById("company").value;


let email =
document.getElementById("email").value;


let password =
document.getElementById("password").value;



if(company==="" || email==="" || password===""){

alert("შეავსე ყველა ველი");

return;

}


localStorage.setItem(
"company",
company
);


window.location.href="dashboard.html";

}





// PRODUCTS


function addProduct(){


let name =
document.getElementById("productName").value;


let code =
document.getElementById("productCode").value;


let price =
document.getElementById("productPrice").value;


let stock =
document.getElementById("productStock").value;



if(name==="" || price==="" || stock===""){

alert("შეავსე აუცილებელი ველები");

return;

}



let products =
JSON.parse(localStorage.getItem("products")) || [];



products.push({

name:name,

code:code,

price:price,

stock:stock

});



localStorage.setItem(
"products",
JSON.stringify(products)
);



showProducts();


}




function showProducts(){


let list =
document.getElementById("productList");


if(!list) return;



let products =
JSON.parse(localStorage.getItem("products")) || [];



list.innerHTML="";



products.forEach(function(product,index){


list.innerHTML += `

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


let products =
JSON.parse(localStorage.getItem("products")) || [];


products.splice(index,1);



localStorage.setItem(
"products",
JSON.stringify(products)
);



showProducts();


}






// CLIENTS


function addClient(){


let name =
document.getElementById("clientName").value;


let phone =
document.getElementById("clientPhone").value;


let address =
document.getElementById("clientAddress").value;


let debt =
document.getElementById("clientDebt").value;



let clients =
JSON.parse(localStorage.getItem("clients")) || [];



clients.push({

name:name,

phone:phone,

address:address,

debt:debt

});



localStorage.setItem(
"clients",
JSON.stringify(clients)
);



showClients();


}





function showClients(){


let list =
document.getElementById("clientList");


if(!list) return;



let clients =
JSON.parse(localStorage.getItem("clients")) || [];



list.innerHTML="";



clients.forEach(function(client,index){


list.innerHTML += `

<tr>

<td>${client.name}</td>

<td>${client.phone}</td>

<td>${client.address}</td>

<td>${client.debt} ₾</td>


<td>

<button onclick="deleteClient(${index})">
წაშლა
</button>

</td>


</tr>

`;

});


}





function deleteClient(index){


let clients =
JSON.parse(localStorage.getItem("clients")) || [];



clients.splice(index,1);



localStorage.setItem(
"clients",
JSON.stringify(clients)
);



showClients();


}







// ORDERS


function addOrder(){


let client =
document.getElementById("orderClient").value;


let product =
document.getElementById("orderProduct").value;


let quantity =
document.getElementById("orderQuantity").value;


let status =
document.getElementById("orderStatus").value;



let orders =
JSON.parse(localStorage.getItem("orders")) || [];



orders.push({

client:client,

product:product,

quantity:quantity,

status:status

});



localStorage.setItem(
"orders",
JSON.stringify(orders)
);



showOrders();


}





function showOrders(){


let list =
document.getElementById("orderList");


if(!list) return;



let orders =
JSON.parse(localStorage.getItem("orders")) || [];



list.innerHTML="";



orders.forEach(function(order,index){


list.innerHTML += `

<tr>

<td>${order.client}</td>

<td>${order.product}</td>

<td>${order.quantity}</td>

<td>${order.status}</td>


<td>

<button onclick="deleteOrder(${index})">
წაშლა
</button>

</td>

</tr>

`;

});


}





function deleteOrder(index){


let orders =
JSON.parse(localStorage.getItem("orders")) || [];



orders.splice(index,1);



localStorage.setItem(
"orders",
JSON.stringify(orders)
);



showOrders();


}




window.onload=function(){

showProducts();

showClients();

showOrders();

};