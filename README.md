# Currency Converter

## Project Information

| Field | Details |
|-------|---------|
| **Intern ID** | CITS2341 |
| **Full Name** | Tanvi Bapurao Umredkar |
| **Number of Weeks** | 4 Weeks |
| **Project Name** | Currency Converter |
| **Project Scope** | A modern, interactive currency converter application with a built-in calculator that converts currencies in real-time with live exchange rates and performs mathematical calculations simultaneously. |

---

## Project Overview

A modern, interactive currency converter application with a built-in calculator. Convert currencies in real-time with live exchange rates and perform calculations simultaneously.

## Features

✨ **Real-Time Exchange Rates** - Fetches live exchange rates from [exchangerate-api.com](https://exchangerate-api.com/)

🧮 **Built-in Calculator** - Perform mathematical operations (+, −, ×, ÷, %) while converting

💱 **20+ Currencies** - Support for major currencies worldwide:
- USD, EUR, GBP, JPY, INR, AUD, CAD, CHF, CNY, SGD, NZD, SEK, NOK, DKK, HKD, KRW, THB, AED, SAR, ZAR

🔄 **Currency Swap** - Quickly reverse the conversion direction with a single click

🌙 **Dark Theme UI** - Modern, sleek dark interface for comfortable viewing

⚡ **Offline Mode** - Fallback exchange rates available when API is unreachable

📊 **Exchange Rate Display** - View the current conversion rate and last update timestamp

## How to Use

1. **Open the Application**
   - Open `index.html` in your web browser

2. **Enter Amount**
   - Use the calculator keypad to input a number
   - Perform calculations with the operator buttons (+, −, ×, ÷)
   - Press `=` to calculate and convert

3. **Select Currencies**
   - Choose the "From" currency (source)
   - Choose the "To" currency (destination)
   - The conversion updates automatically

4. **Swap Currencies**
   - Click the swap button (⇄) to reverse the conversion direction

5. **Calculator Controls**
   - **AC** - Clear all (reset to 0)
   - **DEL** - Delete last digit
   - **%** - Calculate percentage
   - **÷** - Division
   - **×** - Multiplication
   - **−** - Subtraction
   - **+** - Addition
   - **=** - Evaluate and convert

## Example

1. Enter: `100 + 50` and press `=`
2. Select "USD" as From currency
3. Select "INR" as To currency
4. Result: 150 USD = ₹12,450 INR (approximate)

## Source Code

### Project Files and Structure

```
Currency-Converter/
├── index.html          # Main HTML file - Application structure and UI layout
├── style.css           # CSS file - Styling, animations, and responsive design
├── script.js           # JavaScript file - Calculator logic, API integration, and DOM manipulation
├── README.md           # Documentation file
└── assets/             # (Optional) Directory for images and icons
```

### Key Source Files

1. **index.html** - Contains the HTML structure with:
   - Header section
   - Display area for amount input
   - Currency selection dropdowns
   - Conversion result display
   - Calculator keypad with all operators

2. **style.css** - Includes:
   - Dark theme with gradient background
   - Responsive layout using CSS Grid and Flexbox
   - Button animations and hover effects
   - Currency symbol styling

3. **script.js** - Handles:
   - Real-time currency conversion
   - Calculator operations and expression evaluation
   - API calls to exchange rate service
   - DOM element manipulation and event listeners

## Technical Details

### Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables and gradients
- **JavaScript (ES6+)** - Dynamic calculator logic and API integration
- **Phosphor Icons** - Beautiful icon library

### API Integration
- Uses `exchangerate-api.com` for real-time exchange rates
- Automatic fallback to hardcoded rates if API is unavailable
- Timestamps show when rates were last updated

### File Structure
```
Currency-Converter/
├── index.html      # HTML structure
├── style.css       # Styling and animations
├── script.js       # JavaScript logic
└── README.md       # This file
```

## Browser Compatibility

Works on modern browsers that support:
- ES6+ JavaScript
- CSS Grid and Flexbox
- Fetch API

## Features Coming Soon

- 📱 Mobile-optimized responsive design
- 🌐 Multi-language support
- 📈 Historical exchange rate charts
- 💾 Conversion history

## Screenshots & Output Images

### Application Interface
- **Main Calculator View** - Shows the currency converter interface with calculator keypad
- **Currency Selection** - Demonstrates the dropdown menus for selecting source and destination currencies
- **Live Conversion** - Displays real-time exchange rate and converted amount
- **Calculator in Action** - Shows expressions being calculated (e.g., "100 + 50 = 150")

### Sample Output
```
Input: 100 + 50
Selected: USD → INR
Output: 150 USD = ₹14,305.5 INR 
Exchange Rate: 1 USD = 95.3700 INR
```
