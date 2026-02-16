let time=60;
let timer;
let isStarted=false;

function startTest(){

if(!isStarted){

isStarted=true;

timer=setInterval(function(){

if(time>0){
time--;
document.getElementById("time").innerText=time;
}
else{
clearInterval(timer);
calculateResult();
}

},1000);

}

}

function calculateResult(){

let para=document.getElementById("paragraph").innerText;
let input=document.getElementById("input").value;

let words=input.split(" ").length;
let wpm=words;

document.getElementById("wpm").innerText=wpm;

let correct=0;

for(let i=0;i<input.length;i++){
if(input[i]==para[i]){
correct++;
}
}

let accuracy=(correct/para.length)*100;
document.getElementById("accuracy").innerText=accuracy.toFixed(2);

}