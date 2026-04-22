document.addEventListener("DOMContentLoaded", function () {

    const surnameInput = document.getElementById("surname");
    const fontSelect = document.getElementById("font");

    const sequentialRadio = document.getElementById("sequential");
    const randomRadio = document.getElementById("random");
    const reverseRadio = document.getElementById("reverse");

    const outputDiv = document.getElementById("output");

    // Extra UI controls 
    const colorSelect = document.getElementById("color");
    const fontSizeInput = document.getElementById("fontsize");
    const applyBtn = document.getElementById("applyStyle");

    const spacingSlider = document.getElementById("spacing");
    const sizeSlider = document.getElementById("sizeSlider");

    const blendBtn = document.getElementById("blendBtn");

    blendBtn.addEventListener("click", function () {

        // Clear previous output
        outputDiv.innerHTML = "";

        let surname = surnameInput.value.trim();

        if (surname === "") {
            alert("Please enter a surname");
            return;
        }

        let letters = surname.split("");

        // Reverse if needed
        if (reverseRadio.checked) {
            letters.reverse();
        }

        // Get selected font
        let selectedFont = fontSelect.value;

        // Loop through letters
        letters.forEach((letter, index) => {

            let span = document.createElement("span");
            span.textContent = letter;
            span.style.position = "absolute";
            span.style.fontFamily = selectedFont;

            // Default styles
            span.style.fontSize = (fontSizeInput.value || 16) + "px";
            span.style.color = colorSelect ? colorSelect.value : "black";
            span.style.letterSpacing = spacingSlider ? spacingSlider.value + "px" : "0px";

            // POSITIONING
            if (sequentialRadio.checked || reverseRadio.checked) {
                let pos = (index + 1) * 15;
                span.style.left = pos + "px";
                span.style.top = pos + "px";
            }

            if (randomRadio.checked) {
                let x = Math.floor(Math.random() * 300);
                let y = Math.floor(Math.random() * 100);
                span.style.left = x + "px";
                span.style.top = y + "px";
            }

            outputDiv.appendChild(span);
        });
    });

    // Apply style button 
    if (applyBtn) {
        applyBtn.addEventListener("click", function () {

            let letters = outputDiv.querySelectorAll("span");

            letters.forEach(letter => {
                letter.style.color = colorSelect.value;
                letter.style.fontSize = fontSizeInput.value + "px";
            });
        });
    }

    // Slider: live update letter spacing
    if (spacingSlider) {
        spacingSlider.addEventListener("input", function () {
            let letters = outputDiv.querySelectorAll("span");

            letters.forEach(letter => {
                letter.style.letterSpacing = spacingSlider.value + "px";
            });
        });
    }

    // Slider: live update size
    if (sizeSlider) {
        sizeSlider.addEventListener("input", function () {
            let letters = outputDiv.querySelectorAll("span");

            letters.forEach(letter => {
                letter.style.fontSize = sizeSlider.value + "px";
            });
        });
    }

});