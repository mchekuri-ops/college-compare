// Show saved colleges in a slider
async function loadSlides() {
  const response = await fetch('/colleges');
  const colleges = await response.json();
  const slides = document.getElementById('collegeSlides');

  if (!response.ok) {
    slides.textContent = colleges.message;
    return;
  }
// Create a slide for each saved college
  colleges.forEach((college) => {
    const slide = document.createElement('div');
    slide.setAttribute('class', 'swiper-slide');

    const name = document.createElement('h3');
    name.textContent = college.college_name;

    const cost = document.createElement('p');
    cost.textContent =
      college.college_cost === null
        ? 'Cost: N/A'
        : `Cost: $${college.college_cost.toLocaleString()} per year`;

    slide.appendChild(name);
    slide.appendChild(cost);
    slides.appendChild(slide);
  });

  new Swiper('.swiper', {
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  });
}

window.onload = loadSlides;
