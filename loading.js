/* =========================================
   FORSTUD LOADING SYSTEM
========================================= */

let progress = 0;


/* Get elements */

const progressBar =
    document.getElementById("progress");

const percentage =
    document.getElementById("percentage");

const loadingText =
    document.getElementById("loading-text");

const loader =
    document.getElementById("loader");


/* =========================================
   LOADING MESSAGES
========================================= */

const loadingMessages = [

    "Initializing FORSTUD...",

    "Loading student data...",

    "Preparing dashboard...",

    "Loading documents...",

    "Setting up workspace...",

    "Almost ready..."

];


/* =========================================
   LOADING FUNCTION
========================================= */

const loadingInterval = setInterval(() => {


    /* Increase loading */

    progress += Math.floor(
        Math.random() * 4
    ) + 1;


    /* Don't go above 100 */

    if (progress >= 100) {

        progress = 100;

        clearInterval(loadingInterval);

    }


    /* Update progress bar */

    progressBar.style.width =
        progress + "%";


    /* Update percentage */

    percentage.textContent =
        progress + "%";


    /* Select loading message */

    let messageIndex =
        Math.floor(progress / 20);


    if (messageIndex > 5) {

        messageIndex = 5;

    }


    loadingText.textContent =
        loadingMessages[messageIndex];


    /* =====================================
       LOADING COMPLETE
    ====================================== */

    if (progress === 100) {

        loadingText.textContent =
            "Welcome to FORSTUD!";


        setTimeout(() => {


            /* Fade out */

            loader.style.opacity = "0";


            /* Open website */

            setTimeout(() => {

                window.location.href =
                    "index.html";

            }, 800);


        }, 700);

    }


}, 100);