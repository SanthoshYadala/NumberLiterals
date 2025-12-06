// Core function: Reverse digits
function reverseDigits(n){
    let isNegative = n < 0;

    // Convert to string, remove sign, reverse
    let reversed = Math.abs(n).toString().split("").reverse().join("");

    // Convert back to number (removes leading zeros)
    let result = parseInt(reversed);

    // Preserve negative sign
    return isNegative ? -result : result;
}

// Main handler
function reverseAndDisplay(){
    let inputField = document.getElementById("numInput");
    let output = document.getElementById("output");
    let error = document.getElementById("error");

    // Clear previous messages
    output.innerHTML = "";
    error.innerHTML = "";

    let value = inputField.value;              

    // Input Validation
    if(value === ""){
        error.innerHTML = "Error: Input cannot be empty.";
        return;
    }

    if(isNaN(value)){
        error.innerHTML = "Error: Please enter a valid integer.";
        return;
    }

    let num = parseInt(value);

    // Reverse digit logic
    let reversed = reverseDigits(num);

    // Display result
    output.innerHTML = "Reversed Number: " + reversed;
}
