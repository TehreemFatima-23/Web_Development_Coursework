
let countryList = document.getElementById("countryList");

let countryInput = document.getElementById("countryInput");

let addButton = document.getElementById("add");

addButton.addEventListener("click", function() {

    let country = countryInput.value.trim();

    if (country === "") {
        alert("Please enter a country name.");
    }

    else {

        let exists = false;

        // Check whether country already exists
        for (let i = 0; i < countryList.options.length; i++) {

            if (countryList.options[i].value.toLowerCase() === country.toLowerCase()) {
                exists = true;
                break;
            }

        }

        if (exists) {
            alert("This country already exists!");
        }

        else {

            // Create a new option
            let newOption = document.createElement("option");

            newOption.value = country;
            newOption.textContent = country;

            // Add the country to dropdown
            countryList.appendChild(newOption);

            alert("Country added successfully!");

            countryInput.value = "";

        }

    }

});
