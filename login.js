const USERNAME = "admin";
const PASSWORD = "12345";

function login(){

    let user =
    document.getElementById("username").value.trim();

    let pass =
    document.getElementById("password").value.trim();

    let msg =
    document.getElementById("msg");

    if(user === USERNAME && pass === PASSWORD){

        // Save login session
        localStorage.setItem("adminLoggedIn","true");

        // Redirect
        window.location.href = "admin.html";
    }

    else{

        msg.style.color = "red";

        msg.innerHTML =
        "Invalid Username or Password";

    }

}