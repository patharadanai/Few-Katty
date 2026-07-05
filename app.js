/* ==========================
   app.js
========================== */

// --------------------------
// Typing Effect
// --------------------------

const typingElement = document.querySelector(".typing");

if (typingElement) {

    const text = typingElement.innerText;

    typingElement.innerHTML = "";

    let i = 0;

    function typeWriter(){

        if(i < text.length){

            typingElement.innerHTML += text.charAt(i);

            i++;

            setTimeout(typeWriter,60);

        }

    }

    typeWriter();

}

// --------------------------
// Start Button
// --------------------------

const startBtn = document.getElementById("startBtn");

if(startBtn){

    startBtn.addEventListener("click",()=>{

        localStorage.setItem("anniversary_started","true");

        createHeartExplosion();

        setTimeout(()=>{

            window.location.href="login.html";

        },900);

    });

}

// --------------------------
// Heart Explosion
// --------------------------

function createHeartExplosion(){

    for(let i=0;i<25;i++){

        const heart=document.createElement("div");

        heart.innerHTML="❤️";

        heart.className="heart-pop";

        heart.style.left=(window.innerWidth/2)+"px";

        heart.style.top=(window.innerHeight*0.75)+"px";

        heart.style.fontSize=(18+Math.random()*18)+"px";

        heart.style.setProperty("--x",(Math.random()*300-150)+"px");

        heart.style.setProperty("--y",(-150-Math.random()*200)+"px");

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },1800);

    }

}

// --------------------------
// Inject Animation Style
// --------------------------

const style=document.createElement("style");

style.innerHTML=`

.heart-pop{

position:fixed;

pointer-events:none;

z-index:999;

animation:popHeart 1.8s ease forwards;

}

@keyframes popHeart{

0%{

transform:translate(0,0) scale(.5);

opacity:0;

}

20%{

opacity:1;

}

100%{

transform:translate(var(--x),var(--y)) rotate(360deg);

opacity:0;

}

}

`;

document.head.appendChild(style);

// --------------------------
// Floating Guide Auto Hide
// --------------------------

const guide=document.querySelector(".floating-guide");

if(guide){

    setTimeout(()=>{

        guide.style.opacity="0";

        guide.style.transition=".8s";

    },6000);

}

// --------------------------
// Background Music (เตรียมไว้)
// --------------------------

const bgMusic = new Audio("music/love.mp3");

bgMusic.loop = true;

document.body.addEventListener("click",()=>{

    if(localStorage.getItem("music")!=="off"){

        bgMusic.play().catch(()=>{});

    }

},{once:true});

// --------------------------
// Save Progress
// --------------------------

localStorage.setItem("currentPage","index");

// --------------------------
// Console Message
// --------------------------

console.log("❤️ Welcome to Our Story ❤️");