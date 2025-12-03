let calculation = localStorage.getItem('calculation') || '';

// mostra o valor salvo na tela ao carregar
document.querySelector('.j9-calculator-value').innerHTML = calculation;

function updateCalculation(value) {
    calculation += value;
    console.log(calculation);
    localStorage.setItem('calculation', calculation);
    document.querySelector('.j9-calculator-value').innerHTML = calculation;
}

function saveCalculation() {
    localStorage.setItem('calculation', calculation);
}
