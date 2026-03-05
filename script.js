let name=localStorage.getItem("username")

if(!name){
window.location.href="login.html"
}

document.getElementById("welcome").innerText="Hey, "+name+" 👋"

let currentAnswer=""
let daily=0
let streak=0

function startGame(){

let q=generateQuestion()

document.getElementById("question").innerText=q.question

currentAnswer=q.answer

document.getElementById("answer").value=""

}

function checkAnswer(){

let user=document.getElementById("answer").value.trim()

if(user===currentAnswer){

alert("Correct 🎉")

daily++

if(daily<=3){
document.getElementById("daily").innerText=daily
}

startGame()

}else{

alert("Wrong ❌")

startGame()

}

}

function logout(){

localStorage.removeItem("username")

window.location.href="login.html"

}