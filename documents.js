/* ==========================================
   CampusOne AI
   documents.js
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

".categories,.documents,.upload-section,.storage,.recent-files,.analytics,.important-docs,.activity,.security,.tips"

).forEach(section=>{

    section.style.opacity="0";
    section.style.transform="translateY(40px)";
    section.style.transition=".7s";

    observer.observe(section);

});

// ==========================================
// Live Search
// ==========================================

const search=document.querySelector(".search-box input");

if(search){

    search.addEventListener("keyup",()=>{

        const value=search.value.toLowerCase();

        document.querySelectorAll(".document-card").forEach(card=>{

            const title=card.querySelector("h3").innerText.toLowerCase();

            card.style.display=

            title.includes(value)

            ? "block"

            : "none";

        });

    });

}

// ==========================================
// Upload Button
// ==========================================

const upload=document.getElementById("fileUpload");

if(upload){

    upload.addEventListener("change",()=>{

        if(upload.files.length>0){

            alert(

                "File Uploaded Successfully\n\n"+

                upload.files[0].name

            );

        }

    });

}

// ==========================================
// Preview
// ==========================================

document.querySelectorAll(".buttons button:nth-child(1)").forEach(btn=>{

    btn.addEventListener("click",()=>{

        const file=

        btn.closest(".document-card")

        .querySelector("h3").innerText;

        alert(

            "Previewing\n\n"+file

        );

    });

});

// ==========================================
// Download
// ==========================================

document.querySelectorAll(".buttons button:nth-child(2)").forEach(btn=>{

    btn.addEventListener("click",()=>{

        const file=

        btn.closest(".document-card")

        .querySelector("h3").innerText;

        alert(

            file+" downloaded successfully."

        );

    });

});

// ==========================================
// Delete
// ==========================================

document.querySelectorAll(".buttons button:nth-child(3)").forEach(btn=>{

    btn.addEventListener("click",()=>{

        const card=btn.closest(".document-card");

        const file=card.querySelector("h3").innerText;

        if(confirm("Delete "+file+" ?")){

            card.remove();

        }

    });

});

// ==========================================
// Recent Files
// ==========================================

document.querySelectorAll(".recent-card button").forEach(btn=>{

    btn.addEventListener("click",()=>{

        const file=

        btn.parentElement.querySelector("h3").innerText;

        alert(

            "Opening\n\n"+file

        );

    });

});

// ==========================================
// Important Documents
// ==========================================

document.querySelectorAll(".important-card").forEach(card=>{

    card.addEventListener("click",()=>{

        alert(

            card.querySelector("h3").innerText

        );

    });

});

// ==========================================
// Storage Counter
// ==========================================

document.querySelectorAll(".analytics-card h1").forEach(counter=>{

    const text=counter.innerText;

    const value=parseFloat(text);

    if(isNaN(value)) return;

    let current=0;

    const step=value/60;

    function animate(){

        current+=step;

        if(current>value) current=value;

        if(text.includes("GB"))

            counter.innerText=current.toFixed(1)+" GB";

        else

            counter.innerText=Math.floor(current);

        if(current<value)

            requestAnimationFrame(animate);

    }

    animate();

});

// ==========================================
// Security Check
// ==========================================

const security=document.querySelector(".security-card button");

if(security){

    security.addEventListener("click",()=>{

        alert(

            "Security Scan Completed\n\nAll documents are secure."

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
// Activity Hover
// ==========================================

document.querySelectorAll(".activity-item").forEach(item=>{

    item.addEventListener("mouseenter",()=>{

        item.style.transform="translateX(10px)";

    });

    item.addEventListener("mouseleave",()=>{

        item.style.transform="translateX(0px)";

    });

});

// ==========================================
// Console
// ==========================================

console.log("CampusOne AI Documents Module Loaded Successfully 🚀");