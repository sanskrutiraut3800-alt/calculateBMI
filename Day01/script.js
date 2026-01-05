// Distance Conversion Functions
const kmInput = document.getElementById('kmInput');
const milesInput = document.getElementById('milesInput');

// Celsius and Fahrenheit inputs
const celsiusInput = document.getElementById('celsiusInput');
const fahrenheitInput = document.getElementById('fahrenheitInput');

// Convert KM to Miles
kmInput.addEventListener('input', function() {
    const km = parseFloat(this.value);
    if (!isNaN(km)) {
        const miles = km * 0.621371;
        milesInput.value = miles.toFixed(2);
    } else {
        milesInput.value = '';
    }
});

// Convert Miles to KM
milesInput.addEventListener('input', function() {
    const miles = parseFloat(this.value);
    if (!isNaN(miles)) {
        const km = miles / 0.621371;
        kmInput.value = km.toFixed(2);
    } else {
        kmInput.value = '';
    }
});

// Convert Celsius to Fahrenheit
celsiusInput.addEventListener('input', function() {
    const celsius = parseFloat(this.value);
    if (!isNaN(celsius)) {
        const fahrenheit = (celsius * 9/5) + 32;
        fahrenheitInput.value = fahrenheit.toFixed(1);
    } else {
        fahrenheitInput.value = '';
    }
});

// Convert Fahrenheit to Celsius
fahrenheitInput.addEventListener('input', function() {
    const fahrenheit = parseFloat(this.value);
    if (!isNaN(fahrenheit)) {
        const celsius = (fahrenheit - 32) * 5/9;
        celsiusInput.value = celsius.toFixed(1);
    } else {
        celsiusInput.value = '';
    }
});

// Reset Distance Converter
function resetDistance() {
    kmInput.value = '';
    milesInput.value = '';
}

// Reset Temperature Converter
function resetTemperature() {
    celsiusInput.value = '';
    fahrenheitInput.value = '';
}

// Add some visual feedback when typing
const allInputs = document.querySelectorAll('input[type="number"]');
allInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.style.borderColor = '#667eea';
        this.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
    });
    
    input.addEventListener('blur', function() {
        this.style.borderColor = '#e0e0e0';
        this.style.boxShadow = 'none';
    });
});