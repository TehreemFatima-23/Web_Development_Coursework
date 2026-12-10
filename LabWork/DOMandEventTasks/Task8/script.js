
let counter = document.getElementById("counter");

let incrementButton = document.getElementById("increment");
let decrementButton = document.getElementById("decrement");

// Initial counter value
let count = 0;

// Increment button
incrementButton.addEventListener("click", function() {

    count++;

    counter.textContent = count;

});


// Decrement button
decrementButton.addEventListener("click", function() {

    if (count > 0) {

        count--;

        counter.textContent = count;

    }
    else {
        alert("Counter cannot go below zero!");
    }

});
