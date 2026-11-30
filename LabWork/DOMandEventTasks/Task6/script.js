let genderSelect = document.getElementById("genderSelect");
let male = document.getElementById("male");
let female = document.getElementById("female");

let button = document.getElementById("apply");
let result = document.getElementById("result");

button.addEventListener("click", function() {

    let selectedGender = genderSelect.value;

    if (selectedGender === "") {
        result.textContent = "Please select a gender first.";
    }

    else if (selectedGender === "Male") {
        male.checked = true;
        female.checked = false;

        result.textContent = "Male selected successfully.";
    }

    else if (selectedGender === "Female") {
        female.checked = true;
        male.checked = false;

        result.textContent = "Female selected successfully.";
    }

});