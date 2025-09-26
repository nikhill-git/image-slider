const slides = document.querySelectorAll("img");


slides.forEach((img, idx)=>{
    img.style.left = `${idx * 100}%`;
});

let i = 0;

const slideImage = () =>{
    slides.forEach(
        (slide)=>{
            slide.style.transform = `translateX(-${i * 100}%)`;
        }
    )
}

const goNext = () =>{
    i++;
    slideImage();
}

const goPrev = () =>{
    i--;
    slideImage();
}