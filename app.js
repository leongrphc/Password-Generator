const gonderBtn = document.getElementById("generate-btn");
const passwordEl = document.getElementById("password");
const lengthEl = document.getElementById("length");
const uppercaseEl = document.getElementById("uppercase");
const lowercaseEl = document.getElementById("lowercase");
const numbersEl = document.getElementById("numbers");
const symbolsEl = document.getElementById("symbols");
const clipboardEl = document.querySelector("span");
gonderBtn.addEventListener("click", () => {
  const length = parseInt(lengthEl.value);
  const includeUppercase = uppercaseEl.checked;
  const includeLowercase = lowercaseEl.checked;
  const includeNumbers = numbersEl.checked;
  const includeSymbols = symbolsEl.checked;

  const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
  const numberChars = "0123456789";
  const symbolChars = "!@#$%^&*()_+[]{}|;:,.<>?";
  let allChars = "";

  if (includeUppercase) {
    allChars += uppercaseChars;
  }
  if (includeLowercase) {
    allChars += lowercaseChars;
  }
  if (includeNumbers) {
    allChars += numberChars;
  }
  if (includeSymbols) {
    allChars += symbolChars;
  }

  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * allChars.length);
    password += allChars[randomIndex];
  }

  passwordEl.value = password;
});

clipboardEl.addEventListener("click", () => {
  const password = passwordEl.value;
  navigator.clipboard.writeText(password);
  clipboardEl.textContent = "Copied";
  clipboardEl.style.color = "red";
  setTimeout(() => {
    clipboardEl.textContent = "Copy Again";
  }, 2000);
});
