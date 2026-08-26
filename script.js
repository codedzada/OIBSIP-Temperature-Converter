const form = document.getElementById('converter-form');
const tempInput = document.getElementById('temp-input');
const unitSelect = document.getElementById('unit-select');
const errorMessage = document.getElementById('error-message');
const resultArea = document.getElementById('result-area');

const resC = document.getElementById('res-c');
const resF = document.getElementById('res-f');
const resK = document.getElementById('res-k');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    errorMessage.classList.add('hidden');
    resultArea.classList.add('hidden');

    const rawValue = tempInput.value.trim();

    if (rawValue === '' || isNaN(rawValue)) {
        showError("Please enter a valid numeric temperature value.");
        return;
    }

    const value = parseFloat(rawValue);
    const unit = unitSelect.value;

    if (unit === 'celsius' && value < -273.15) {
        showError("Temperature cannot be below <br> absolute zero(-273.15 °C).");
        return;
    }
    if (unit === 'fahrenheit' && value < -459.67) {
        showError("Temperature cannot be below <br> absolute zero(-459.67 °F).");
        return;
    }
    if (unit === 'kelvin' && value < 0) {
        showError("Temperature cannot be below <br> absolute zero(0 K).");
        return;
    }

    let celsius, fahrenheit, kelvin;

    if (unit === 'celsius') {
        celsius = value;
        fahrenheit = (value * 9/5) + 32;
        kelvin = value + 273.15;
    } else if (unit === 'fahrenheit') {
        celsius = (value - 32) * 5/9;
        fahrenheit = value;
        kelvin = celsius + 273.15;
    } else if (unit === 'kelvin') {
        kelvin = value;
        celsius = value - 273.15;
        fahrenheit = (celsius * 9/5) + 32;
    }

    resC.textContent = `${celsius.toFixed(2)}°C`;
    resF.textContent = `${fahrenheit.toFixed(2)}°F`;
    resK.textContent = `${kelvin.toFixed(2)}K`;

    resultArea.classList.remove('hidden');
});

function showError(message) {
    errorMessage.innerHTML = message; 
    errorMessage.classList.remove('hidden');
}