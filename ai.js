/* ==========================================
   CampusOne AI
   ai.js
========================================== */

// ==========================================
// Summary Card Animation
// ==========================================

document.querySelectorAll(".card").forEach((card,index)=>{

    card.style.opacity="0";
    card.style.transform="translateY(40px)";

    setTimeout(()=>{

        card.style.transition=".6s";
        card.style.opacity="1";
        card.style.transform="translateY(0)";

    },index*150);

});

// ==========================================
// Scroll Reveal Animation
// ==========================================

const observer=new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";
            entry.target.style.transform="translateY(0)";

        }

    });

},{threshold:.15});

document.querySelectorAll(

".chat-box,.study-planner,.roadmap,.resume-review,.placement-assistant,.daily-goals,.weekly-progress,.recommendations,.placements"

).forEach(section=>{

    section.style.opacity="0";
    section.style.transform="translateY(40px)";
    section.style.transition=".7s";

    observer.observe(section);

});

// ==========================================
// AI Chat
// ==========================================

const input=document.querySelector(".input-box input");
const send=document.querySelector(".input-box button");
const messages=document.querySelector(".messages");

const replies=[

"Practice DSA for at least one hour daily.",

"Revise DBMS and Operating Systems before interviews.",

"Keep building projects for your portfolio.",

"Practice aptitude for placement preparation.",

"Maintain your CGPA above 8.5."

];

if(send){

send.addEventListener("click",sendMessage);

}

if(input){

input.addEventListener("keypress",(e)=>{

if(e.key==="Enter"){

sendMessage();

}

});

}

function sendMessage(){

if(!input.value.trim()) return;

const user=document.createElement("div");

user.className="user";

user.innerText=input.value;

messages.appendChild(user);

const bot=document.createElement("div");

bot.className="bot";

bot.innerText=replies[Math.floor(Math.random()*replies.length)];

setTimeout(()=>{

messages.appendChild(bot);

messages.scrollTop=messages.scrollHeight;

},500);

input.value="";

messages.scrollTop=messages.scrollHeight;

}

// ==========================================
// Planner Cards
// ==========================================

document.querySelectorAll(".planner-card").forEach(card=>{

card.addEventListener("click",()=>{

alert(card.querySelector("h3").innerText);

});

});

// ==========================================
// DSA Roadmap
// ==========================================

document.querySelectorAll(".roadmap-card").forEach(card=>{

card.addEventListener("click",()=>{

alert(

card.querySelector("h3").innerText+

"\n"+

card.querySelector("p").innerText

);

});

});

// ==========================================
// Resume Review
// ==========================================

const resume=document.querySelector(".resume-card button");

if(resume){

resume.addEventListener("click",()=>{

alert(

"Resume Analysis Complete!\n\nOverall Score : 89%"

);

});

}

// ==========================================
// Placement Cards
// ==========================================

document.querySelectorAll(".assistant-card").forEach(card=>{

card.addEventListener("click",()=>{

alert(

card.querySelector("h3").innerText+

"\nRequirements:\n"+

card.querySelector("p").innerText

);

});

});

// ==========================================
// Daily Goals
// ==========================================

document.querySelectorAll(".daily-goals li").forEach(goal=>{

goal.addEventListener("click",()=>{

goal.style.textDecoration="line-through";

goal.style.opacity=".6";

});

});

// ==========================================
// Progress Bars Animation
// ==========================================

document.querySelectorAll(".fill").forEach(bar=>{

const width=getComputedStyle(bar).width;

bar.style.width="0";

setTimeout(()=>{

bar.style.transition="1.2s";

bar.style.width=width;

},500);

});

// ==========================================
// Recommendation Cards
// ==========================================

document.querySelectorAll(".recommendation-card").forEach(card=>{

card.addEventListener("click",()=>{

alert(card.querySelector("p").innerText);

});

});

// ==========================================
// Placement Table
// ==========================================

document.querySelectorAll("tbody tr").forEach(row=>{

row.addEventListener("click",()=>{

alert(

"Company : "+row.cells[0].innerText+

"\nStatus : "+row.cells[1].innerText+

"\nProgress : "+row.cells[2].innerText

);

});

});

// ==========================================
// Console
// ==========================================

console.log("CampusOne AI Assistant Loaded Successfully 🚀");