// DOM Elements
const textInput = document.getElementById("textInput");
const numberInput = document.getElementById("numberInput");
const submitBtn = document.getElementById("submitBtn");
const resultDiv = document.getElementById("result");

// Button click event
submitBtn.addEventListener("click", () => {
  const textValue = textInput.value;
  const numberValue = numberInput.value;

  // Loose equality check (==)
  if (textValue == numberValue) {
    resultDiv.textContent = `Loose equality (==): "${textValue}" == ${numberValue} is TRUE`;
    resultDiv.className = "success";
  } else {
    resultDiv.textContent = `Loose equality (==): "${textValue}" == ${numberValue} is FALSE`;
    resultDiv.className = "error";
  }

  // Strict equality check (===)
  if (textValue === numberValue) {
    resultDiv.textContent += `\nStrict equality (===): "${textValue}" === ${numberValue} is TRUE`;
    resultDiv.className = "success";
  } else {
    resultDiv.textContent += `\nStrict equality (===): "${textValue}" === ${numberValue} is FALSE`;
    resultDiv.className = "error";
  }
});
