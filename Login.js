function check(){

var u = document.getElementById("name").value;
var p = document.getElementById("password").value;
var c = document.getElementById("check").value;


    if (u == "Admin" && p == "1234"){
        confirm("Login Successful");
    }
    else{
        alert("Invalid Credential");
    }
}