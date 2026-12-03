// Log Info
function logInfo() {
    console.info("Mochi INFO: Pet care session is active.");
    console.log("Current happiness: " + pet_info.happiness);
}

// Log Warning
function logWarning() {
    console.warn("Mochi WARNING: Check Mochi's weight before exercising.");
}

// Log Error
function logError() {
    // Simulate an invalid weight without changing actual pet data
    var testWeight = -2;

    if (testWeight < 0) {
        console.error("Mochi ERROR: Weight cannot be negative.");
    }
}

// Log Table
function logTable() {
    // Display Mochi's current statistics
    console.table([pet_info]);
}

// Log Group
function logGroup() {
    console.group("Mochi's Pet Information");

    console.log("Name: " + pet_info.name);
    console.log("Weight: " + pet_info.weight + " pounds");
    console.log("Happiness: " + pet_info.happiness);

    console.groupEnd();
}

// Log Custom
function logCustom() {
    console.log(
        "%cMochi appreciates your care!",
        "color: #62539b; background-color: #e0d8fb; font-size: 18px; font-weight: bold; padding: 8px; border-radius: 5px;"
    );
}

// Event listeners for the demonstration buttons
document.querySelector("#log-info").addEventListener("click", logInfo);

document.querySelector("#log-warning").addEventListener("click", logWarning);

document.querySelector("#log-error").addEventListener("click", logError);

document.querySelector("#log-table").addEventListener("click", logTable);

document.querySelector("#log-group").addEventListener("click", logGroup);

document.querySelector("#log-custom").addEventListener("click", logCustom);

/* Part 2.2: Browser-Logged Messages */

// 1. Cause a 404 Network Error
function cause404() {

  // Request a Mochi image that does not exist
  fetch("images/Mochi-missing.png");

}

// 2. Cause a TypeError
function causeTypeError() {

  // Select an HTML element that does not exist
  var missingElement = document.querySelector("#mochi-missing");

  // Attempt to modify the nonexistent element
  missingElement.innerHTML = "Hello, Mochi!";

}

// 3. Cause a Violation
function causeViolation() {

  // Record the starting time
  var startTime = performance.now();

  // Intentionally delay the event handler for 3 seconds
  while (performance.now() - startTime < 3000) {
    // Demonstrates a long-running event handler
  }

}

// Event listeners for browser-logged messages
document.querySelector("#cause-404").addEventListener("click", cause404);

document.querySelector("#cause-typeerror").addEventListener("click", causeTypeError);

document.querySelector("#cause-violation").addEventListener("click", causeViolation);
