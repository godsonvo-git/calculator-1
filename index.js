const inputBox = document.getElementById("input-box");
const buttons = document.querySelectorAll(".keys button");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.innerText;

    if (value === "C") {
      // Clear the screen completely (no space)
      inputBox.value = "";
    } else if (value === "=") {
      // Prevent evaluating an empty screen
      if (inputBox.value === "") return;

      try {
        inputBox.value = new Function("return " + inputBox.value)();
      } catch (error) {
        inputBox.value = "Error";
      }
    } else {
      // If "Error" is currently shown, replace it instead of appending
      if (inputBox.value === "Error") {
        inputBox.value = value;
      } else {
        // Append (+=) the clicked number or operator
        inputBox.value += value;
      }
    }
  });
});
