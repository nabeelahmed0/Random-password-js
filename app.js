const lengthValue = document.querySelector("#lengthValue");
const lengthSlider = document.querySelector("#length");
const copyBtn = document.querySelector("#copyBtn");
const generateBtn = document.querySelector("#generateBtn");
const passwordInput = document.querySelector("#password");

lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value;
});

const generatePassword = () => {
  const length = Number(lengthSlider.value);
  const lowercase = document.querySelector("#lowercase").checked;
  const uppercase = document.querySelector("#uppercase").checked;
  const numbers = document.querySelector("#numbers").checked;
  const symbols = document.querySelector("#symbols").checked;

  let newChara = "";
  if (lowercase) newChara += "abcdefghijklmnopqrstuvwxyz";
  if (uppercase) newChara += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (numbers) newChara += "0123456789";
  if (symbols) newChara += "%";

  if (newChara === "") {
    alert("Please select at least one option");
    return;
  }
  let password = "";
  for (let i = 0; i < length; i++) {
    const random = Math.floor(Math.random() * newChara.length);
    password += newChara[random];
  }
  passwordInput.value = password;
};

generateBtn.addEventListener("click", generatePassword);

copyBtn.addEventListener("click", () => {
  if (!passwordInput.value) return;

  navigator.clipboard
    .writeText(passwordInput.value)
    .then(() => {
      alert("Password copied!");
    })
    .catch(() => {
      alert("Failed to copy password");
    });
});
