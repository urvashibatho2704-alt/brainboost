function generateQuestion(){

let type=Math.floor(Math.random()*3)

if(type===0){

let a=Math.floor(Math.random()*20)
let b=Math.floor(Math.random()*20)

return{
question:`${a} + ${b} = ?`,
answer:(a+b).toString()
}

}

if(type===1){

const words=["apple","train","brain","water","school","planet"]

let word=words[Math.floor(Math.random()*words.length)]

return{
question:`Spell this word: ${word}`,
answer:word
}

}

if(type===2){

let num=Math.floor(1000+Math.random()*9000)

return{
question:`Remember this number: ${num}`,
answer:num.toString()
}

}

}