
let slideIndex = 0;
showSlides();

function showSlides() {
  const slides = document.getElementsByClassName("slides");
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) { slideIndex = 1 }
  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 3000); 
}


const words = ["health", "days", "lives"];
let wordIndex = 0;

function changeWord() {
  wordIndex = (wordIndex + 1) % words.length;
  document.querySelectorAll('[id^="changing-word"]').forEach(el => {
    el.textContent = words[wordIndex];
  });
}

setInterval(changeWord, 2000); 
