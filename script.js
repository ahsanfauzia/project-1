// ==========================
// Mobile Menu
// ==========================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuBtn.innerHTML = navLinks.classList.contains("active")
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});

// ==========================
// Sticky Navbar
// ==========================

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if(window.scrollY > 80){
        header.style.background = "#ffffff";
        header.style.boxShadow = "0 8px 20px rgba(0,0,0,0.08)";
    }
    else{
        header.style.background = "rgba(255,255,255,.85)";
        header.style.boxShadow = "none";
    }

});

// ==========================
// Smooth Scroll
// ==========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){
            target.scrollIntoView({
                behavior:"smooth"
            });
        }

    });

});

// ==========================
// Reveal Sections on Scroll
// ==========================

const sections = document.querySelectorAll("section");

function revealSections(){

    const trigger = window.innerHeight * 0.85;

    sections.forEach(section=>{

        const top = section.getBoundingClientRect().top;

        if(top < trigger){

            section.style.opacity="1";
            section.style.transform="translateY(0)";

        }

    });

}

sections.forEach(section=>{

    section.style.opacity="0";
    section.style.transform="translateY(50px)";
    section.style.transition="all .8s ease";

});

window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);

// ==========================
// Animated Counter
// ==========================

const counters = document.querySelectorAll(".stats h2");

let counterStarted = false;

function startCounter(){

    if(counterStarted) return;

    const statsSection = document.querySelector(".stats");

    if(!statsSection) return;

    const top = statsSection.getBoundingClientRect().top;

    if(top < window.innerHeight - 100){

        counterStarted = true;

        counters.forEach(counter=>{

            const target = parseInt(counter.innerText);

            let count = 0;

            const speed = target / 80;

            const update = ()=>{

                count += speed;

                if(count < target){

                    counter.innerText = Math.floor(count) + "+";

                    requestAnimationFrame(update);

                }else{

                    if(counter.innerText.includes("%")){

                        counter.innerText = target + "%";

                    }else{

                        counter.innerText = target + "+";

                    }

                }

            }

            update();

        });

    }

}

window.addEventListener("scroll", startCounter);

// ==========================
// Contact Form Validation
// ==========================

const form = document.querySelector("form");

if(form){

form.addEventListener("submit", function(e){

    e.preventDefault();

    const inputs = form.querySelectorAll("input, textarea");

    let valid = true;

    inputs.forEach(input=>{

        if(input.value.trim() === ""){

            valid = false;
            input.style.border = "2px solid red";

        }

        else{

            input.style.border = "1px solid #ddd";

        }

    });

    if(valid){

        alert("✅ Thank you! Your message has been sent.");

        form.reset();

    }

});

}

// ==========================
// Scroll To Top Button
// ==========================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.style.position = "fixed";
topBtn.style.bottom = "25px";
topBtn.style.right = "25px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#A67C6D";
topBtn.style.color = "#fff";
topBtn.style.fontSize = "22px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";
topBtn.style.boxShadow = "0 8px 20px rgba(0,0,0,.2)";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY > 400){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});