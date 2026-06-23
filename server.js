const express=require("express");
//const nodemailer=require("nodemailer");
const fs = require("fs");
const path = require("path");
//require("dotenv").config();
//console.log(process.env.EMAIL_USER);

const app=express();

app.use(express.static("public"));

/*const transporter = nodemailer.createTransport({
    service:"gmail",
    auth: {
        user:process.env.EMAIL_USER,
        pass:process.env.EMAIL_PASS
    }
})*/

function saveClick(action){

    let clicks=[];

if(fs.existsSync("clicks.json")){
    
    const file=fs.readFileSync("clicks.json","utf8");

    if(file){
        clicks = JSON.parse(file);
    }

     
}
    
 clicks.push({
        action,
        time:new Date().toLocaleString()
    })

    fs.writeFileSync(
        "clicks.json",
        JSON.stringify(clicks,null,2)
    )
   
}

/*async function sendEmail(message){
    await transporter.sendMail({
        from:"collinsstevo79@gmail.com",
        to:"stevenkabz250@gmail.com",
        subject:"Hey Kesande",
        text: message
    })
}*/

app.post("/no",async (req,res)=>{
    try {
    console.log("NARA CLICKED");
    saveClick("NARA");
    //await sendEmail("SHE SAID NAH😢");
    res.sendStatus(200);
    }
    catch (error){
        console.log(error);
        res.sendStatus(500);
    }
})

app.post("/yes",async (req,res)=>{
    try {
    console.log("SAWA CLICKED");
    saveClick("SAWA");
    //await sendEmail("SHE SAID SAWA ❤️🎉");
    res.sendStatus(200);
    }
    catch (err){
        console.error(err);
        res.sendStatus(500);
    }
})

/*app.get("/test-email", async (req, res) => {
    try {
        await sendEmail("Test email from Holla Kesande 🎉");
        res.send("Email sent successfully!");
    } catch (err) {
        console.error(err);
        res.send("Email failed: " + err.message);
    }
});*/


app.listen(3000,()=>{
    console.log("Server listening on port 3000");
})