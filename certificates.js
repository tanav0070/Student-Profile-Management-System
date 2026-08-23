/* ==========================================
   CampusOne AI
   certificates.js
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

".gallery,.achievements,.featured,.timeline,.categories,.statistics,.downloads,.verification,.tips"

).forEach(section=>{

section.style.opacity="0";
section.style.transform="translateY(40px)";
section.style.transition=".7s";

observer.observe(section);

});

// ==========================================
// Live Search
// ==========================================

const searchInput=document.querySelector(".search-box input");

if(searchInput){

searchInput.addEventListener("keyup",()=>{

const value=searchInput.value.toLowerCase();

document.querySelectorAll(".certificate-card").forEach(card=>{

const title=card.querySelector("h3").innerText.toLowerCase();

card.style.display=

title.includes(value)

? "block"

: "none";

});

});

}

// ==========================================
// Preview Buttons
// ==========================================

document.querySelectorAll(".buttons button:first-child").forEach(btn=>{

btn.addEventListener("click",()=>{

const name=

btn.closest(".certificate-card")

.querySelector("h3").innerText;

alert(

"Previewing Certificate\n\n"+name

);

});

});

// ==========================================
// Download Buttons
// ==========================================

document.querySelectorAll(".buttons button:last-child").forEach(btn=>{

btn.addEventListener("click",()=>{

const name=

btn.closest(".certificate-card")

.querySelector("h3").innerText;

alert(

name+" downloaded successfully."

);

});

});

// ==========================================
// Featured Certificate
// ==========================================

const featuredButton=document.querySelector(".featured-card button");

if(featuredButton){

featuredButton.addEventListener("click",()=>{

alert(

"Opening Featured Certificate..."

);

});

}

// ==========================================
// Achievement Cards
// ==========================================

document.querySelectorAll(".achievement-card").forEach(card=>{

card.addEventListener("click",()=>{

alert(

card.querySelector("h3").innerText

);

});

});

// ==========================================
// Timeline
// ==========================================

document.querySelectorAll(".timeline-item").forEach(item=>{

item.addEventListener("mouseenter",()=>{

item.style.transform="translateX(10px)";

});

item.addEventListener("mouseleave",()=>{

item.style.transform="translateX(0px)";

});

});

// ==========================================
// Category Cards
// ==========================================

document.querySelectorAll(".category-card").forEach(card=>{

card.addEventListener("click",()=>{

alert(

card.querySelector("h3").innerText+

"\n"+

card.querySelector("p").innerText

);

});

});

// ==========================================
// Statistics Counter
// ==========================================

document.querySelectorAll(".stat-card h1").forEach(counter=>{

const text=counter.innerText;

const value=parseInt(text);

if(isNaN(value)) return;

let count=0;

const increment=Math.ceil(value/50);

function update(){

count+=increment;

if(count>value) count=value;

if(text.includes("%"))

counter.innerText=count+"%";

else

counter.innerText=count;

if(count<value)

requestAnimationFrame(update);

}

update();

});

// ==========================================
// Download Again Buttons
// ==========================================

document.querySelectorAll(".download-item button").forEach(btn=>{

btn.addEventListener("click",()=>{

const file=

btn.parentElement.querySelector("h3").innerText;

alert(

file+" downloaded again."

);

});

});

// ==========================================
// Verification Button
// ==========================================

const verifyBtn=document.querySelector(".verification-card button");

if(verifyBtn){

verifyBtn.addEventListener("click",()=>{

alert(

"All certificates are digitally verified."

);

});

}

// ==========================================
// Tips Animation
// ==========================================

document.querySelectorAll(".tips li").forEach((tip,index)=>{

tip.style.opacity="0";

setTimeout(()=>{

tip.style.transition=".5s";

tip.style.opacity="1";

},index*200);

});

// ==========================================
// Console Message
// ==========================================

console.log("CampusOne AI Certificates Module Loaded Successfully 🚀");