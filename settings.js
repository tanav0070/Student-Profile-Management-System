/* ==========================================
   CampusOne AI
   settings.js
========================================== */

// ==========================================
// Fade Animation
// ==========================================

document.querySelectorAll(".settings-card").forEach((card,index)=>{

    card.style.opacity="0";
    card.style.transform="translateY(40px)";

    setTimeout(()=>{

        card.style.transition=".6s";
        card.style.opacity="1";
        card.style.transform="translateY(0)";

    },index*150);

});

// ==========================================
// Dark Mode
// ==========================================

const darkToggle=document.getElementById("darkMode");

if(localStorage.getItem("theme")==="dark"){

    document.body.classList.add("dark");

    if(darkToggle){

        darkToggle.checked=true;

    }

}

if(darkToggle){

darkToggle.addEventListener("change",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

    }else{

        localStorage.setItem("theme","light");

    }

});

}

// ==========================================
// Save Changes
// ==========================================

const saveBtn=document.querySelector(".actions .save-btn");

if(saveBtn){

saveBtn.addEventListener("click",()=>{

alert("✅ Settings Saved Successfully!");

});

}

// ==========================================
// Change Password
// ==========================================

const passwordBtn=document.querySelector(".settings-card .save-btn");

if(passwordBtn){

passwordBtn.addEventListener("click",()=>{

const passwords=document.querySelectorAll('input[type="password"]');

if(passwords.length<3) return;

const current=passwords[0].value.trim();
const newPass=passwords[1].value.trim();
const confirm=passwords[2].value.trim();

if(current==="" || newPass==="" || confirm===""){

alert("Please fill all password fields.");

return;

}

if(newPass!==confirm){

alert("New Password and Confirm Password do not match.");

return;

}

alert("🔒 Password Changed Successfully!");

passwords.forEach(input=>input.value="");

});

}

// ==========================================
// Logout
// ==========================================

const logoutBtn=document.querySelector(".logout-btn");

if(logoutBtn){

logoutBtn.addEventListener("click",()=>{

const confirmLogout=confirm("Do you want to logout?");

if(confirmLogout){

window.location.href="login.html";

}

});

}

// ==========================================
// Delete Account
// ==========================================

const deleteBtn=document.querySelector(".delete-btn");

if(deleteBtn){

deleteBtn.addEventListener("click",()=>{

const confirmDelete=confirm(

"This action cannot be undone.\n\nDelete your account?"

);

if(confirmDelete){

alert("Account Deleted Successfully.");

window.location.href="index.html";

}

});

}

// ==========================================
// Theme Selector
// ==========================================

const theme=document.getElementById("theme");

if(theme){

theme.addEventListener("change",()=>{

alert("Theme changed to: "+theme.value);

});

}

// ==========================================
// Notification Toggles
// ==========================================

document.querySelectorAll('.toggle input[type="checkbox"]').forEach(toggle=>{

toggle.addEventListener("change",()=>{

console.log("Setting Updated");

});

});

// ==========================================
// Input Highlight
// ==========================================

document.querySelectorAll("input,select").forEach(input=>{

input.addEventListener("focus",()=>{

input.style.borderColor="#4F46E5";

});

input.addEventListener("blur",()=>{

input.style.borderColor="#ddd";

});

});

// ==========================================
// Console
// ==========================================

console.log("CampusOne AI Settings Loaded Successfully 🚀");