// Currency Data
const currencies = {
    USD: "USD - US Dollar",
    INR: "INR - Indian Rupee",
    EUR: "EUR - Euro",
    GBP: "GBP - British Pound",
    JPY: "JPY - Japanese Yen",
    AUD: "AUD - Australian Dollar",
    CAD: "CAD - Canadian Dollar",
    CHF: "CHF - Swiss Franc",
    CNY: "CNY - Chinese Yuan",
    SGD: "SGD - Singapore Dollar",
    NZD: "NZD - New Zealand Dollar",
    SEK: "SEK - Swedish Krona",
    NOK: "NOK - Norwegian Krone",
    DKK: "DKK - Danish Krone",
    HKD: "HKD - Hong Kong Dollar",
    KRW: "KRW - South Korean Won",
    THB: "THB - Thai Baht",
    AED: "AED - UAE Dirham",
    SAR: "SAR - Saudi Riyal",
    ZAR: "ZAR - South African Rand"
};

// DOM Elements
const displayAmount = document.getElementById('display-amount');
const finalResult = document.getElementById('final-result');
const exchangeRateDisplay = document.getElementById('exchange-rate');
const lastUpdatedDisplay = document.getElementById('last-updated');
const fromSelect = document.getElementById('from-currency');
const toSelect = document.getElementById('to-currency');
const swapBtn = document.getElementById('swap-btn');
const keypadBtns = document.querySelectorAll('.keypad button');

// State Variables
let currentInput = "0";
let exchangeRates = {};
let lastUpdateTime = "";

// Initialize App
async function init() {
    populateDropdowns();
    await fetchExchangeRates();
    // Set default currencies
    fromSelect.value = "USD";
    toSelect.value = "INR";
    updateConversion();
}

// Populate Currency Dropdowns
function populateDropdowns() {
    const options = Object.keys(currencies).map(code => 
        `<option value="${code}">${currencies[code]}</option>`
    ).join('');
    
    fromSelect.innerHTML = options;
    toSelect.innerHTML = options;
    
    // Add event listeners
    fromSelect.addEventListener('change', updateConversion);
    toSelect.addEventListener('change', updateConversion);
    swapBtn.addEventListener('click', swapCurrencies);
}

// Fetch Exchange Rates from API
async function fetchExchangeRates() {
    try {
        const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
        const data = await response.json();
        
        exchangeRates = data.rates;
        lastUpdateTime = new Date(data.time_last_updated * 1000).toLocaleString();
        
        lastUpdatedDisplay.textContent = lastUpdateTime;
        updateConversion();
    } catch (error) {
        console.error('Error fetching rates:', error);
        lastUpdatedDisplay.textContent = "Offline Mode";
        
        // Fallback rates (approximate)
        exchangeRates = {
            USD: 1, INR: 83.0, EUR: 0.92, GBP: 0.79, JPY: 150.0,
            AUD: 1.53, CAD: 1.36, CHF: 0.88, CNY: 7.24, SGD: 1.34,
            NZD: 1.64, SEK: 10.5, NOK: 10.6, DKK: 6.9, HKD: 7.82,
            KRW: 1320, THB: 35.5, AED: 3.67, SAR: 3.75, ZAR: 18.5
        };
        updateConversion();
    }
}

// Calculator Button Logic
keypadBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-val');
        handleInput(val);
        
        // Add click animation
        btn.classList.add('active');
        setTimeout(() => btn.classList.remove('active'), 100);
    });
});

function handleInput(val) {
    if (!isNaN(val) || val === '.') {
        // Number or decimal
        if (currentInput === "0" && val !== ".") {
            currentInput = val;
        } else if (val === "." && currentInput.includes(".")) {
            return; // Prevent multiple decimals
        } else {
            // Limit length
            if (currentInput.replace('.', '').length < 12) {
                currentInput += val;
            }
        }
    } else if (val === "AC") {
        currentInput = "0";
    } else if (val === "DEL") {
        currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : "0";
    } else if (val === "%") {
        currentInput = (parseFloat(currentInput) / 100).toString();
    } else if (val === "=") {
        // Calculate result (simple eval for this demo)
        try {
            // Replace visual operators with JS operators
            let expression = currentInput.replace(/×/g, '*').replace(/÷/g, '/');
            currentInput = eval(expression).toString();
        } catch (e) {
            currentInput = "Error";
            setTimeout(() => currentInput = "0", 1000);
        }
    } else {
        // Operators (+, -, *, /)
        if (["+", "-", "*", "/"].includes(val)) {
            if (currentInput === "0") return;
            currentInput += val;
        }
    }

    updateDisplay();
    updateConversion();
}

function updateDisplay() {
    // Format number with commas for display
    try {
        let num = parseFloat(currentInput);
        if (!isNaN(num) && currentInput !== "Error") {
            // Check if it's a whole number
            if (num % 1 === 0) {
                displayAmount.textContent = num.toLocaleString();
            } else {
                displayAmount.textContent = currentInput;
            }
        } else {
            displayAmount.textContent = currentInput;
        }
    } catch (e) {
        displayAmount.textContent = currentInput;
    }
}

// Currency Conversion Logic
function updateConversion() {
    const fromCurrency = fromSelect.value;
    const toCurrency = toSelect.value;
    const amount = parseFloat(currentInput);
    
    if (!exchangeRates[fromCurrency] || !exchangeRates[toCurrency]) return;
    
    // Convert: From USD -> To Currency
    // API gives rates relative to USD
    const rate = exchangeRates[toCurrency] / exchangeRates[fromCurrency];
    const convertedAmount = (amount * rate).toFixed(2);
    
    // Update UI
    finalResult.textContent = `${getSymbol(toCurrency)} ${formatNumber(convertedAmount)}`;
    exchangeRateDisplay.textContent = `1 ${fromCurrency} = ${rate.toFixed(4)} ${toCurrency}`;
}

function swapCurrencies() {
    const temp = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = temp;
    
    // Add rotation animation
    swapBtn.style.transform = "rotate(180deg)";
    setTimeout(() => swapBtn.style.transform = "rotate(0deg)", 300);
    
    updateConversion();
}

// Helper Functions
function getSymbol(code) {
    const symbols = {
        USD: "$", INR: "₹", EUR: "€", GBP: "£", JPY: "¥",
        AUD: "A$", CAD: "C$", CHF: "Fr", CNY: "¥", SGD: "S$",
        NZD: "NZ$", SEK: "kr", NOK: "kr", DKK: "kr", HKD: "HK$",
        KRW: "₩", THB: "฿", AED: "د.إ", SAR: "﷼", ZAR: "R"
    };
    return symbols[code] || code;
}

function formatNumber(num) {
    return parseFloat(num).toLocaleString();
}

// Start the App
init();