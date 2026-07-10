function login(){

    let company = document.querySelector(".login-box input[type='text']").value;

    let email = document.querySelector(".login-box input[type='email']").value;

    let password = document.querySelector(".login-box input[type='password']").value;


    if(company === "" || email === "" || password === ""){

        alert("შეავსე ყველა ველი");
        return;

    }


    localStorage.setItem("company", company);

    window.location.href = "dashboard.html";

}