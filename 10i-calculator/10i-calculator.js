let calculation = localStorage.getItem('calculation') || '';

function updateCalculation(number) {
  calculation += number;
  localStorage.setItem('calculation', calculation);
}

function displayCalculation () {
  document.querySelector('.js-value').innerHTML = calculation;
}