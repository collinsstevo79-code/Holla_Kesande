
console.log("JS loaded");

emailjs.init("qDalqt165697Cyt1b");

const noBtn=document.getElementById("noBtn");
const yesBtn=document.getElementById("yesBtn");
const question = document.getElementById("question");
const song = document.getElementById("song");
const sadsong = document.getElementById("sadsong");


const messages = [
    "Are you sure",
    "Really sure?",
    "Ok,lets try that again",
    "Am giving you another chance",
    "U sure?",
    "Really sure?",
    "Last chance to choose what makes u happy",
    "Ok, I respect ur decision"
];

let count=0;

let yesSize=20;
let noSize=20;

noBtn.addEventListener("click",async ()=>{
if(count < messages.length){
    question.textContent = messages[count];
}
 
if(count > messages.length){
  noBtn.style.display="none";
}
sadsong.play();

console.log("NO CLICKED");
count++;

yesSize *= 2;
noSize *= 1.5;

yesBtn.style.fontSize = yesSize+ "px";

if(noSize>8){
    noBtn.style.fontSize=noSize+"px";
}

try {
await fetch("/no", {
    method:"POST"
})}
catch (err){
  console.error(err);
};


try{
const result=await emailjs.send("service_mzumcju","template_7e47z7m",{
  message:"SHE SAID NARA",
  
});
console.log(result);
}
catch (err){
  console.log(err);
}


})

yesBtn.addEventListener("click",async ()=>{
  question.textContent = "DAMN, am him";
console.log("YES CLICKED");
  song.play();

  document.body.style.backgroundColor ="#3d0202";

  noBtn.style.display="none";
  yesBtn.style.display="none";


try {
  await fetch("/yes", {
    method: "POST"
  })
}
catch (err){
  console.error(err);
}

  await emailjs.send("service_mzumcju","template_7e47z7m",{
    message:"SHE SAID SAWA"
  })
})
