document.getElementById("loginbtn").addEventListener("click", function(event) {

var username =  document.getElementById("email");
var password =  document.getElementById("password");
var user =  localStorage.getItem("email");
var pass =  localStorage.getItem("contactnumber");



if(username.value == JSON.parse(user) && password.value == JSON.parse(pass)){
    window.location.href = '/HomePage/HomePage.html';

}
else{
    alert("Invalid Email or Password");
}})