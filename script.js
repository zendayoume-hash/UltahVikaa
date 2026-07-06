/* ==========================================
   HAPPY BIRTHDAY VIKHA ❤️
   JavaScript V2 - Part 1
========================================== */

let currentPage = 1;

const pages = document.querySelectorAll(".page");

const music = document.getElementById("bgMusic");

/* ==========================
LOADING
========================== */

window.addEventListener("load", () => {

setTimeout(() => {

document.getElementById("loading").style.display = "none";

document.getElementById("page1").classList.add("active");

createStars();

},3000);

});

/* ==========================
NEXT PAGE
========================== */

function nextPage(page){

pages.forEach(p=>{

p.classList.remove("active");

});

document

.getElementById("page"+page)

.classList.add("active");

currentPage = page;

/* Musik mulai */

if(music.paused){

music.play().catch(()=>{});

}

}

/* ==========================
RESTART
========================== */

function restartWebsite(){

pages.forEach(p=>{

p.classList.remove("active");

});

document

.getElementById("page1")

.classList.add("active");

currentPage=1;

window.scrollTo({

top:0,

behavior:"smooth"

});

}

/* ==========================
CREATE STARS
========================== */

function createStars(){

const stars=document.getElementById("stars");

for(let i=0;i<250;i++){

let star=document.createElement("div");

star.className="star";

star.style.width=

Math.random()*3+1+"px";

star.style.height=

star.style.width;

star.style.left=

Math.random()*100+"vw";

star.style.top=

Math.random()*100+"vh";

star.style.animationDelay=

Math.random()*5+"s";

stars.appendChild(star);

}

}

/* ==========================
FLOATING HEART
========================== */

setInterval(()=>{

let heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤";

heart.style.left=

Math.random()*100+"vw";

heart.style.fontSize=

(Math.random()*18+18)+"px";

document

.getElementById("hearts")

.appendChild(heart);

setTimeout(()=>{

heart.remove();

},7000);

},700);
/* ==========================================
   JavaScript V2 - Part 2
========================================== */

/* ==========================
COUNTER SINCE 25-10-2024
========================== */

const startDate = new Date("2024-10-25T00:00:00");

function updateCounter(){

const now = new Date();

const diff = now - startDate;

const days = Math.floor(diff / (1000*60*60*24));

const hours = now.getHours();

const minutes = now.getMinutes();

const seconds = now.getSeconds();

const dayEl = document.getElementById("days");
const hourEl = document.getElementById("hours");
const minuteEl = document.getElementById("minutes");
const secondEl = document.getElementById("seconds");

if(dayEl) dayEl.innerHTML = days;
if(hourEl) hourEl.innerHTML = hours;
if(minuteEl) minuteEl.innerHTML = minutes;
if(secondEl) secondEl.innerHTML = seconds;

}

setInterval(updateCounter,1000);

updateCounter();

/* ==========================
SLIDESHOW
========================== */

let slideIndex = 0;

const slides = document.querySelectorAll(".slide");

function slideShow(){

if(slides.length === 0) return;

slides.forEach(img=>{

img.classList.remove("activeSlide");

});

slideIndex++;

if(slideIndex >= slides.length){

slideIndex = 0;

}

slides[slideIndex].classList.add("activeSlide");

}

setInterval(slideShow,3000);

/* ==========================
LETTER TYPING
========================== */

const message = `

Happy Sweet Sixteen, Vikha ❤️

Selamat ulang tahun ya cantik.

Semoga semua impianmu perlahan menjadi kenyataan.

Terima kasih sudah hadir dalam hidupku.

Terima kasih sudah menjadi seseorang yang selalu berhasil membuat hariku terasa lebih indah.

Semoga kita bisa terus membuat banyak kenangan bersama.

Happy Birthday My Favorite Person.

❤️

`;

let typingIndex = 0;

function typingEffect(){

const target = document.getElementById("typingText");

if(!target) return;

if(typingIndex < message.length){

target.innerHTML += message.charAt(typingIndex);

typingIndex++;

setTimeout(typingEffect,45);

}

}

document.addEventListener("click",()=>{

if(currentPage===7){

const target=document.getElementById("typingText");

if(target && target.innerHTML===""){

typingEffect();

}

}

});

/* ==========================
PHOTO ZOOM
========================== */

const photos = document.querySelectorAll(".gallery img");

photos.forEach(photo=>{

photo.addEventListener("click",()=>{

photo.style.transform="scale(1.15)";

setTimeout(()=>{

photo.style.transform="scale(1)";

},600);

});

});

/* ==========================
BUTTON ANIMATION
========================== */

const buttons = document.querySelectorAll("button");

buttons.forEach(btn=>{

btn.addEventListener("click",()=>{

btn.style.transform="scale(.95)";

setTimeout(()=>{

btn.style.transform="scale(1)";

},150);

});

});
/* ==========================================
   JavaScript V2 - Part 3
========================================== */

/* ==========================
FIREWORKS
========================== */

function createFireworks(){

const box=document.getElementById("fireworks");

if(!box) return;

for(let i=0;i<40;i++){

let fire=document.createElement("div");

fire.className="firework";

fire.style.left=Math.random()*100+"vw";

fire.style.top=Math.random()*80+"vh";

fire.style.background=

`hsl(${Math.random()*360},100%,65%)`;

box.appendChild(fire);

setTimeout(()=>{

fire.remove();

},1500);

}

}

/* ==========================
CONFETTI
========================== */

function createConfetti(){

const box=document.getElementById("confetti");

if(!box) return;

for(let i=0;i<120;i++){

let c=document.createElement("div");

c.className="confetti";

c.style.left=Math.random()*100+"vw";

c.style.background=

`hsl(${Math.random()*360},100%,70%)`;

c.style.animationDelay=

Math.random()*2+"s";

box.appendChild(c);

setTimeout(()=>{

c.remove();

},6000);

}

}

/* ==========================
FLOWER RAIN
========================== */

function createFlowers(){

const box=document.getElementById("flowers");

if(!box) return;

for(let i=0;i<50;i++){

let flower=document.createElement("div");

flower.className="flower";

flower.innerHTML="🌹";

flower.style.left=Math.random()*100+"vw";

flower.style.animationDelay=

Math.random()*3+"s";

flower.style.fontSize=

(Math.random()*20+18)+"px";

box.appendChild(flower);

setTimeout(()=>{

flower.remove();

},8000);

}

}

/* ==========================
HEART CLICK
========================== */

document.addEventListener("click",(e)=>{

const area=document.getElementById("floatingHearts");

if(!area) return;

for(let i=0;i<8;i++){

let heart=document.createElement("div");

heart.className="floatHeart";

heart.innerHTML="❤";

heart.style.left=e.clientX+"px";

heart.style.top=e.clientY+"px";

heart.style.fontSize=

(Math.random()*15+18)+"px";

area.appendChild(heart);

setTimeout(()=>{

heart.remove();

},5000);

}

});

/* ==========================
SWIPE
========================== */

let startX=0;

document.addEventListener("touchstart",(e)=>{

startX=e.changedTouches[0].screenX;

});

document.addEventListener("touchend",(e)=>{

let endX=e.changedTouches[0].screenX;

if(endX-startX>80){

if(currentPage>1){

nextPage(currentPage-1);

}

}

if(startX-endX>80){

if(currentPage<8){

nextPage(currentPage+1);

}

}

});

/* ==========================
ENDING EFFECT
========================== */

setInterval(()=>{

if(currentPage===8){

createFireworks();

}

},2500);

setInterval(()=>{

if(currentPage===8){

createConfetti();

}

},5000);

setInterval(()=>{

if(currentPage===8){

createFlowers();

}

},6500);

/* ==========================
SHOOTING STAR
========================== */

setInterval(()=>{

let star=document.createElement("div");

star.style.position="fixed";

star.style.width="3px";

star.style.height="120px";

star.style.background=

"linear-gradient(white,transparent)";

star.style.left=Math.random()*100+"vw";

star.style.top="-120px";

star.style.transform="rotate(35deg)";

star.style.opacity=".8";

star.style.zIndex="5";

star.style.pointerEvents="none";

document.body.appendChild(star);

star.animate([

{

transform:"translate(0,0) rotate(35deg)"

},

{

transform:"translate(-300px,700px) rotate(35deg)"

}

],{

duration:1800,

easing:"linear"

});

setTimeout(()=>{

star.remove();

},1800);

},4000);

console.log("Happy Birthday Vikha ❤️");
console.log("Website V2 Loaded Successfully");