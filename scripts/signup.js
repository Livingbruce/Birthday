function register() {
  const nameInput = document.getElementById('name');
  const ageInput = document.getElementById('age');
  const form = document.querySelector('.form');
  const submit = document.getElementById('submit');

  //Onpress of the submit button
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = nameInput.value;
    const age = ageInput.value;

    if (!name) return;
    if (!age) return;

    //adds to localStorage
    localStorage.setItem('name', name);
    localStorage.setItem('age', age);

    //resets the inputbars after submit
    nameInput.textContent = "";
    ageInput.textContent = "";

    //After submit redirects to the birthday card page
    window.location.href="index.html";
  });
}

register();