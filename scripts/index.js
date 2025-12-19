const pages = document.querySelectorAll('.page');
const creatorSpan = document.querySelector('.me');
let currentPage = 0;

// show 1st page initially
pages.forEach((p, i) => p.classList.remove('active'));
pages[currentPage].classList.add('active');

document.querySelector('.card').addEventListener('click', () => {
  // hides current page
  pages[currentPage].classList.remove('active');

  // Next page
  currentPage = (currentPage + 1) % pages.length;

  //show next page
  pages[currentPage].classList.add('active');

  // fade-in effect only on the inside page
  if (pages[currentPage].classList.contains('inside')) {
    creatorSpan.classList.remove('fade-in');
    void creatorSpan.offsetWidth;
    creatorSpan.classList.add('fade-in');
  }
});

// fetch user name and age from the localStorage
function birthday() {
  const name = localStorage.getItem('name');
  const welcome = document.getElementById('welcome');
  const age = localStorage.getItem('age');
  const message = document.getElementById('message');

  //redirects user to register if not registered
  if (!name) {
    window.location.href ="signup.html";
    return;
  }

  //displays the birtday wishes and the name from the localStorage
  if (name) {
    welcome.textContent = `Happy Birthday ${name}`;
  }

  if (!age) {
    window.location.href = "signup.html";
    return;
  } else {
    message.textContent = `Congratulations on reaching ${age}years. Another year older, another year of becoming. May your days be filled with light, your nights with calm, and your heart with the quiet certainty that you are deeply cherished.`;
  }
}

birthday();