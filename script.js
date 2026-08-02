/* ======================================================
   MAC × MAC v1.0
   script.js
====================================================== */

const screens = document.querySelectorAll(".screen");
const nextButtons = document.querySelectorAll(".next");

const startBtn = document.getElementById("startBtn");

const music = document.getElementById("bgMusic");

const stars = document.getElementById("stars");

const title = document.getElementById("typingTitle");



/* ==========================================
   TÍTULO
========================================== */

const fullTitle = "MONSERRATH💜🐢";

title.textContent = "";

let letter = 0;

function typeTitle(){

    if(letter < fullTitle.length){

        title.textContent += fullTitle.charAt(letter);

        letter++;

        setTimeout(typeTitle,130);

    }

}

window.addEventListener("load",()=>{

    typeTitle();

});



/* ==========================================
   ESTRELLAS
========================================== */

for(let i=0;i<80;i++){

    const star=document.createElement("div");

    star.className="star";

    star.style.left=Math.random()*100+"%";

    star.style.top=Math.random()*100+"%";

    star.style.animationDelay=Math.random()*5+"s";

    star.style.animationDuration=(3+Math.random()*5)+"s";

    stars.appendChild(star);

}



/* ==========================================
   CAMBIO DE PANTALLA
========================================== */

let current = 0;

function showScreen(index){

    screens.forEach(screen=>{

        screen.classList.remove("active");

    });

    screens[index].classList.add("active");

}



/* ==========================================
   BOTÓN ENTRAR
========================================== */

startBtn.addEventListener("click",()=>{

    music.volume=.45;

    music.play().catch(()=>{});

    current=1;

    showScreen(current);

});



/* ==========================================
   SIGUIENTES
========================================== */

nextButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        current++;

        if(current>=screens.length){

            current=screens.length-1;

        }

        showScreen(current);

    });

});



/* ==========================================
   PEQUEÑO EFECTO PARALLAX
========================================== */

document.addEventListener("mousemove",(e)=>{

    const x=(e.clientX/window.innerWidth-.5)*20;

    const y=(e.clientY/window.innerHeight-.5)*20;

    document.querySelector(".gradient").style.transform=
    `translate(${x}px, ${y}px)`;

});
 


/* ==========================================
   MENSAJE FINAL
========================================== */

console.log(
`💜

Mac × Mac

Hecho con muchísimo cariño
para Monse.

— Aaron 🐺

`);
