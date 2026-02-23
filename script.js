





// SHOW/HIDE PASSWORD BUTTON // SHOW/HIDE CONFIRMPASSWORD BUTTON

function togglepassword() {
    const password = document.getElementById("password");
   
    if(password.type==="password") {
       password.type="text"; 
     } else { password.type="password"; 
} 
}
function toggleconfirmpassword() {
    const confirmpassword = document.getElementById("confirmpassword");
    confirmpassword.type = confirmpassword.type ==="password" ? "text" : "password";
}

// CAROUSEL

document.addEventListener ("DOMContentLoaded", function (){
    const slides = document.querySelectorAll(".testimonial-content");
    const nextBtn = document.querySelector(".nextBtn");
    const prevBtn = document.querySelector(".prevBtn");

let currentIndex =0;

function showslide (index){
    slides.forEach((slide) => {
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");
}

if (nextBtn && prevBtn) {

nextBtn.addEventListener("click", function () {
    currentIndex++;

    if(currentIndex >= slides.length) {
        currentIndex = 0;
    }

    showslide(currentIndex);
});
prevBtn.addEventListener ("click", function() {
    currentIndex--;
    if(currentIndex < 0){
        currentIndex = slides.length - 1;
    }
    showslide(currentIndex);
})}
setInterval(()=> {
    currentIndex++;
    if(currentIndex >= slides.length) {
        currentIndex = 0;
    }
    showslide(currentIndex);
}, 5000);


})


// UNMATCH PASSWORD

document.addEventListener("DOMContentLoaded", function (){
    const form = document.querySelector(".sign-up-form");

    if(form){
        form.addEventListener("submit", function (e){
            const password = document.getElementById("password").value;
            const confirmpassword = document.getElementById("confirmpassword").value;
        
            if ( password !== confirmpassword){ 
            e.preventDefault();
            alert("password do not match!");
            };
        })
    }
})



document.addEventListener("DOMContentLoaded", function () {
    const menuBtn = document.getElementById("menuBtn");
    const nav = document.getElementById("nav-item");

    if(menuBtn && nav) {
        menuBtn.addEventListener("click", function () {
            nav.classList.toggle("active");
            });
    }
});






