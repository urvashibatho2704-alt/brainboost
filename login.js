function login(){

let name=document.getElementById("name").value.trim()

if(name===""){
alert("Please enter your name")
return
}

localStorage.setItem("username",name)

window.location.href="index.html"

}