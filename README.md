# 🌡️ Temperature Converter - OIBSIP Task 3

An interactive web tool designed to convert temperature values seamlessly between **Celsius**, **Fahrenheit**, and **Kelvin**, built as part of the Oasis Infobyte Frontend Web Development Internship (OIBSIP).

## 🚀 Live Demo
You can view the live version of the project here: 
https://codedzada.github.io/OIBSIP-Temperature-Converter/

## 🛠️ Built With
* **HTML5** - Structure and layout
* **Tailwind CSS** - Modern styling, custom backdrop filters, and responsive design (Hot & Cold gradient theme)
* **JavaScript (Vanilla)** - Conversion logic, input validation, and absolute zero error handling

## ✨ Features
* **Multi-unit Conversion:** Convert any input value simultaneously to all other temperature units.
* **Input Validation:** Ensures that only valid numeric entries are processed, showing friendly error messages for invalid characters.
* **Absolute Zero Edge Case Handling:** Automatically checks and blocks temperatures falling below absolute zero ($ -273.15^\circ\text{C} $, $ -459.67^\circ\text{F} $, or $ 0\text{K} $).
* **Modern UI/UX:** Clean, centered glassmorphic layout featuring a dynamic "Hot & Cold" (orange and blue) gradient aesthetic.

## 📝 Conversion Formulas Used
* **Celsius to Fahrenheit:** $(C \times \frac{9}{5}) + 32$
* **Fahrenheit to Celsius:** $(F - 32) \times \frac{5}{9}$
* **Kelvin conversions:** Based on absolute zero offset ($ \pm 273.15 $)
