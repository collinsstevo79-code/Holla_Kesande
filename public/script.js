
console.log("JS loaded");

const noBtn=document.getElementById("noBtn");
const yesBtn=document.getElementById("yesBtn");
const question = document.getElementById("question");
const song = document.getElementById("song");

const messages = [
    "Are you sure? 🥺",
    "Really sure? 😭",
    "Think again 😢",
    "Please? ❤️",
    "I'll buy you ice cream 🍦",
    "Last chance 😭",
    "Pretty please? 🥺",
    "Just click YES 😂"
];

let count=0;

let yesSize=20;
let noSize=20;

noBtn.addEventListener("click",async ()=>{
if(count < messages.length){
    question.textContent = messages[count];
}
console.log("NO CLICKED");
count++;

yesSize+=10;
noSize -=2;

yesBtn.style.fontSize = yesSize+ "px";

if(noSize>8){
    noBtn.style.fontSize=noSize+"px";
}

await fetch("/no", {
    method:"POST"
})
})

yesBtn.addEventListener("click",async ()=>{
  question.textContent = "YAAAAY!!! ❤️🎉";
console.log("YES CLICKED");
  song.play();

  document.body.style.backgroundColor ="#d4ffd4";

  noBtn.style.display="none";

  await fetch("/yes", {
    method: "POST"
  })
})
