

// Array of car makes
const makes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota"];

// Array of car objects
const cars = [
    { name: "Beetle", type: "Classic", make: "VW", img: "images/beetle.webp" },
    { name: "Golf MK1", type: "Hatchback", make: "VW", img: "images/golf1.jpg" },
    { name: "E30", type: "Sedan", make: "BMW", img: "images/e30.jpg" },
    { name: "W123", type: "Sedan", make: "Benz", img: "images/w123.jpg" },
    { name: "Quattro", type: "Sport", make: "Audi", img: "images/quattro.jpg" },
    { name: "Mustang 1967", type: "Muscle", make: "Ford", img: "images/mustang.jpg" },
    { name: "Corolla KE70", type: "Sedan", make: "Toyota", img: "images/ke70.jpg" },

    // added cars
    { name: "Supra MK4", type: "Sports", make: "Toyota", img: "images/supra.jpg" },
    { name: "RS6 Avant", type: "Wagon", make: "Audi", img: "images/rs6.jpg" }
];

document.addEventListener("DOMContentLoaded", () => {

    // DOM elements
    let makeList = document.getElementById("make-list");
    let carName = document.getElementById("car-name");
    let carType = document.getElementById("car-type");
    let carImg = document.getElementById("car-img");
    let guessBtn = document.getElementById("guess-btn");
    let correctDisplay = document.getElementById("correct");
    let totalDisplay = document.getElementById("total");
    let feedback = document.getElementById("feedback");

    // Game variables
    let currentCar = null;
    let correctCount = 0;
    let totalCount = 0;

    // Populate dropdown
    function loadMakes() {
        makeList.innerHTML = ""; // prevent duplicates

        makes.forEach((make, index) => {
            let option = document.createElement("option");
            option.value = make;
            option.textContent = make;
            makeList.appendChild(option);
        });
    }

    // Get random car
    function getRandomCar() {
        let index = Math.floor(Math.random() * cars.length);
        return cars[index];
    }

    // Display car
    function displayCar(car) {
        if (!car) return;

        carName.textContent = car.name;
        carType.textContent = car.type;
        carImg.src = car.img;

        carImg.classList.remove("hidden");
    }

    // Initialize game
    function initGame() {
        loadMakes();

        currentCar = getRandomCar();
        displayCar(currentCar);

        guessBtn.disabled = false;
        guessBtn.classList.remove("disabled");
    }

    // Handle guess
    function handleGuess() {
        guessBtn.disabled = true;

        let selectedMake = makeList.value;

        // Check guess
        if (selectedMake === currentCar.make) {
            correctCount++;
            correctDisplay.textContent = correctCount;

            if (feedback) feedback.textContent = "Correct!";
        } else {
            if (feedback) feedback.textContent = "Wrong! It was " + currentCar.make;
        }

        totalCount++;
        totalDisplay.textContent = totalCount;

        // Load new car
        setTimeout(() => {
            currentCar = getRandomCar();
            displayCar(currentCar);

            guessBtn.disabled = false;
        }, 500);
    }

    // Event listener
    guessBtn.addEventListener("click", handleGuess);

    // Start game
    initGame();
});