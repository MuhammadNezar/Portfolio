// ======================
// TOGGLE NAVBAR MOBILE
// ======================

const toggle = document.getElementById("menu-toggle");
const nav = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {

    nav.classList.toggle("active");

});

// tutup menu setelah klik

document.querySelectorAll(".nav-links a")
.forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

    });

});
// ======================
// ACTIVE MENU SAAT SCROLL
// ======================
const sections = document.querySelectorAll(
    "section, header"
);

const navLinks = document.querySelectorAll(
    ".nav-links a"
);

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop =
section.offsetTop - 120;

if(window.scrollY >= sectionTop){

current = section.getAttribute("id");
}
});

navLinks.forEach(link=>{

link.classList.remove("active");

if(
link.getAttribute("href")
===
"#"+current
){

link.classList.add("active");

}
});
});

// ======================
// SCROLL ANIMATION
// ======================

const animatedItems =
document.querySelectorAll(
".card, .skill-card, .about-box, .contact-box"
);

animatedItems.forEach(item=>{

item.style.opacity="0";

item.style.transform=
"translateY(40px)";

item.style.transition=
"0.7s ease";

});
function reveal(){

animatedItems.forEach(item=>{

const position =
item.getBoundingClientRect().top;

const height =
window.innerHeight;

if(position < height - 80){
item.style.opacity="1";
item.style.transform=
"translateY(0)";
}
});

}

window.addEventListener(
"scroll",
reveal
);

reveal();

// ======================
// TYPING EFFECT
// ======================

const text =
"Administration | Web Developer";

let index=0;

const typing =
document.querySelector(".hero-text h2");

function typeEffect(){


if(index < text.length){


typing.innerHTML += text.charAt(index);

index++;

setTimeout(typeEffect,80);
}
}
typing.innerHTML="";
typeEffect();
// ======================
// BACK TO TOP BUTTON
// ======================

const topButton =
document.createElement("button");

topButton.innerHTML="↑";

topButton.className="top-btn";

document.body.appendChild(topButton);

window.addEventListener(
"scroll",
()=>{

if(window.scrollY > 400){

topButton.style.display="block";
}
else{
topButton.style.display="none";
}
});

topButton.addEventListener(
"click",
()=>{
window.scrollTo({
top:0,
behavior:"smooth"

});
});