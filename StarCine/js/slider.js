const slides = document.querySelectorAll(".slide");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

let i = 0;

function shfaq(){
    for (const slide of slides){
        slide.classList.remove("active");
    }
    slides[i].classList.add("active");
}

next.addEventListener("click", function (){
    i++;
    if (i === slides.length){
        i = 0;
    }
    shfaq();
});

prev.addEventListener("click", function(){
    i--;
    if(i < 0){
        i = slides.length - 1;
    }
    shfaq();
});