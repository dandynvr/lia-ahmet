console.log("JS Loaded");

/* =========================
   PAGE NAVIGATION
========================= */

function showPage(pageId){

    document
    .querySelectorAll(".page")
    .forEach(page => {

        page.style.display = "none";

    });

    const target =
    document.getElementById(pageId);

    if(target){

        target.style.display = "flex";

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });

    }

}

document.addEventListener(
    "DOMContentLoaded",
    ()=>{

        showPage("openingPage");

    }
);

/* =========================
   MUSIC
========================= */

const bgMusic =
document.getElementById("bgMusic");

const musicBtn =
document.getElementById("musicBtn");

if(musicBtn){

    musicBtn.addEventListener("click",()=>{

        if(bgMusic.paused){

            bgMusic.play();
            musicBtn.innerHTML = "🔊";

        }else{

            bgMusic.pause();
            musicBtn.innerHTML = "🎵";

        }

    });

}

/* =========================
   SAKURA
========================= */

const heartsContainer =
document.getElementById("hearts");

function createHeart(){

    if(!heartsContainer) return;

    const heart =
    document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "🌸";

    heart.style.left =
    Math.random()*100 + "vw";

    heart.style.fontSize =
    (Math.random()*20+20)+"px";

    heart.style.animationDuration =
    (Math.random()*4+4)+"s";

    heartsContainer.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },8000);

}

setInterval(createHeart,500);

/* =========================
   OPEN ENVELOPE
========================= */

const openBtn =
document.getElementById("openBtn");

if(openBtn){

    openBtn.addEventListener("click",()=>{

        if(bgMusic.paused){

            bgMusic.play();

        }

        openBtn.classList.add("opened");

        setTimeout(()=>{

            showPage("countdownPage");

        },1000);

    });

}

/* =========================
   COUNTDOWN
========================= */

const daysEl =
document.getElementById("days");

if(daysEl){

    const birthday =
    new Date("June 27, 2026 00:00:00");

    function updateCountdown(){

        const now =
        new Date();

        const distance =
        birthday - now;

        const days =
        Math.floor(
        distance/(1000*60*60*24)
        );

        const hours =
        Math.floor(
        (distance%(1000*60*60*24))
        /(1000*60*60)
        );

        const minutes =
        Math.floor(
        (distance%(1000*60*60))
        /(1000*60)
        );

        const seconds =
        Math.floor(
        (distance%(1000*60))
        /1000
        );

        document.getElementById("days").innerHTML = days;
        document.getElementById("hours").innerHTML = hours;
        document.getElementById("minutes").innerHTML = minutes;
        document.getElementById("seconds").innerHTML = seconds;

    }

    updateCountdown();

    setInterval(updateCountdown,1000);

}

/* =========================
   LETTER
========================= */

const letterText =
document.getElementById("letterText");

if(letterText){

const message = `

Happy birthday gorgeous ❤️

Allow me to celebrate your birthday through this website yeah?
They said as we getting older, birthdays become less exciting, but I hope this one is different.
I hope you feel loved and appreciated today and every day. You deserve all the happiness in the world.
Thank you for letting me be part of your story since the last 27th of june.
I know exactly how many laughs, tears, and tiredness you went through since your last birthday.
Therefore, here i am celebrating you, it kinda hurts to know that last year you only look at the window during your birthday.
You didn't send me any pics or anything. But i promise, i will always celebrate your days, your wins, your small achievements, your progress, i promise i'll be.
Thank you for trying.
Thank you for surviving.
Thank you for always figure things out.
Thank you for always believing.
You're 21 now. Another year older, wiser, and happier.
I love you,
Dandy ❤️

`;

let index = 0;

function typeWriter(){

if(index < message.length){

letterText.innerHTML +=
message.charAt(index);

index++;

setTimeout(typeWriter,40);

}

}

typeWriter();

}

/* =========================
   GALLERY
========================= */

const galleryImage =
document.getElementById("galleryImage");

if(galleryImage){

    const photos = [
        "assets/images/1.jpeg",
        "assets/images/2.jpeg",
        "assets/images/3.jpeg",
        "assets/images/4.jpeg"
    ];

    let current = 0;

    document
    .getElementById("nextBtn")
    ?.addEventListener("click",()=>{

        current++;

        if(current >= photos.length){

            current = 0;

        }

        galleryImage.src =
        photos[current];

    });

    document
    .getElementById("prevBtn")
    ?.addEventListener("click",()=>{

        current--;

        if(current < 0){

            current =
            photos.length - 1;

        }

        galleryImage.src =
        photos[current];

    });

}

/* =========================
   REASONS
========================= */

const loveHeart =
document.getElementById("loveHeart");

const reasonText =
document.getElementById("reasonText");

if(loveHeart){

const reasons = [

"Because your smile makes my day",
"Because you always support me",
"Because you are beautiful inside and out",
"Because you make me laugh",
"Because talking to you feels like home",
"Because you are my favorite notification",
"Because you inspire me to be better",
"Because you're cute even when you're angry",
"Because every day is better with you",
"Because you're Lia"

];

loveHeart.addEventListener("click",()=>{

const randomIndex =
Math.floor(Math.random()*reasons.length);

reasonText.innerHTML =
reasons[randomIndex];

});

}

/* =========================
   CAKE
========================= */

const blowBtn =
document.getElementById("blowBtn");

if(blowBtn){

blowBtn.addEventListener("click",()=>{

const flame =
document.getElementById("flame");

const message =
document.getElementById("birthdayMessage");

flame.innerHTML = "";

message.innerHTML =
"🎉 Happy Birthday Lia 🎉";

});

}

/* =========================
   LOVE PAGE
========================= */

const showLove =
document.getElementById("showLove");

if(showLove){

showLove.addEventListener("click",()=>{

    const loveText =
    document.getElementById("loveText");

    const finalReveal =
    document.getElementById("finalReveal");

    loveText.innerHTML =
    "❤️";

    finalReveal.style.display =
    "block";

    showLove.style.display =
    "none";

    const duration = 5000;

    const end =
    Date.now() + duration;

    const interval =
    setInterval(()=>{

        if(Date.now() > end){

            clearInterval(interval);

            return;

        }

        confetti({

            particleCount:10,

            angle:60,

            spread:80,

            origin:{x:0}

        });

        confetti({

            particleCount:10,

            angle:120,

            spread:80,

            origin:{x:1}

        });

    },250);

});

}

/* =========================
   BUTTON NAVIGATION
========================= */

document.getElementById("nextPage")
?.addEventListener("click",()=>showPage("letterPage"));

document.getElementById("galleryBtn")
?.addEventListener("click",()=>showPage("galleryPage"));

document.getElementById("reasonsBtn")
?.addEventListener("click",()=>showPage("reasonsPage"));

document.getElementById("cakeBtn")
?.addEventListener("click",()=>showPage("cakePage"));

document.getElementById("loveBtn")
?.addEventListener("click",()=>showPage("lovePage"));

galleryImage.style.opacity = 0;

setTimeout(()=>{

galleryImage.style.opacity = 1;

},250);

blowBtn.addEventListener("click",()=>{

    flame.innerHTML = "";

    birthdayMessage.innerHTML =
    "🎉 Happy Birthday Lia 🎉";

    document
    .getElementById("loveBtn")
    .style.display = "block";

});

const foreverCounter =
document.getElementById("foreverCounter");

if(foreverCounter){

    const startDate =
    new Date("2024-12-29");

    const now =
    new Date();

    const days =
    Math.floor(
        (now - startDate) /
        (1000*60*60*24)
    );

    foreverCounter.innerHTML =
    `Loving you for ${days} days and counting...`;
}