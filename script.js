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
    
    const rawValue = tempInput.value.trim();
    errorMessage.classList.add('hidden');
    resultArea.classList.add('hidden');

    // 1. Input validasiyası (boşdurmu və ya rəqəmdirmi?)
    if (rawValue === '' || isNaN(rawValue)) {
        showError('Please enter a valid numeric temperature value.');
        return;
    }

    const val = parseFloat(rawValue);
    const unit = unitSelect.value;

    let celsius, fahrenheit, kelvin;

    // 2. Çevirmə əməliyyatları və Absolute Zero (Mütləq sıfır) yoxlamaları
    if (unit === 'celsius') {
        if (val < -273.15) {
            showError('Temperature cannot be below absolute zero (-273.15 °C).');
            return;
        }
        celsius = val;
        fahrenheit = (val * 9/5) + 32;
        kelvin = val + 273.15;
    } else if (unit === 'fahrenheit') {
        if (val < -459.67) {
            showError('Temperature cannot be below absolute zero (-459.67 °F).');
            return;
        }
        celsius = (val - 32) * 5/9;
        fahrenheit = val;
        kelvin = celsius + 273.15;
    } else if (unit === 'kelvin') {
        if (val < 0) {
            showError('Temperature cannot be below absolute zero (0 K).');
            return;
        }
        kelvin = val;
        celsius = val - 273.15;
        fahrenheit = (celsius * 9/5) + 32;
    }

    // 3. Nəticələri ekrana yazdırırıq (2 rəqəm dəqiqliyi ilə)
    resC.textContent = `${celsius.toFixed(2)}°C`;
    resF.textContent = `${fahrenheit.toFixed(2)}°F`;
    resK.textContent = `${kelvin.toFixed(2)}K`;

    resultArea.classList.remove('hidden');
});

function showError(msg) {
    errorMessage.textContent = msg;
    errorMessage.classList.remove('hidden');
}